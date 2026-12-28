// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: 'A work',
    question: ['Where have you seen', 'this swan before?'],
    from: 'Night Crossing · Key animation',
    credit: 'Lin Cheng',
    to: 'Across the Lake · Illustration',
    title: 'Across the Lake',
    kind: 'Picture book',
    answer: 'In a picture book you read as a child.',
    evidence: 'Lin Cheng’s name appears in the film credits and on the book’s copyright page.',
    opening: 'The first swan.',
    line: 'The first swan.',
    return: 'Someone found Lin Cheng’s early sketches. In the corner of a page, the swan is still half drawn.'
  },
  {
    id: 'person',
    label: 'A person',
    question: ['Who wrote', 'that line of dialogue?'],
    from: 'Echo · Screenplay',
    credit: 'Shen Yu',
    to: 'Also known as the novelist Yu Yan',
    title: 'Migrants',
    kind: 'Novel',
    answer: 'You read her novels under another name.',
    evidence: 'The first edition’s author bio gives the name she used for screenplays.',
    opening: 'She had another pen name.',
    line: 'One writer, two names.',
    return: 'A reader went through her letters. There, in her own hand, is a third pen name.'
  },
  {
    id: 'question',
    label: 'A question',
    question: ['Where does the river', 'in the poem flow?'],
    from: 'Homeward · Old name',
    credit: 'Luchuan',
    to: 'Now called the White River',
    title: 'Waterways',
    kind: 'Local history',
    answer: 'On today’s map, it’s the White River.',
    evidence: 'An old gazetteer marks both names beside the same stretch of water.',
    opening: 'Listen to the name.',
    line: 'A river runs through it.',
    return: 'Someone recorded the poem in the local dialect. For the first time you hear the river’s old name.'
  }
] as const;

export const railway = {
  description: 'REZICS is a shared index of works, people and ideas across languages and fields. Follow connections, check sources and add what you discover.',
  alt: 'A railway passes through a gate of letters into the Milky Way. Two credits meet on a page. A compass becomes a station clock. Years later, a new note appears.',
  cover: 'Meet the story you love. Rails run through a gate woven from letters.',
  title: ['Meet the story', 'you love.'],
  intro: 'A shared index of knowledge, written by all of us.',
  start: 'Enter the story',
  jump: 'All products',
  calm: 'Read without motion',
  calmShort: 'Still view',
  again: 'Start the journey',
  departure: 'Departure',
  choose: 'Choose a starting point',
  route: 'Follow the connection',
  acts: [
    'Departure',
    'Discover',
    'Keep',
    'Return'
  ],
  catalogue: {
    label: 'Index',
    action: 'Explore the index'
  },
  compare: {
    label: 'Connections',
    action: 'See how links work'
  },
  wiki: {
    label: 'Evidence',
    heading: 'Where did that name come from?',
    action: 'Compare entries',
    correction: 'Correct a fact'
  },
  library: {
    label: 'Library',
    summary: 'Save a copy and return to a passage',
    heading: ['Some stories', 'you read again and again.'],
    action: 'Explore Library'
  },
  realms: {
    label: 'Community',
    heading: ['In another city,', 'someone opens the same page.'],
    action: 'Explore communities'
  },
  studio: {
    label: 'Create',
    heading: 'What did they write in the margin?',
    action: 'Explore Studio'
  },
  return: {
    label: 'Return',
    kicker: 'Years later',
    heading: ['The story you love', 'is still unfolding.'],
    action: 'Explore all products'
  }
} as const;

export const lines = [
  'A line you remember. A name in another language. A question you have carried for years. ',
  'Meet the story you love.    The first swan.    ',
  'Games    /    Animation    /    Science    /    Film    /    Books    /    People    /    Places    /    Ideas    ',
  'Who made the world on the other side of the screen? Where did the first drawing appear? ',
  'A field guide    ·    A photograph    ·    A pencil mark in the margin    ·    A name in the credits    ',
  'Another city, another language, the same question. Somewhere a stranger has written down an answer. ',
  'Years later, the page opens where you left it. In the margin, in a different hand, something new. '
] as const;

export const inscription = 'Works  ·  People  ·  REZICS  ·  Places  ·  Ideas  ·  ' as const;

export const fields = [
  'Games',
  'Science',
  'People',
  'Places',
  'Film',
  'Books'
] as const;
