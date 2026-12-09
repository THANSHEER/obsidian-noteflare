import { App, Component, Modal, Setting, MarkdownRenderer, setIcon } from 'obsidian';
import { type GitHubReleaseNotes } from '../../api/geekstashApi';
import { getChangelogForVersion } from '../../core/changelogData';
import { GITHUB_NEW_ISSUE_URL, GITHUB_REPO_URL } from '../../core/constants';
import { renderBuyMeACoffeeButton } from './bmcWidget';
import {
  MERMAID_FLOW_PLUGIN_ID,
  OMNICHAT_PLUGIN_ID,
  openCommunityPlugin,
} from '../communityPluginOpener';


function normalizeVersion(v: string): string {
  return v.replace(/^v/, '').trim();
}

export interface WhatsNewPluginContext {
  settings: {
    showWhatsNewOnUpdate?: boolean;
  };
  saveSettings(): Promise<void>;
}

/**
 * Shown after a plugin update or on demand from settings / command palette.
 * Features a clean release header, formatted release notes, a dedicated
 * Buy Me a Coffee + Star on GitHub support card, community plugins, and update preference.
 */
export class WhatsNewModal extends Modal {
  private component = new Component();
  private cleanVersion: string;

  constructor(
    app: App,
    version: string,
    private release: GitHubReleaseNotes | null,
    private plugin?: WhatsNewPluginContext,
  ) {
    super(app);
    this.cleanVersion = normalizeVersion(version);
  }

  override onOpen(): void {
    this.component.load();
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass('nf-whatsnew-modal');
    this.titleEl.setText('What’s new in NoteFlare');

    // 1. Hero Header: Logo, Title, Version & Release Meta
    const heroEl = contentEl.createDiv({ cls: 'nf-whatsnew-hero' });

    const logoEl = heroEl.createDiv({ cls: 'nf-hero-logo' });
    const globeIcon = logoEl.createSpan({ cls: 'nf-hero-globe' });
    setIcon(globeIcon, 'globe');

    heroEl.createEl('h2', { cls: 'nf-hero-title', text: 'What’s new in NoteFlare' });

    const metaRow = heroEl.createDiv({ cls: 'nf-hero-meta-row' });
    metaRow.createSpan({ cls: 'nf-hero-version-badge', text: `v${this.cleanVersion}` });

    if (this.release?.publishedAt) {
      const dateStr = this.release.publishedAt.slice(0, 10);
      if (dateStr) {
        metaRow.createSpan({ cls: 'nf-hero-date', text: dateStr });
      }
    }

    const releaseUrl =
      this.release?.htmlUrl || `${GITHUB_REPO_URL}/releases/tag/v${this.cleanVersion}`;
    const releaseLink = metaRow.createEl('a', {
      cls: 'nf-hero-release-link',
      text: 'Release notes ↗',
      href: releaseUrl,
      attr: { target: '_blank', rel: 'noopener noreferrer' },
    });
    releaseLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(releaseUrl, '_blank');
    });

    // 2. Release Notes Card
    const bodyText =
      this.release?.body?.trim() ||
      getChangelogForVersion(this.cleanVersion);

    const notesEl = contentEl.createDiv({ cls: 'nf-whatsnew-body markdown-rendered' });
    void MarkdownRenderer.render(this.app, bodyText, notesEl, '', this.component);

    // 3. Dedicated Support Card (Buy Me a Coffee + Star on GitHub + Report a bug)
    const supportCard = contentEl.createDiv({ cls: 'nf-whatsnew-support-card' });
    supportCard.createEl('p', {
      cls: 'nf-whatsnew-support-prompt',
      text: 'Enjoying NoteFlare? Support ongoing development:',
    });

    const supportActions = supportCard.createDiv({ cls: 'nf-whatsnew-support-actions' });
    renderBuyMeACoffeeButton(supportActions);

    const starBtn = supportActions.createEl('a', {
      cls: 'nf-support-pill nf-support-pill-star',
      href: GITHUB_REPO_URL,
      attr: { target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Star on GitHub' },
    });
    const starIcon = starBtn.createSpan({ cls: 'nf-pill-icon nf-star-icon' });
    setIcon(starIcon, 'star');
    starBtn.createSpan({ text: 'Star on GitHub' });
    starBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(GITHUB_REPO_URL, '_blank');
    });

    const issueLink = supportCard.createEl('a', {
      cls: 'nf-whatsnew-issue-link',
      text: 'Found a bug? Report an issue on GitHub ↗',
      href: GITHUB_NEW_ISSUE_URL,
      attr: { target: '_blank', rel: 'noopener noreferrer' },
    });
    issueLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(GITHUB_NEW_ISSUE_URL, '_blank');
    });

    // 4. Other plugins by author
    const moreRow = contentEl.createDiv({ cls: 'nf-whatsnew-more-row' });
    moreRow.createSpan({
      cls: 'nf-whatsnew-more-label',
      text: 'Other plugins by the author:',
    });

    const pluginsList = moreRow.createDiv({ cls: 'nf-whatsnew-plugins-list' });

    const mermaidPill = pluginsList.createEl('a', {
      cls: 'nf-plugin-pill',
      href: `obsidian://show-plugin?id=${MERMAID_FLOW_PLUGIN_ID}`,
      attr: { role: 'button', 'aria-label': 'Open in community plugins' },
    });
    const mermaidIcon = mermaidPill.createSpan({ cls: 'nf-pill-icon' });
    setIcon(mermaidIcon, 'workflow');
    mermaidPill.createSpan({ text: 'Mermaid Flow' });
    mermaidPill.addEventListener('click', (e) => {
      e.preventDefault();
      openCommunityPlugin(this.app, MERMAID_FLOW_PLUGIN_ID);
    });

    const omniPill = pluginsList.createEl('a', {
      cls: 'nf-plugin-pill',
      href: `obsidian://show-plugin?id=${OMNICHAT_PLUGIN_ID}`,
      attr: { role: 'button', 'aria-label': 'Open in community plugins' },
    });
    const omniIcon = omniPill.createSpan({ cls: 'nf-pill-icon' });
    setIcon(omniIcon, 'bot');
    omniPill.createSpan({ text: 'OmniChat' });
    omniPill.addEventListener('click', (e) => {
      e.preventDefault();
      openCommunityPlugin(this.app, OMNICHAT_PLUGIN_ID);
    });

    // 5. Option to toggle automatic update notes
    if (this.plugin) {
      const prefRow = contentEl.createDiv({ cls: 'nf-whatsnew-pref-row' });
      new Setting(prefRow)
        .setName('Show release notes after updates')
        .setDesc('Automatically open this dialog when NoteFlare is updated.')
        .addToggle((toggle) => {
          toggle.setValue(this.plugin?.settings.showWhatsNewOnUpdate !== false);
          toggle.onChange(async (val) => {
            if (this.plugin) {
              this.plugin.settings.showWhatsNewOnUpdate = val;
              await this.plugin.saveSettings();
            }
          });
        });
    }
  }

  override onClose(): void {
    this.component.unload();
    this.contentEl.empty();
  }
}
