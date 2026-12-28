export const railway = {
  description: 'REZICS is a shared index of works, people and ideas across languages and fields. Follow connections, check sources and add what you discover.',
  alt: 'Beyond a gate of letters, words rise from the tracks and scatter into a star chart. Through the eyepiece, a compass on a library book becomes a station clock. Beyond the station, dawn light forms a quill that writes the opening line on the page.',
  cover: 'Meet the story you love. Rails run through a gate woven from letters.',
  title: [ 'Meet the story', 'you love.' ],
  intro: 'An open index of works and the people behind them',
  start: 'Enter the story',
  jump: 'All products',
  calm: 'Read without motion',
  calmShort: 'Still view',
  again: 'Start the journey',
  acts: [ 'Start', 'Explore', 'Library', 'Community', 'Create' ],
  catalogue: { passages: [ 'Turn the last page', 'The story goes on' ], action: 'Keep exploring' },
  compare: { heading: [ 'Where to', 'next?' ] },
  wiki: { heading: [ 'From one favorite', 'to the next.' ], action: 'Explore the index' },
  library: {
    label: 'Library',
    summary: 'Save a copy and return to a passage',
    heading: [ 'Books for later', 'Your place in each' ],
    action: 'Shelves and reading progress'
  },
  realms: { heading: [ 'You love it', 'too.' ], action: 'Meet fellow readers' },
  studio: { heading: [ 'This page', 'is yours to write.' ], action: 'Explore the writing tools' },
  return: { heading: 'To be continued', action: 'Explore all products' }
} as const;

export const lines = [
  'Every page opens onto another story.    ',
  'Meet the story you love.    To be continued    ',
  'Games    /    Animation    /    Science    /    Film    /    Books    /    People    /    Places    /    Ideas    ',
  'Across languages and worlds, readers and creators meet in the works they love.    ',
  'Books for later    Your place in each    Where does your next story begin?    ',
  'Turn the last page    The story goes on    You love it too.    ',
  'This page is yours to write.    An open index of works and the people behind them    '
] as const;

export const inscription = 'Works  ·  People  ·  REZICS  ·  Places  ·  Ideas  ·  ' as const;

export const fields = [ 'Games', 'Science', 'People', 'Places', 'Film', 'Books' ] as const;
