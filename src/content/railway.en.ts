// Original copy for the English homepage study. Small type in the landscape
// comes from the same story as the readable headings and railway signs.
export const railway = {
  description:
    'Follow Night on the Galactic Railroad through two translations, a map, an animated film and a reading group in the REZICS library and community.',
  alt: 'A gate woven from type rises over a railway. A steam train crosses a sea of letters into the stars. Its route becomes a map, a film strip, a network of readers and a quill.',
  cover: 'REZICS. Meet the story you love. A steam train crosses waves of letters beneath a gate woven from type.',
  title: ['Meet the story', 'you love.'],
  intro: 'An open index of books, anime and games.',
  start: 'Follow the train',
  jump: 'All products',
  calm: 'Read without motion',
  calmShort: 'Read',
  again: 'Start the journey',
  labels: ['Departure', 'Library', 'Reader', 'Atlas', 'Adaptations', 'Realms', 'Studio'],
  books: {
    heading: ['One story,', 'many names.'],
    text: 'Two English titles, one story by Kenji Miyazawa. Search the REZICS Library for either one to find both editions.',
    titles: [
      ['Milky Way Railroad', '2008  ·  128 pages', 'https://www.stonebridge.com/catalog/milky-way-railroad'],
      [
        'Night on the Galactic Railroad',
        '2026  ·  186 pages',
        'https://www.nyrb.com/products/night-on-the-galactic-railroad',
      ],
    ],
    action: 'Explore the Library',
  },
  reader: {
    heading: ['All', 'aboard.'],
    text: 'Two friends board a train bound for the Milky Way. In Reader, mark the lines you love and pick up where you left off.',
    action: 'Inside Reader',
  },
  atlas: {
    heading: ['Every story', 'has a world.'],
    text: 'Follow the railway along the river of stars. In Atlas, you can trace a route from a whole world down to a single station platform.',
    stops: ['Northern Cross', 'Swan Station', 'Pliocene Coast', 'Albireo Observatory'],
    action: 'Explore Atlas',
  },
  adaptations: {
    heading: ['Beyond', 'the page.'],
    text: 'In 1985, the train reached the cinema. Follow a story to its animated film, then follow the music to the composer behind it.',
    action: 'Explore animation',
    credits: [
      ['Director', 'Gisaburō Sugii'],
      ['Music', 'Haruomi Hosono'],
    ],
  },
  realms: {
    heading: ['Find', 'your people.'],
    text: 'Compare notes in a reading group. Choose a stop together to start your next story.',
    prompt: 'Where would you get off the train?',
    continue: 'Continue to Studio',
    action: 'Visit Realms',
  },
  studio: {
    heading: ['What will', 'you create?'],
    swan: 'You step off at Swan Station. Who’s waiting for you?',
    coast: 'A footprint on the Pliocene Coast fills with starlight. What left it?',
    text: 'Write a scene with a friend in Studio, then choose which draft to share.',
    action: 'Explore Studio',
  },
} as const;

export const lines = [
  'A whistle across the valley, a thousand little pieces of type. Follow the glimmer of a train where the hills turn white. ',
  'Meet the story you love. In the printing room each letter is a little star. A blank space is the distance between two worlds. ',
  'Night on the Galactic Railroad    /    Kenji Miyazawa    /    Milky Way Railroad    /    One story, many names.    ',
  'A window on the midnight train. The river of stars runs south past the platform, the grass is bending with the wind. ',
  'Northern Cross    ·    Swan Station    ·    Pliocene Coast    ·    Albireo Observatory    ·    A journey through the Milky Way.    ',
  'All the lights along the line, each one a reader in another city. Where would you get off the train? ',
  'Across the sky the railway curves through a meadow of lights. On a quiet morning the letters begin to fall again. ',
] as const;
