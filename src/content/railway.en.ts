// Both paths show what can change in a collection someone already has.
export const railway = {
  description:
    'REZICS connects works, people and knowledge across languages and cultures. Follow a melody or a place from a first impression to a discovery someone else can make.',
  alt: 'A gate woven from letters opens onto a railway in the Milky Way. Stars suggest wings, then settle into a map. Beyond a telescope and a library, a station glows among the stars. Its lights turn into letters on the pages of an open book.',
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
    ['Village', 'Music hall', 'Studio'],
    ['Old town', 'Station', 'Platform 3'],
  ],
  catalogue: {
    label: 'Catalogue',
    kicker: 'The index',
    heading: ['Start', 'anywhere.'],
    text: [
      'A violin plays on the title screen of a game. You know the tune. Open the game in the Catalogue and find the track in its credits.',
      'A station in a film looks just like the one you knew as a child. Open the film in the Catalogue and find the locations in its credits.',
    ],
    action: 'Explore Catalogue',
  },
  compare: {
    label: 'Compare',
    kicker: 'Compare entries',
    heading: ['I know', 'this song.'],
    placeHeading: ['I know', 'this place.'],
    text: [
      'In your memory, someone is singing. Compare the two recordings. The titles differ. So do the performers. The melody is the same.',
      'You remember three platforms. The film shows two. Compare the filming date with the date on an old photograph. What changed in between?',
    ],
    action: 'Compare two entries',
  },
  atlas: {
    label: 'Worlds',
    kicker: 'Worlds',
    heading: ['Where was', 'that?'],
    text: [
      'The singer grew up in a village across the river. Follow her first tour on a map. One of the halls stood where the game studio stands today.',
      'Open a city map at the time of filming. Step into the station plan, then go back ten years. There’s the third platform, just where you remember it.',
    ],
    action: 'Explore Worlds',
  },
  wiki: {
    label: 'Wiki',
    kicker: 'Wiki',
    heading: ['Look', 'closer.'],
    text: [
      'The album credits the singer as a performer. Who wrote the tune? In the Wiki, follow each credit to its source. The composer’s name is still missing.',
      'The plan places a platform here. Did the crew film on it? A production note in the Wiki names the station, but says nothing about the scene.',
    ],
    action: 'Explore Wiki',
  },
  library: {
    label: 'Library',
    kicker: 'Your Library',
    heading: ['Keep the', 'question.'],
    text: [
      'Save the song beside the game. Leave yourself a private note about the missing name. The recording can have a place in your Library even if you own it on vinyl.',
      'Save the film beside the city guide you own. Mark the page with the old photograph and leave yourself a private note about the missing platform.',
    ],
    action: 'Explore Library',
  },
  realms: {
    label: 'Realms',
    kicker: 'Realms',
    heading: ['Someone', 'remembers.'],
    text: [
      'In a folk music Realm, a listener knows the tune by a third name. Their grandmother sang it in another language. They still have her record.',
      'In a local film Realm, a projectionist remembers the shoot. Their family kept a reel of footage from behind the scenes.',
    ],
    action: 'Explore Realms',
  },
  sources: {
    label: 'Sources',
    kicker: 'Sources',
    heading: ['There’s', 'the name.'],
    placeHeading: ['There’s', 'the sign.'],
    text: [
      'The label credits N. Vale with the music. Cite the label when you propose the missing credit. An editor can check exactly what it says.',
      'A few frames show the crew beside the sign for Platform 3. Cite the reel and the time of the shot when you propose the correction.',
    ],
    action: 'Check a source',
  },
  studio: {
    label: 'Studio',
    kicker: 'Studio',
    heading: ['Tell it', 'your way.'],
    text: [
      'Write about the journey from a village song to a game soundtrack. Keep your drafts private. Publish the essay with links to both recordings.',
      'Write a walking tour of the film locations. Keep your drafts private. Publish the route with the old photograph and a link to the scene.',
    ],
    action: 'Explore Studio',
  },
  return: {
    label: 'Years later',
    kicker: 'Years later',
    heading: ['The same', 'song.'],
    placeHeading: ['The same', 'street.'],
    text: [
      'Someone opens a song they saved years ago. This time, your essay is there. A listener finds a game, just as a player once found a song.',
      'Someone opens a city guide they saved years ago. Your walking tour leads them to a film they’ve never seen, shot on their own street.',
    ],
    action: 'Explore all products',
  },
} as const;

// The hills, the manuscript and the open volume are set in the same type.
export const lines = [
  'A place you recognise. A melody you heard long ago. All the little things that make you stop and look again. ',
  'Meet the story you love. One point of light in the distance and the first line of a journey. ',
  'Games    /    Animation    /    Music    /    Film    /    Books    /    People    /    Places    /    Ideas    ',
  'How far can a song travel? Who made the world on the other side of the screen? What will you find there? ',
  'A recording    ·    A photograph    ·    A pencil mark in the margin    ·    A name in the credits    ',
  'Another city, another language, the same question. Somewhere a stranger has written down an answer. ',
  'Years later, the page opens where you left it. In the margin, in a different hand, something new. ',
] as const;

// Inscriptions in the two fictional archive objects.
export const pressing = ['ACROSS THE RIVER', 'Music by N. Vale'] as const;
export const footage = ['PLATFORM 3', 'LOCATION FILM'] as const;
export const fields = ['Games', 'Music', 'People', 'Places', 'Film', 'Books'];
export const lastLines = ['A listener finds a game.', 'A neighbour finds a film.'] as const;
export const openings = ['I knew that melody before I knew its name.', 'I knew that street before I knew its name.'];
