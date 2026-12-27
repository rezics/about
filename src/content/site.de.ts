import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS | Offener universeller Index und Community',
  },
  nav: {
    products: 'Produkte',
    engine: 'Module',
    developers: 'Entwickler',
    roadmap: 'Roadmap',
    menu: 'Menü',
    close: 'Schließen',
    skip: 'Zum Hauptinhalt',
    action: 'Zu REZICS',
    productsIntro: {
      title: 'Neun Arten, ein Index',
      body: 'Jede hat ihre eigene Seite. Darunter liegen dieselben Teile und derselbe Graph.',
      all: 'Alle ansehen',
    },
    engineIntro: {
      title: 'Fünf Module, fünfzehn Teile',
      body: 'Jede Art besteht aus diesen Modulen. Communities und Entwickler bauen damit ebenfalls.',
      all: 'Das Ganze ansehen',
    },
    groups: { works: 'Werke und Software', agents: 'KI-Agenten und Entwickler' },
  },
  notFound: {
    meta: {
      title: 'Diese Seite wurde nicht gefunden',
      description:
        'Unter dieser Adresse gibt es keine Seite bei REZICS. Kehre zur Startseite zurück, erkunde einen Katalog oder wähle einen Leitfaden, um ein Werk, eine Veröffentlichung oder ein Entwicklerwerkzeug zu finden.',
    },
    eyebrow: '404',
    headline: 'Diese Seite ist nicht hier.',
    body: 'Vielleicht hat sich der Link geändert. Kehre zur Startseite zurück oder wähle unten ein Thema.',
    back: 'Zur Startseite',
    imageAlt: 'In die Mitte eines hellblauen Blatts ist ein Loch geschnitten, durch das das Papier darunter zu sehen ist.',
    restart: 'Suche fortsetzen',
  },
  footer: {
    tagline: 'Offener universeller Index und Community',
    sitemap: 'Sitemap',
    agents: 'KI-Agenten',
    source: 'Quellcode',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: 'Diese Website analysiert keine Besuche und lädt keine Inhalte von Drittanbietern.',
    copyright: '© 2026 REZICS Inc.',
  },
};
