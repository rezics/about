import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS: An open universal index and community',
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
