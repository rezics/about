// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: 'Œuvre',
    question: ['Où avez-vous déjà vu', 'ce cygne ?'],
    from: 'Traversée de nuit · Animation clé',
    credit: 'Lin Cheng',
    to: 'Sur l’autre rive · Illustration',
    title: 'Sur l’autre rive',
    kind: 'Album',
    answer: 'Dans un album de votre enfance.',
    evidence: 'Le nom de Lin Cheng figure au générique et sur la page de copyright de l’album.',
    opening: 'Le premier cygne.',
    line: 'Le premier cygne.',
    return: 'Quelqu’un a retrouvé les premières esquisses de Lin Cheng. Dans un coin de la page, le cygne est à peine ébauché.'
  },
  {
    id: 'person',
    label: 'Personne',
    question: ['Qui a écrit', 'cette réplique ?'],
    from: 'Écho · Scénario',
    credit: 'Shen Yu',
    to: 'Aussi connue sous le nom de Yu Yan',
    title: 'Migrateurs',
    kind: 'Roman',
    answer: 'Vous avez lu ses romans sous un autre nom.',
    evidence: 'La notice de la première édition donne son nom de scénariste.',
    opening: 'Un autre nom de plume.',
    line: 'Une plume, deux noms.',
    return: 'En classant ses lettres, une lectrice a découvert une troisième signature.'
  },
  {
    id: 'question',
    label: 'Question',
    question: ['Où coule la rivière', 'du poème ?'],
    from: 'Le Retour · Ancien nom',
    credit: 'Luchuan',
    to: 'Aujourd’hui la Rivière blanche',
    title: 'Cours d’eau',
    kind: 'Histoire locale',
    answer: 'Sur la carte actuelle, c’est la Rivière blanche.',
    evidence: 'Un ancien atlas indique les deux noms sur le même cours d’eau.',
    opening: 'Écoutez ce nom.',
    line: 'Une rivière traverse ces pages.',
    return: 'Quelqu’un a enregistré le poème en dialecte local. Pour la première fois, vous entendez l’ancien nom de la rivière.'
  }
] as const;

export const railway = {
  description: 'REZICS répertorie œuvres, personnes et idées par-delà les langues et les disciplines. Suivez les liens, vérifiez les sources et partagez vos découvertes.',
  alt: 'Le train passe sous un portique de lettres vers la Voie lactée. Deux noms se superposent. Une boussole devient horloge. Des années après, une note apparaît en marge.',
  cover: 'L’histoire que vous aimez. Les rails filent sous un portique de lettres.',
  title: ['L’histoire', 'que vous aimez.'],
  intro: 'Un index des savoirs que nous écrivons ensemble.',
  start: 'Entrer dans le récit',
  jump: 'Tous les produits',
  calm: 'Lire sans animation',
  calmShort: 'Vue fixe',
  again: 'Partir en voyage',
  departure: 'Départ',
  choose: 'Choisir un point de départ',
  route: 'Suivre le lien',
  acts: [
    'Départ',
    'Découvrir',
    'Garder',
    'Retrouver'
  ],
  catalogue: {
    label: 'Index',
    action: 'Explorer l’index'
  },
  compare: {
    label: 'Liens',
    action: 'Comprendre les liens'
  },
  wiki: {
    label: 'Sources',
    heading: 'D’où vient ce nom ?',
    action: 'Comparer',
    correction: 'Corriger une fiche'
  },
  library: {
    label: 'Bibliothèque',
    summary: 'Enregistrer un exemplaire et retrouver un passage',
    heading: ['Certaines histoires', 'se lisent et se relisent.'],
    action: 'Voir la bibliothèque'
  },
  realms: {
    label: 'Communauté',
    heading: ['Dans une autre ville,', 'quelqu’un ouvre la même page.'],
    action: 'Voir les communautés'
  },
  studio: {
    label: 'Créer',
    heading: 'Qu’a-t-on écrit dans la marge ?',
    action: 'Explorer Studio'
  },
  return: {
    label: 'Retour',
    kicker: 'Des années plus tard',
    heading: ['Votre histoire', 'continue.'],
    action: 'Voir tous les produits'
  }
} as const;

export const lines = [
  'Une phrase en mémoire. Un nom dans une autre langue. Une question qui vous accompagne depuis des années. ',
  'L’histoire que vous aimez.    Le premier cygne.    ',
  'Jeux    /    Animation    /    Sciences    /    Cinéma    /    Livres    /    Personnes    /    Lieux    /    Idées    ',
  'Qui a créé le monde de l’autre côté de l’écran ? Où le premier dessin est-il apparu ? ',
  'Un guide de terrain    ·    Une photographie    ·    Un trait de crayon dans la marge    ·    Un nom au générique    ',
  'Une autre ville, une autre langue, la même question. Quelque part, une main inconnue a consigné une réponse. ',
  'Des années plus tard, le livre s’ouvre à la page où vous l’aviez laissé. Dans la marge, quelques mots nouveaux, d’une autre main. '
] as const;

export const inscription = 'Œuvres  ·  Personnes  ·  REZICS  ·  Lieux  ·  Idées  ·  ' as const;

export const fields = [
  'Jeux',
  'Sciences',
  'Personnes',
  'Lieux',
  'Cinéma',
  'Livres'
] as const;
