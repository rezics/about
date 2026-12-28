export const railway = {
  description: 'REZICS répertorie œuvres, personnes et idées par-delà les langues et les disciplines. Suivez les liens, vérifiez les sources et partagez vos découvertes.',
  alt: 'Au-delà du portail de lettres, des mots montent de la voie et dessinent une carte du ciel. Dans l’oculaire, une bibliothèque apparaît. La boussole sur la couverture d’un livre devient une horloge de gare. À la sortie de la gare, la lumière de l’aube se change en plume et trace les premiers mots sur la page.',
  cover: 'L’histoire que vous aimez. Les rails filent sous un portique de lettres.',
  title: [ 'L’histoire', 'que vous aimez.' ],
  intro: 'Un index ouvert qui relie les œuvres et les personnes',
  start: 'Entrer dans le récit',
  jump: 'Tous les produits',
  calm: 'Lire sans animation',
  calmShort: 'Vue fixe',
  again: 'Partir en voyage',
  acts: [ 'Début', 'Explorer', 'Bibliothèque', 'Communauté', 'Écrire' ],
  catalogue: {
    passages: [ 'La dernière page', 'L’histoire continue' ],
    action: 'Poursuivre la découverte'
  },
  compare: { heading: [ 'Prochain', 'arrêt ?' ] },
  wiki: { heading: [ 'Une œuvre aimée', 'vous mène à la suivante.' ], action: 'Explorer l’index' },
  library: {
    label: 'Bibliothèque',
    summary: 'Enregistrer un exemplaire et retrouver un passage',
    heading: [ 'Vos envies de lecture', 'Votre marque-page' ],
    action: 'Étagères et suivi de lecture'
  },
  realms: { heading: [ 'Vous aussi,', 'vous l’aimez.' ], action: 'Rencontrer d’autres lecteurs' },
  studio: { heading: [ 'Cette page', 'est à vous.' ], action: 'Découvrir les outils d’écriture' },
  return: { heading: 'À suivre', action: 'Voir tous les produits' }
} as const;

export const lines = [
  'Chaque page ouvre sur une nouvelle histoire.    ',
  'L’histoire que vous aimez.    À suivre    ',
  'Jeux    /    Animation    /    Sciences    /    Cinéma    /    Livres    /    Personnes    /    Lieux    /    Idées    ',
  'Un même monde en plusieurs langues. Auteurs et lecteurs se retrouvent autour des œuvres qu’ils aiment.    ',
  'Vos envies de lecture    Votre marque-page    Où commence votre prochaine histoire ?    ',
  'La dernière page    L’histoire continue    Vous aussi, vous l’aimez.    ',
  'Cette page est à vous.    Un index ouvert qui relie les œuvres et les personnes    '
] as const;

export const inscription = 'Œuvres  ·  Personnes  ·  REZICS  ·  Lieux  ·  Idées  ·  ' as const;

export const fields = [ 'Jeux', 'Sciences', 'Personnes', 'Lieux', 'Cinéma', 'Livres' ] as const;
