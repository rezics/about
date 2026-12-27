import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS: An open universal index and community',
    description:
      'Find books, anime, manga, games, visual novels, software, MCP servers, skills and APIs on REZICS. Make lists, rate works and write Wiki+ pages together.',
  },
  nav: {
    products: 'Products',
    engine: 'Modules',
    developers: 'Developers',
    roadmap: 'Roadmap',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to main content',
    action: 'Visit REZICS',
    productsIntro: {
      title: 'Nine kinds, one index',
      body: 'Each has its own pages, built from the same parts and connected to the same graph.',
      all: 'View all',
    },
    engineIntro: {
      title: 'Five modules, fifteen parts',
      body: 'Every kind uses these modules. Communities and developers build with them too.',
      all: 'Explore the engine',
    },
    groups: { works: 'Works and software', agents: 'AI agents and developers' },
  },
  home: {
    hero: {
      headline: 'Everything you care about, in one index.',
      lede: 'Books, anime, manga, games, software, and visual novels, along with tools for AI agents. Each thing has one identity, with its discussions, ratings, and Wiki attached.',
      primary: 'Visit REZICS',
      imageAlt: 'Nine sheets of colored paper overlap across a warm white surface, lit by a window from the upper left.',
    },
    kinds: {
      eyebrow: 'Nine kinds',
      headline: ['Every kind has its own place.', 'All share one index and one account.'],
      lines: {
        anime: 'Seasons, episodes, and schedules',
        manga: 'Volumes, chapters, and translations',
        software: 'Compatibility and availability',
      },
    },
    statement: {
      text: 'A novel, its manga, anime, and game',
      sub: 'have four identities in REZICS, joined in one graph. When someone corrects a fact in any language, every page that uses it is updated.',
    },
    identity: {
      eyebrow: 'Universal index',
      headline: 'Names in different languages point to one identity.',
      body: [
        'A work can have Chinese, Japanese, and English names, all pointing to the same identity in REZICS. Editions, translations, and adaptations stay distinct and connected.',
        'Your library, ratings, and progress follow that identity. Browse in another language and you still see the same record.',
      ],
      link: 'Explore the universal index',
      imageAlt: 'Five same-sized sheets in different colors overlap in a row, like five colors of the same page.',
    },
    community: {
      eyebrow: 'Communities and Zones',
      headline: 'Gather around works and build a site of your own.',
      body: [
        'Discussions, ratings, and lists connect to the work itself. A Realm brings people together around a story, language, or shared interest, with its own members, rules, and moderation.',
        'Use a Zone to build a complete site for your community. Set its pages, navigation, and theme while using the same graph of data.',
      ],
      link: 'Explore communities and Zones',
      imageAlt: 'A sheet of deep teal paper is folded into a small house, with a few small colored sheets nearby.',
    },
    platform: {
      eyebrow: 'Five modules',
      headline: 'One platform for a library, store, database, forum, and Wiki.',
      lead: 'All nine kinds use the same five modules. Add a kind through configuration, without building another application.',
      modules: {
        'universal-index': 'One identity, every edition, names and relations across languages',
        community: 'Realms, discussions, ratings, lists, and follows',
        zones: 'Each community builds its own site and Wiki+ on the shared graph',
        create: 'Writing, reading, editions, publishing, and rights',
        trust: 'Sources and evidence, rights, moderation rules, and privacy',
      },
    },
    agents: {
      eyebrow: 'Developers and AI agents',
      headline: 'The same API, from the website to your app.',
      lead: 'Use the API, MCP server, and SDK to let your app or agent read data, manage your library, and submit proposals. Agents act within your permissions, and proposed changes take effect only after human review.',
      link: 'Explore developer resources',
      code: ['# Search the catalogue without signing in', 'curl -G \\', '  "$REZICS_API/v1/search/catalogue" \\', '  --data-urlencode "q=light novel" \\', '  -d language=en -d limit=5'].join('\n'),
      codeLabel: 'Example request to search the REZICS catalogue with curl',
      caption: 'Set REZICS_API to the API service URL. The language parameter sets the display language for search results.',
    },
    principles: {
      eyebrow: 'Principles',
      headline: 'Our commitments to every user.',
      items: [
        { title: 'Open source', body: 'REZICS is open source under AGPL-3.0. Anyone can read, host, and improve the code.' },
        { title: 'No ad trackers', body: 'We do not use ad trackers or sell personal data.' },
        { title: 'Private data is not used for training', body: 'Private drafts and reading records are not used to train AI models by default. You must opt in separately.' },
        { title: 'Take your data with you', body: 'Export your library, lists, and drafts. Basic participation and exports are free.' },
        { title: 'Automation is identified', body: 'Official and third-party automated actions identify themselves as automated and name the operator responsible.' },
      ],
    },
    finale: {
      headline: 'Bring what you care about.',
      body: 'Create an account to bring your library, lists, and ratings into the same graph.',
    },
  },
  notFound: {
    meta: {
      title: 'Page not found',
      description:
        'This address does not lead to a page on REZICS. Return home, explore a catalogue or choose a guide to find a work, a release or a developer tool.',
    },
    eyebrow: '404',
    headline: 'This page is not here.',
    body: 'The link may have changed. Go back to the homepage or choose a subject below.',
    back: 'Back to home',
    imageAlt: 'A square has been cut from the center of a pale blue sheet, revealing the paper beneath. The cutout is gone.',
    restart: 'Pick up your search',
  },
  footer: {
    tagline: 'An open universal index and community',
    sitemap: 'Site map',
    agents: 'AI agents',
    source: 'Source code',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: 'This site does not track traffic or load third party resources.',
    copyright: '© 2026 REZICS Inc.',
  },
};
