export const starts = [
  {
    id: 'work',
    label: 'Œuvre',
    start: 'Dans un jeu que vous aimez, les dessins ont un air familier. Où avez-vous déjà vu ce coup de crayon ?',
    connection: 'Le générique du jeu vous mène à l’illustratrice. Parmi ses œuvres, un album de votre enfance. Sa couverture vous ramène au jeu.',
    opening: 'Tout a commencé par un dessin.',
    line: 'Au début, il y avait les dessins.',
    return: 'Rouvrez le jeu enregistré il y a des années. Quelqu’un a ajouté un lien vers les premières esquisses de l’artiste. Au coin d’une page, le tout premier dessin de votre personnage préféré.',
  },
  {
    id: 'person',
    label: 'Personne',
    start: 'Dans une réplique de film, vous reconnaissez la voix d’une écrivaine que vous aimez. Mais le scénario porte un autre nom. Qui l’a écrit ?',
    connection: 'Elle signait de deux noms. Dans REZICS, chacun mène à ses livres et à ses films. Chaque œuvre garde la signature d’origine.',
    opening: 'Elle écrivait sous deux noms.',
    line: 'Une plume, deux noms.',
    return: 'Rouvrez la fiche de l’écrivaine que vous aviez gardée. Un lecteur a retrouvé son troisième nom de plume dans une série de lettres. Tout un pan de sa vie s’ouvre à vous.',
  },
  {
    id: 'question',
    label: 'Question',
    start: 'Un poème évoque une rivière introuvable sur la carte. Comment l’appelait-on ici il y a un siècle ?',
    connection: 'Un vieux guide de terrain donne les deux noms de la rivière. Partez du poème pour la situer sur la carte. Partez de la rivière pour découvrir le poème.',
    opening: 'La rivière portait un autre nom.',
    line: 'Une rivière traverse ces pages.',
    return: 'Dépliez la carte que vous aviez gardée. Quelqu’un a ajouté un enregistrement du poème dans la langue du pays. Pour la première fois, vous entendez l’ancien nom de la rivière.',
  },
] as const;

export const railway = {
  description:
    'REZICS répertorie œuvres, personnes et idées par-delà les langues et les disciplines. Suivez les liens, vérifiez les sources et partagez vos découvertes.',
  alt: 'Un portail tissé de lettres s’ouvre sur une voie ferrée dans la Voie lactée. Des étoiles lointaines dessinent un cygne, puis s’écartent pour former une carte. Au-delà d’un télescope et d’une bibliothèque, une gare brille. Ses lumières deviennent des lettres sous une plume, puis un livre ouvert.',
  cover: 'REZICS. L’histoire que vous aimez. Une étincelle flotte au-dessus des rails, sous un portail tissé de lettres.',
  title: ['L’histoire', 'que vous aimez.'],
  intro: 'REZICS est un index partagé des savoirs. Découvrez ce qui relie les œuvres, les personnes et les idées par-delà les langues et les disciplines.',
  start: 'Suivre la lumière',
  jump: 'Tous les produits',
  calm: 'Lire sans animation',
  calmShort: 'Vue fixe',
  again: 'Partir en voyage',
  departure: 'Départ',
  choose: 'Choisir un point de départ',
  route: 'Suivre le lien',
  map: ['Lieux', 'Worlds', 'Événements'],
  catalogue: {
    label: 'Index',
    kicker: 'L’index',
    heading: ['Partez d’où', 'vous voulez.'],
    action: 'Explorer l’index',
  },
  compare: {
    label: 'Liens',
    kicker: 'Entre disciplines',
    heading: ['Suivez', 'le fil.'],
    action: 'Comprendre les liens',
  },
  wiki: {
    label: 'Sources',
    kicker: 'Savoirs partagés',
    heading: ['Regardez', 'de plus près.'],
    text: 'D’où vient ce lien ? Comparez deux fiches côte à côte, vérifiez la source de chaque affirmation et proposez une correction dans le Wiki.',
    action: 'Comparer',
    correction: 'Corriger une fiche',
  },
  library: {
    label: 'Bibliothèque',
    kicker: 'Votre bibliothèque',
    summary: 'Enregistrer un exemplaire et retrouver un passage',
    heading: ['Marquez', 'votre page.'],
    text: 'Enregistrez l’édition qui se trouve sur votre étagère, même si elle n’existe que sur papier. Lisez ici les chapitres disponibles et reprenez là où vous en étiez. Vos notes restent privées.',
    action: 'Voir la bibliothèque',
  },
  realms: {
    label: 'Communauté',
    kicker: 'Realms',
    heading: ['Trouvez', 'les vôtres.'],
    text: 'Un cercle de traduction et un club d’histoire peuvent partager un même catalogue. Chaque communauté y apporte ses questions, ses débats et ses critiques.',
    action: 'Voir les communautés',
  },
  studio: {
    label: 'Créer',
    kicker: 'Studio',
    heading: ['Écrivez', 'la suite.'],
    text: 'Commencez par un brouillon privé. Publiez un chapitre dès qu’il est prêt. Un éditeur peut le reprendre dans un autre recueil en conservant votre nom et la version exacte du texte.',
    action: 'Explorer Studio',
  },
  return: {
    label: 'Retour',
    kicker: 'Des années plus tard',
    heading: ['Regardez', 'à nouveau.'],
    action: 'Voir tous les produits',
  },
} as const;

export const lines = [
  'Une phrase en mémoire. Un nom dans une autre langue. Une question qui vous accompagne depuis des années. ',
  'L’histoire que vous aimez. Un point de lumière au loin et la première ligne d’un voyage. ',
  'Jeux    /    Animation    /    Sciences    /    Cinéma    /    Livres    /    Personnes    /    Lieux    /    Idées    ',
  'Qui a créé le monde de l’autre côté de l’écran ? Où le premier dessin est-il apparu ? ',
  'Un guide de terrain    ·    Une photographie    ·    Un trait de crayon dans la marge    ·    Un nom au générique    ',
  'Une autre ville, une autre langue, la même question. Quelque part, une main inconnue a consigné une réponse. ',
  'Des années plus tard, le livre s’ouvre à la page où vous l’aviez laissé. Dans la marge, quelques mots nouveaux, d’une autre main. ',
] as const;

export const inscription = 'Œuvres  ·  Personnes  ·  REZICS  ·  Lieux  ·  Idées  ·  ';
export const fields = ['Jeux', 'Sciences', 'Personnes', 'Lieux', 'Cinéma', 'Livres'];
