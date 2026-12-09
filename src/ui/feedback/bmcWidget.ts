import {
  BMC_BUTTON_COLOR,
  BMC_BUTTON_IMG_URL,
  BMC_BUTTON_LABEL,
  BMC_URL,
  GITHUB_REPO_URL,
  GITHUB_STAR_BUTTON_LABEL,
} from '../../core/constants';

/**
 * Renders the official Buy Me a Coffee button image using native Obsidian DOM helpers (`createEl`).
 */
export function renderBuyMeACoffeeButton(container: HTMLElement): HTMLAnchorElement {
  const link = container.createEl('a', {
    cls: 'nf-bmc-img-btn',
    href: BMC_URL,
    attr: {
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': BMC_BUTTON_LABEL,
    },
  });

  link.createEl('img', {
    attr: {
      src: BMC_BUTTON_IMG_URL,
      alt: BMC_BUTTON_LABEL,
      height: '36',
    },
  });

  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(BMC_URL, '_blank');
  });

  return link;
}

/**
 * Mount a Buy Me a Coffee support button into `container`.
 */
export function mountBuyMeACoffeeWidget(container: HTMLElement): void {
  container.empty();
  const link = container.createEl('a', {
    cls: 'nf-bmc-button',
    text: `☕ ${BMC_BUTTON_LABEL}`,
    href: BMC_URL,
    attr: {
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': BMC_BUTTON_LABEL,
    },
  });
  link.setCssStyles({
    backgroundColor: BMC_BUTTON_COLOR,
    color: '#ffffff',
  });
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(BMC_URL, '_blank');
  });
}

/**
 * Mount a GitHub Star button into `container`.
 */
export function mountGitHubStarWidget(container: HTMLElement): void {
  container.empty();
  const link = container.createEl('a', {
    cls: 'nf-github-star-button',
    text: `⭐ ${GITHUB_STAR_BUTTON_LABEL}`,
    href: GITHUB_REPO_URL,
    attr: {
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': GITHUB_STAR_BUTTON_LABEL,
    },
  });
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(GITHUB_REPO_URL, '_blank');
  });
}
