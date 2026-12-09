import { App, setIcon } from 'obsidian';
import {
  GITHUB_ISSUES_URL,
  GITHUB_NEW_ISSUE_URL,
  GITHUB_REPO_URL,
} from '../../core/constants';
import { renderBuyMeACoffeeButton } from './bmcWidget';
import {
  MERMAID_FLOW_PLUGIN_ID,
  OMNICHAT_PLUGIN_ID,
  openCommunityPlugin,
} from '../communityPluginOpener';


export interface SupportCardOptions {
  onOpenChangelog?: () => void;
}

/**
 * Renders the modern Support & Feedback card matching the design:
 * Top: Pill buttons for Buy Me a Coffee support and "Star on GitHub".
 * Middle: Other Obsidian plugins ("Mermaid Flow", "OmniChat") opening inside Obsidian.
 * Bottom: Centered dot-separated links ("Report a bug", "GitHub issues", "View changelog").
 */
export function renderSupportCard(
  container: HTMLElement,
  app: App,
  options?: SupportCardOptions,
): HTMLElement {
  const card = container.createDiv({ cls: 'nf-support-card' });

  // Top row: Pill buttons (Buy Me a Coffee and Star on GitHub)
  const pillsRow = card.createDiv({ cls: 'nf-support-pills' });

  renderBuyMeACoffeeButton(pillsRow);

  // Star on GitHub pill
  const starBtn = pillsRow.createEl('a', {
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

  // Other Obsidian plugins section
  const pluginsRow = card.createDiv({ cls: 'nf-support-plugins-row' });
  pluginsRow.createSpan({
    cls: 'nf-support-plugins-label',
    text: 'Other plugins by the author:',
  });

  const pluginsContainer = pluginsRow.createDiv({ cls: 'nf-support-plugins-list' });

  // 1. Mermaid Flow
  const mermaidPill = pluginsContainer.createEl('a', {
    cls: 'nf-plugin-pill',
    href: `obsidian://show-plugin?id=${MERMAID_FLOW_PLUGIN_ID}`,
    attr: { role: 'button', 'aria-label': 'Open in community plugins' },
  });
  const mermaidIcon = mermaidPill.createSpan({ cls: 'nf-pill-icon' });
  setIcon(mermaidIcon, 'workflow');
  mermaidPill.createSpan({ text: 'Mermaid Flow' });
  mermaidPill.addEventListener('click', (e) => {
    e.preventDefault();
    openCommunityPlugin(app, MERMAID_FLOW_PLUGIN_ID);
  });

  // 2. OmniChat
  const omniPill = pluginsContainer.createEl('a', {
    cls: 'nf-plugin-pill',
    href: `obsidian://show-plugin?id=${OMNICHAT_PLUGIN_ID}`,
    attr: { role: 'button', 'aria-label': 'Open in community plugins' },
  });
  const omniIcon = omniPill.createSpan({ cls: 'nf-pill-icon' });
  setIcon(omniIcon, 'bot');
  omniPill.createSpan({ text: 'OmniChat' });
  omniPill.addEventListener('click', (e) => {
    e.preventDefault();
    openCommunityPlugin(app, OMNICHAT_PLUGIN_ID);
  });

  // Divider
  card.createDiv({ cls: 'nf-support-divider' });

  // Bottom row: Text links with dots
  const linksRow = card.createDiv({ cls: 'nf-support-links' });

  // 1. Report a bug / Create GitHub issue
  const reportBugLink = linksRow.createEl('a', {
    cls: 'nf-support-link',
    text: 'Report a bug',
    href: GITHUB_NEW_ISSUE_URL,
    attr: { target: '_blank', rel: 'noopener noreferrer' },
  });
  reportBugLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(GITHUB_NEW_ISSUE_URL, '_blank');
  });

  linksRow.createSpan({ cls: 'nf-dot-sep', text: '·' });

  // 2. GitHub issues
  const issuesLink = linksRow.createEl('a', {
    cls: 'nf-support-link',
    text: 'GitHub issues',
    href: GITHUB_ISSUES_URL,
    attr: { target: '_blank', rel: 'noopener noreferrer' },
  });
  issuesLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(GITHUB_ISSUES_URL, '_blank');
  });

  // 3. Optional Changelog link
  if (options?.onOpenChangelog) {
    linksRow.createSpan({ cls: 'nf-dot-sep', text: '·' });
    const changelogLink = linksRow.createEl('a', {
      cls: 'nf-support-link',
      text: 'View changelog',
      href: '#',
      attr: { role: 'button' },
    });
    changelogLink.addEventListener('click', (e) => {
      e.preventDefault();
      options.onOpenChangelog?.();
    });
  }

  return card;
}
