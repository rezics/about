import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS | Offener universeller Index und Community',
    description:
      'Entdecke Bücher, Anime, Manga, Spiele, Visual Novels, Software, MCP-Server, Skills und APIs auf REZICS. Erstelle Listen und diskutiere mit anderen Fans.',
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
  home: {
    hero: {
      headline: 'Alles, was dir wichtig ist, in einem Index.',
      lede: 'Bücher, Anime, Manga, Spiele, Software und Visual Novels sowie Werkzeuge für KI-Agenten. Jedes Ding hat eine Identität. Diskussionen, Bewertungen und Wiki gehören dazu.',
      primary: 'Zu REZICS',
      imageAlt: 'Neun farbige Papierstücke liegen auf warmweißem Papier übereinander. Fensterlicht fällt von links oben darauf.',
    },
    kinds: {
      eyebrow: 'Neun Arten',
      headline: ['Jede Art hat ihren eigenen Platz;', 'dahinter stehen derselbe Index und dasselbe Konto.'],
      lines: {
        anime: 'Staffeln, Folgen und Sendetermine',
        manga: 'Bände, Kapitel und Übersetzungen',
        software: 'Kompatibilität und Bezugsquellen',
      },
    },
    statement: {
      text: 'Ein Roman, seine Manga-, Anime- und Spieladaption,',
      sub: 'hat in REZICS vier Identitäten in einem Beziehungsgraphen. Wird ein Fakt in einer Sprache korrigiert, aktualisieren sich alle Seiten, die ihn verwenden.',
    },
    identity: {
      eyebrow: 'Universeller Index',
      headline: 'Namen in verschiedenen Sprachen verweisen auf dieselbe Identität.',
      body: [
        'Ein Werk hat auf Chinesisch, Japanisch und Englisch je einen Namen. In REZICS verweisen alle auf dieselbe Identität. Ausgaben, Übersetzungen und Adaptionen bleiben getrennt und miteinander verknüpft.',
        'Deine Bibliothek, Bewertungen und Fortschritte gehören zu dieser Identität. Auch beim Wechsel der Sprache siehst du denselben Eintrag.',
      ],
      link: 'Universellen Index ansehen',
      imageAlt: 'Fünf gleich große Papierstücke in verschiedenen Farben liegen leicht versetzt übereinander.',
    },
    community: {
      eyebrow: 'Communities und Websites',
      headline: 'Rund um Werke zusammenkommen und eine eigene Website haben.',
      body: [
        'Diskussionen, Bewertungen und Listen sind direkt mit dem Werk verknüpft. In einer Community kommen Menschen rund um Geschichten, Sprachen oder gemeinsame Interessen zusammen. Jede hat eigene Mitglieder, Regeln und Moderation.',
        'Mit einer Zone baust du für deine Community eine vollständige Website mit eigenen Seiten, Navigation und Gestaltung. Die Daten stammen weiterhin aus demselben Graphen.',
      ],
      link: 'Communities und Websites ansehen',
      imageAlt: 'Ein dunkelpetrolfarbenes Blatt ist zu einem kleinen Haus gefaltet. Daneben liegen einige kleine farbige Papierstücke.',
    },
    platform: {
      eyebrow: 'Fünf Module',
      headline: 'Eine Plattform, zugleich Bibliothek, Shop, Datenbank, Forum und Wiki.',
      lead: 'Alle neun Arten bestehen aus denselben fünf Modulen. Eine neue Art lässt sich durch Konfiguration ergänzen, ohne eine eigene Anwendung zu bauen.',
      modules: {
        'universal-index': 'Eine Identität, alle Ausgaben, sprachübergreifende Namen und Beziehungen',
        community: 'Community, Diskussionen, Bewertungen, Listen und Folgen',
        zones: 'Jede Community baut ihre Website und ihr Wiki+ auf dem gemeinsamen Graphen',
        create: 'Schreiben, Lesen, Ausgaben, Veröffentlichung und Lizenzen',
        trust: 'Quellen und Belege, Rechte, Moderationsregeln und Datenschutz',
      },
    },
    agents: {
      eyebrow: 'Entwickler und KI-Agenten',
      headline: 'Dieselbe API für die Website und deine Anwendung.',
      lead: 'Mit API, MCP-Server und SDK können deine Anwendung oder dein Agent Daten lesen, deine Bibliothek verwalten und Vorschläge einreichen. Agenten handeln mit deinen Berechtigungen. Änderungen werden erst nach einer Prüfung durch Menschen übernommen.',
      link: 'Ressourcen für Entwickler ansehen',
      code: ['# Katalog durchsuchen, keine Anmeldung nötig', 'curl -G \\', '  "$REZICS_API/v1/search/catalogue" \\', '  --data-urlencode "q=Light Novel" \\', '  -d language=de -d limit=5'].join('\n'),
      codeLabel: 'Beispiel einer curl-Anfrage für die REZICS-Katalogsuche',
      caption: 'Setze REZICS_API auf die URL des API-Dienstes. language legt die Anzeigesprache der Suchergebnisse fest.',
    },
    principles: {
      eyebrow: 'Grundsätze',
      headline: 'Was wir allen Nutzern zusagen.',
      items: [
        { title: 'Offener Quellcode', body: 'REZICS veröffentlicht seinen Quellcode unter AGPL-3.0. Jeder kann ihn lesen, selbst betreiben und verbessern.' },
        { title: 'Keine Werbetracker', body: 'Wir verwenden keine Werbetracker und verkaufen keine personenbezogenen Daten.' },
        { title: 'Private Daten bleiben aus dem Training', body: 'Private Entwürfe und Leseverläufe werden standardmäßig nicht zum Training von KI-Modellen verwendet. Dafür ist eine gesonderte, ausdrückliche Zustimmung nötig.' },
        { title: 'Deine Daten bleiben portabel', body: 'Bibliothek, Listen und Entwürfe lassen sich exportieren. Die grundlegende Teilnahme und der Export sind kostenlos.' },
        { title: 'Automatisierung ist gekennzeichnet', body: 'Offizielle und externe automatisierte Aktionen kennzeichnen sich öffentlich als automatisiert und nennen den verantwortlichen Betreiber.' },
      ],
    },
    finale: {
      headline: 'Bring mit, was dir wichtig ist.',
      body: 'Erstelle ein Konto. Deine Bibliothek, Listen und Bewertungen liegen dann im selben Graphen.',
    },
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
