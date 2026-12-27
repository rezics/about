// A question at the bend, an answer at the crossing, a new discovery on return.
export const starts = [
  {
    id: 'work',
    label: 'A work',
    start: 'There’s something familiar about the drawings in a game you love. Where have you seen that hand before?',
    connection: 'The game’s credits lead you to the illustrator. There, among their works, is a picture book from your childhood. Its cover leads back to the game.',
    opening: 'It began with a drawing.',
    line: 'The drawings came first.',
    return: 'Open the game you saved years ago. Someone has linked the artist’s early sketches. There, in the corner of a page, is the first drawing of your favourite character.',
  },
  {
    id: 'person',
    label: 'A person',
    start: 'A line in a film sounds just like a writer you love. The screenplay bears a different name. Who wrote it?',
    connection: 'One writer used two names. In REZICS, either name leads to her books and films. Each work keeps the credit exactly as it appeared.',
    opening: 'She wrote under two names.',
    line: 'One writer, two names.',
    return: 'Return to the writer you saved. A reader has traced a third pen name to a set of letters. You can read a whole side of her life you never knew about.',
  },
  {
    id: 'question',
    label: 'A question',
    start: 'A poem names a river you can’t find on a map. What did people here call it a century ago?',
    connection: 'An old field guide gives the river both names. Start with the poem and find the river on a map. Start with the river and discover the poem.',
    opening: 'The river had another name.',
    line: 'A river runs through it.',
    return: 'Unfold the map you saved. Someone has added a recording of the poem in the local language. For the first time, you can hear the river’s old name.',
  },
] as const;

export const railway = {
  description:
    'REZICS is a shared index of works, people and ideas across languages and fields. Follow connections, check sources and add what you discover.',
  alt: 'A gate woven from letters opens onto a railway in the Milky Way. Distant stars form a swan for an instant and separate into a map. Beyond a telescope and a library, a station glows. Its lights turn into letters beneath a quill, then an open book.',
  cover: 'REZICS. Meet the story you love. A spark hovers over rails beneath a gate woven from type.',
  title: ['Meet the story', 'you love.'],
  intro: 'REZICS is a shared index of knowledge. Discover how works, people and ideas connect across languages and fields.',
  start: 'Follow the light',
  jump: 'All products',
  calm: 'Read without motion',
  calmShort: 'Still view',
  again: 'Start the journey',
  departure: 'Departure',
  choose: 'Choose a starting point',
  route: 'Follow the connection',
  map: ['Places', 'Worlds', 'Events'],
  catalogue: {
    label: 'Index',
    kicker: 'The index',
    heading: ['Start', 'anywhere.'],
    action: 'Explore the index',
  },
  compare: {
    label: 'Connections',
    kicker: 'Across fields',
    heading: ['See what', 'connects.'],
    action: 'See how links work',
  },
  wiki: {
    label: 'Evidence',
    kicker: 'Shared knowledge',
    heading: ['Look', 'closer.'],
    text: 'Where did that connection come from? Compare entries side by side, check the source for each claim and propose a correction in the Wiki.',
    action: 'Compare entries',
    correction: 'Correct a fact',
  },
  library: {
    label: 'Library',
    kicker: 'Your Library',
    summary: 'Save a copy and return to a passage',
    heading: ['Keep', 'your place.'],
    text: 'Save the edition on your shelf, even if it only exists in print. Read available chapters here and pick up where you left off. Your notes stay private.',
    action: 'Explore Library',
  },
  realms: {
    label: 'Community',
    kicker: 'Realms',
    heading: ['Find', 'your people.'],
    text: 'A translation circle and a history club can share the same catalogue. Each community brings its own questions, discussions and reviews.',
    action: 'Explore communities',
  },
  studio: {
    label: 'Create',
    kicker: 'Studio',
    heading: ['Write the', 'next line.'],
    text: 'Start with a private draft. Publish a chapter when it’s ready. An editor can include that chapter in another collection, with your name and the exact version intact.',
    action: 'Explore Studio',
  },
  return: {
    label: 'Return',
    kicker: 'Years later',
    heading: ['Look', 'again.'],
    action: 'Explore all products',
  },
} as const;

// The hills, the manuscript and the open volume are set in the same type.
export const lines = [
  'A line you remember. A name in another language. A question you have carried for years. ',
  'Meet the story you love. One point of light in the distance and the first line of a journey. ',
  'Games    /    Animation    /    Science    /    Film    /    Books    /    People    /    Places    /    Ideas    ',
  'Who made the world on the other side of the screen? Where did the first drawing appear? ',
  'A field guide    ·    A photograph    ·    A pencil mark in the margin    ·    A name in the credits    ',
  'Another city, another language, the same question. Somewhere a stranger has written down an answer. ',
  'Years later, the page opens where you left it. In the margin, in a different hand, something new. ',
] as const;

export const inscription = 'Works  ·  People  ·  REZICS  ·  Places  ·  Ideas  ·  ';
export const fields = ['Games', 'Science', 'People', 'Places', 'Film', 'Books'];
