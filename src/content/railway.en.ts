// One choice of starting point carries through the eight views of the index.
// The descriptions stay meaningful when a visitor links directly to a stop.
export const railway = {
  description:
    'REZICS connects works, people and knowledge across languages, cultures and fields. Explore the index, build a personal library and share what you discover.',
  alt: 'A gate of letters opens onto a railway in the stars. A spark crosses a swan, a telescope and a library. It enters a station at night, writes with a quill and returns at dawn to a hundred new routes.',
  cover: 'REZICS. Meet the story you love. A spark hovers over rails beneath a gate woven from type.',
  title: ['Meet the story', 'you love.'],
  intro: 'REZICS is a shared index of works, people and ideas across languages and cultures.',
  start: 'Follow the light',
  jump: 'All products',
  calm: 'Read without motion',
  calmShort: 'Still view',
  again: 'Start the journey',
  departure: 'Departure',
  choose: 'Choose a starting point for the journey',
  options: ['A melody', 'A place'],
  route: 'Follow the clue',
  map: [
    ['Game', 'Soundtrack', 'Composer'],
    ['Film', 'Station', 'Architect'],
  ],
  catalogue: {
    label: 'Catalogue',
    kicker: 'The index',
    heading: ['Start', 'anywhere.'],
    text: [
      'A melody in a game sounds familiar. Where have you heard it before? Start with the game and follow its credits.',
      'A station in a film looks familiar. Where was it shot? Start with the film and follow its locations.',
    ],
    action: 'Explore Catalogue',
  },
  atlas: {
    label: 'Worlds',
    kicker: 'Worlds',
    heading: ['Everything', 'is connected.'],
    text: [
      'Where was the melody first performed? Follow the composer’s story on a map, from a concert hall to a game studio.',
      'Walk from the city map into the station. Move back in time to see the architect’s original plan and find the missing platform.',
    ],
    action: 'Explore Worlds',
  },
  wiki: {
    label: 'Wiki',
    kicker: 'Wiki',
    heading: ['Look', 'closer.'],
    text: [
      'Who wrote the melody and who played it? Check the credits against the recording. Keep each claim linked to its source.',
      'Was the scene filmed on the platform or on a set? Compare a production note with a photograph. Cite the evidence for each claim.',
    ],
    action: 'Explore Wiki',
  },
  library: {
    label: 'Library',
    kicker: 'Your Library',
    heading: ['Keep what', 'matters.'],
    text: [
      'Save the recording beside the game. Keep track of the editions you own, where you left off and the notes you made along the way.',
      'Save the film beside a guide to the city. Keep track of your own edition, the page you reached and the notes in the margins.',
    ],
    action: 'Explore Library',
  },
  realms: {
    label: 'Realms',
    kicker: 'Realms & Zones',
    heading: ['Find', 'your people.'],
    text: [
      'In a folk music Realm, someone recognises an older recording. Together, build a Zone where listeners can compare versions.',
      'In a local film Realm, someone remembers the missing platform. Together, build a Zone about the city on screen.',
    ],
    action: 'Explore Realms',
  },
  studio: {
    label: 'Studio',
    kicker: 'Studio',
    heading: ['Add something', 'of your own.'],
    text: [
      'Write about the two recordings. Keep your drafts private, compare revisions and choose which version to publish.',
      'Write a walking tour of the locations. Keep your drafts private, compare revisions and choose which version to publish.',
    ],
    action: 'Explore Studio',
  },
  return: {
    label: 'Return',
    kicker: 'REZICS',
    heading: ['A world that', 'grows with you.'],
    text: [
      'Years later, someone opens a song they saved. Your essay leads them to a game they’ve never played.',
      'Years later, someone revisits a favourite film. Your walking tour leads them to a scene shot on their own street.',
    ],
    action: 'Explore all products',
  },
} as const;

// The smallest ink on the hills and the quill is set from the same vocabulary.
export const lines = [
  'A place you recognise. A melody you heard long ago. All the little things that make you stop and look again. ',
  'Meet the story you love. One point of light in the distance and the first line of a journey. ',
  'Games    /    Animation    /    Music    /    Film    /    Books    /    People    /    Places    /    Ideas    ',
  'How far can a song travel? Who made the world on the other side of the screen? What will you find there? ',
  'A recording    ·    A photograph    ·    A pencil mark in the margin    ·    A name in the credits    ',
  'Another city, another language, the same question. Somewhere a stranger has written down an answer. ',
  'The light comes back to the station. Where there was one way through the morning there are now a hundred. ',
] as const;

export const fields = ['Games', 'Music', 'People', 'Places', 'Film', 'Books'];
export const openings = ['I knew that melody before I knew its name.', 'I knew that street before I knew its name.'];
