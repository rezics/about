import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS | Index universel et communauté',
  },
  nav: {
    products: 'Produits',
    engine: 'Modules',
    developers: 'Développeurs',
    roadmap: 'Feuille de route',
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu principal',
    action: 'Accéder à REZICS',
    groups: { works: 'Œuvres et logiciels', agents: 'Agents IA et développeurs' },
  },
  notFound: {
    meta: {
      title: 'Page introuvable',
      description:
        'Aucune page de REZICS ne correspond à cette adresse. Revenez à l’accueil, parcourez un catalogue ou choisissez un guide pour trouver une œuvre, une édition ou un outil de développement.',
    },
    eyebrow: '404',
    headline: 'Cette page est introuvable.',
    body: 'Le lien a peut-être changé. Revenez à l’accueil ou choisissez un sujet ci-dessous.',
    back: 'Retour à l’accueil',
    imageAlt: 'Une feuille bleu clair découpée en son centre laisse voir le papier dessous.',
    restart: 'Reprendre votre recherche',
  },
  footer: {
    tagline: 'Index universel ouvert et communautés',
    sitemap: 'Plan du site',
    agents: 'Agents IA',
    source: 'Code source',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: 'Ce site ne mesure pas le trafic et ne charge aucune ressource tierce.',
    copyright: '© 2026 REZICS Inc.',
  },
};
