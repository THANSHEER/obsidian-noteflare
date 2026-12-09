// brief2motion: everything a brief changes lives here. The agent edits this file, not the engine.
// This starter runs with no images: the dust forms a word, the chapters show colour swatches.
// Replace EVERY text field below with copy written from the user's brief. Never ship invented reviews,
// ratings, customer names or statistics. A worked example with photos, a sequence and captions: examples/copper-no-7/
//
// assemble.targets   up to 4 shapes the dust forms. { type: 'image', src, style, mask, relief, fill } or { type: 'text', text, font, fill }
//                    style 'halftone' = round dots on a grid (faces); leave it out for stipple (products, logos)
//                    mask 'oval' fades photo edges; fill = share of the frame height the subject takes (default 0.84)
// assemble.sequence  optional. The order the shapes appear, repeats allowed: [0, 1, 0, 2] = shape 1 pours into shape 0, then shape 2
// assemble.captions  optional, one per sequence step: null | 'Title' | { kicker, n, title, body, tint }
// assemble.colour    'photo' = each dot takes the picture's colour; leave it out for one ink colour
// assemble.offsetX   share of the screen width the subject moves right on wide screens (0 = centred); offsetY moves it up.
//                    The subject shrinks if the move would push it off screen.
// assemble.points    dots per screen size. Lower them if the frame-time check fails.
// scroll.length      how long the hero stays pinned, in % of a screen. Set scroll to null for a timed hero (no scroll).
// images in page.*   chapters and collection items take `image`, plus optional `srcset` and `sizes` so phones download a small file.
//                    Sizes that fit the 1.5 MiB budget: chapter 1200 px wide (and 720 px in srcset), collection 600 px wide, shapes 512 px.
export const cfg = {
  colors: {
    paper: '#f4efe6',   // page background (light theme default)
    'paper-2': '#fffaf2',
    ink: '#1d1b18',     // text and particle colour
    accent: '#9a4408',  // one saturated accent (buttons, kickers, the plane); keep 4.5:1 contrast on paper
  },

  assemble: {
    targets: [
      { type: 'text', text: 'NoteFlare', fill: 0.52 },
    ],
    offsetX: 0.16,        // up to 0.2 for a tall subject, less for a wide word
    offsetY: 0.14,        // share of the screen height the subject moves up on wide screens
    assembleOnLoad: true, // the dust forms on its own at load; scrolling drives the burst and the plane
    points: { desktop: 60000, mobile: 25000 },
    seed: 7,
    seconds: 3.2,         // used when scroll is off or with ?play
  },
  flight: { trigger: 'scroll', at: 0.45, duration: 1.2, section: '#hero',
    path: 'M -60 470 C 220 380, 380 120, 620 200 S 900 420, 1080 90' },   // SVG path in a 1000 x 600 box
  scroll: { length: 250 },   // set to null for a timed hero

  // The page: every word on it comes from here.
  page: {
    brand: 'NoteFlare',
    title: 'NoteFlare · Publish your Obsidian vault as a free website',
    description: 'Publish your Obsidian vault as a fast, public website on Cloudflare Workers or Pages, plus automatic private GitHub backups.',
    nav: {
      links: [
        { label: 'Features', href: '#story' },
        { label: 'Details', href: '#details' },
        { label: 'Changelog', href: 'changelog.html' },
        { label: 'Privacy', href: 'privacy.html' },
      ],
      cta: { label: 'Releases', href: 'https://github.com/THANSHEER/obsidian-noteflare/releases' },
    },
    hero: {
      kicker: 'Obsidian Plugin · GPL-3.0',
      headline: 'Your vault, published in one click.',
      subline: 'Turn Obsidian notes into a fast static site on Cloudflare Workers or Pages — with automatic private GitHub backups.',
      ctas: [
        { label: 'Install NoteFlare', href: 'obsidian://show-plugin?id=noteflare' },
        { label: 'View on GitHub', href: 'https://github.com/THANSHEER/obsidian-noteflare' },
      ],
      alt: 'Particle dust forming the word NoteFlare',
    },
    chaptersId: 'story',
    chapters: [
      {
        kicker: 'Cloudflare Workers',
        title: 'One-click direct publishing.',
        body: 'Publish your entire vault or selected folders straight to Cloudflare Workers via API. No terminal, no manual Git commands, and no GitHub App authorization required.',
        colour: '#5f7a3a',
      },
      {
        kicker: 'Digital Garden',
        title: 'Wikilinks, embeds, and multi-site.',
        body: 'Powered by mdgarden, NoteFlare resolves [[wikilinks]] and attachments automatically. Manage multiple independent sites from a single vault with custom domains.',
        colour: '#b4532a',
      },
      {
        kicker: 'Vault Backup',
        title: 'Private local-authoritative sync.',
        body: 'Back up your vault to a private GitHub repository automatically or on a schedule. API tokens stay encrypted in your operating system keychain.',
        colour: '#9a4408',
      },
    ],
    details: {
      id: 'details',
      kicker: 'Built for Obsidian',
      title: 'Everything you need',
      items: [
        { value: '1-Click', label: 'Cloudflare Workers API upload' },
        { value: 'mdgarden', label: 'Static site generator engine' },
        { value: 'Keychain', label: 'OS-native encrypted token storage' },
        { value: 'GPL-3.0', label: 'Open source on GitHub' },
      ],
    },
    process: {
      id: 'process',
      kicker: 'Workflow',
      title: 'From notes to live site',
      steps: [
        { title: 'Install & connect', body: 'Enable NoteFlare in Obsidian and save your Cloudflare and GitHub tokens in the setup wizard.' },
        { title: 'Choose your scope', body: 'Publish your whole vault or select specific folders and notes, then pick Workers or Pages.' },
        { title: 'Publish & back up', body: 'Click Publish Now to deploy your site to the edge and keep a private vault backup on GitHub.' },
      ],
    },
    cta: {
      id: 'start',
      kicker: 'Open Source',
      title: 'Found a bug or have a request?',
      body: 'Open an issue directly on GitHub to report bugs, request features, or track upcoming releases.',
      button: { label: 'Create GitHub Issue', href: 'https://github.com/THANSHEER/obsidian-noteflare/issues/new' },
    },
    footer: {
      text: 'NoteFlare · Obsidian plugin · GPL-3.0 License',
      credit: 'THANSHEER/obsidian-noteflare',
    },
  },
};
