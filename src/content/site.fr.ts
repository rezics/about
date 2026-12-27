import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS | Index universel et communauté',
    description:
      'Explorez livres, animés, mangas, jeux, romans visuels, logiciels, serveurs MCP, compétences et API sur REZICS. Créez des listes et discutez entre fans.',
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
    productsIntro: {
      title: 'Neuf domaines, un seul index',
      body: 'Chacun a ses pages et repose sur les mêmes fonctions et le même index.',
      all: 'Tout voir',
    },
    engineIntro: {
      title: 'Cinq modules, quinze fonctions',
      body: 'Ces modules composent chaque domaine et servent aussi aux communautés et aux développeurs.',
      all: 'Voir l’ensemble du moteur',
    },
    groups: { works: 'Œuvres et logiciels', agents: 'Agents IA et développeurs' },
  },
  home: {
    hero: {
      headline: 'Tout ce qui vous intéresse dans un même index.',
      lede: 'Livres, anime, manga, jeux, logiciels, romans visuels et outils pour agents IA : chaque élément possède une identité unique, à laquelle se rattachent discussions, notes et Wiki.',
      primary: 'Accéder à REZICS',
      imageAlt: 'Neuf feuilles de couleur se chevauchent sur un fond blanc chaud, sous la lumière d’une fenêtre en haut à gauche.',
    },
    kinds: {
      eyebrow: 'Neuf domaines',
      headline: ['Chaque domaine a sa place ;', 'tous reposent sur le même index et le même compte.'],
      lines: {
        anime: 'Saisons, épisodes et calendrier',
        manga: 'Volumes, chapitres et traductions',
        software: 'Compatibilité et téléchargement',
      },
    },
    statement: {
      text: 'Un roman, son manga, son anime et son jeu,',
      sub: 'ont quatre identités reliées dans REZICS. Une correction dans une langue met à jour toutes les pages concernées.',
    },
    identity: {
      eyebrow: 'Index universel',
      headline: 'Des noms différents, une seule identité.',
      body: [
        'Une même œuvre porte un nom en chinois, en japonais et en anglais. Dans REZICS, tous renvoient à la même identité. Éditions, traductions et adaptations restent distinctes et liées entre elles.',
        'Votre Bibliothèque, vos notes et votre progression restent liées à cette identité, quelle que soit la langue d’affichage.',
      ],
      link: 'Voir l’index universel',
      imageAlt: 'Cinq feuilles de même taille et de couleurs différentes sont décalées les unes sur les autres.',
    },
    community: {
      eyebrow: 'Communautés et Zones',
      headline: 'Réunissez-vous autour des œuvres et créez votre site.',
      body: [
        'Discussions, notes et listes sont liées aux œuvres. Chaque communauté rassemble des personnes autour d’une histoire, d’une langue ou d’un intérêt commun, avec ses membres, ses règles et sa gouvernance.',
        'Créez un site complet avec une Zone et choisissez ses pages, sa navigation et son thème. Les données proviennent toujours du même index.',
      ],
      link: 'Voir les communautés et les Zones',
      imageAlt: 'Une feuille bleu canard pliée en maison se dresse sur le papier, entourée de petites feuilles colorées.',
    },
    platform: {
      eyebrow: 'Cinq modules',
      headline: 'Une plateforme qui fait office de bibliothèque, de boutique, de catalogue, de forum et de Wiki.',
      lead: 'Les neuf domaines reposent sur les mêmes cinq modules. Pour en ajouter un, il suffit de le configurer, sans créer une autre application.',
      modules: {
        'universal-index': 'Une identité, toutes les éditions, des noms et des liens entre les langues',
        community: 'Communautés, discussions, notes, listes et abonnements',
        zones: 'Chaque communauté crée son site et son Wiki+ sur l’index partagé',
        create: 'Écriture, lecture, éditions, vente et licences',
        trust: 'Sources et preuves, droits, règles de gouvernance et vie privée',
      },
    },
    agents: {
      eyebrow: 'Développeurs et agents IA',
      headline: 'La même API, du site à votre application.',
      lead: 'L’API, le serveur MCP et le SDK permettent à votre application ou à votre agent de lire les données, de gérer votre Bibliothèque et de soumettre des propositions. Les agents agissent selon vos autorisations, et leurs propositions sont examinées par une personne avant application.',
      link: 'Voir les ressources pour les développeurs',
      code: ['# Rechercher dans le catalogue sans se connecter', 'curl -G \\', '  "$REZICS_API/v1/search/catalogue" \\', '  --data-urlencode "q=roman léger" \\', '  -d language=fr -d limit=5'].join('\n'),
      codeLabel: 'Exemple de requête curl pour rechercher dans le catalogue REZICS',
      caption: 'Définissez REZICS_API sur l’adresse du service API. Le paramètre language choisit la langue des résultats.',
    },
    principles: {
      eyebrow: 'Principes',
      headline: 'Nos engagements envers chaque personne.',
      items: [
        { title: 'Code source ouvert', body: 'REZICS publie son code source sous licence AGPL-3.0. Chacun peut le consulter, l’héberger et l’améliorer.' },
        { title: 'Aucun suivi publicitaire', body: 'Nous n’utilisons pas de traceurs publicitaires et ne vendons pas de données personnelles.' },
        { title: 'Vos données privées ne servent pas à entraîner des modèles', body: 'Par défaut, les brouillons privés et l’historique de lecture ne servent pas à entraîner des modèles d’IA. Vous devez donner votre accord séparément.' },
        { title: 'Vos données restent exportables', body: 'Vous pouvez exporter votre Bibliothèque, vos listes et vos brouillons. La participation de base et les exports sont gratuits.' },
        { title: 'Les automatisations sont signalées', body: 'Les automatisations de REZICS et de tiers indiquent clairement qu’elles sont automatisées et nomment leur responsable.' },
      ],
    },
    finale: {
      headline: 'Retrouvez ici ce qui compte pour vous.',
      body: 'Avec un compte, votre Bibliothèque, vos listes et vos notes se retrouvent dans le même index.',
    },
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
