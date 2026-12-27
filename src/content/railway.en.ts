// Original copy for the English homepage study. Small type in the landscape
// comes from the same story as the readable headings and railway signs.
export const railway = {
  description:
    'Follow Night on the Galactic Railroad through two translations, a map, an animated film and a reading group in the REZICS library and community.',
  alt: 'A gate woven from type rises over a railway. A point of light follows silver tracks through a sea of letters into the stars. The same line becomes a map, a film strip, a network of readers and a quill.',
  cover: 'REZICS. Meet the story you love. Golden light on two rails leads through a gate woven from type.',
  title: ['Meet the story', 'you love.'],
  intro: 'An open index of books, anime and games.',
  start: 'Follow the light',
  jump: 'All products',
  calm: 'Read without motion',
  calmShort: 'Still view',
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
    heading: ['Into the', 'Milky Way.'],
    text: 'Two friends ride a railway through the stars. Save a line in Reader to find your way back to the page.',
    // A fresh translation from Miyazawa’s Japanese, independent of both book editions above.
    passage: '“Let’s go on together, on and on.”',
    chapter: 'Chapter IX',
    source: 'https://www.aozora.gr.jp/cards/000081/files/456_15050.html#midashi90',
    action: 'Inside Reader',
  },
  atlas: {
    heading: ['Every story', 'has a world.'],
    text: 'Look back at the railway you just travelled. In Atlas, trace the route from the Northern Cross to Albireo Observatory.',
    stops: ['Northern Cross', 'Swan Station', 'Pliocene Coast', 'Albireo Observatory'],
    action: 'Explore Atlas',
  },
  adaptations: {
    heading: ['Beyond', 'the page.'],
    text: 'In 1985, the story became an animated film. Follow the adaptation to its director, or the score to the composer who wrote it.',
    action: 'Explore animation',
    credits: [
      ['Director', 'Gisaburō Sugii'],
      ['Music', 'Haruomi Hosono'],
    ],
  },
  realms: {
    heading: ['Find', 'your people.'],
    text: 'Compare notes in a reading group. Choose a stop together to start your next story.',
    prompt: 'Which stop would you choose?',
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
  'A whistle across the valley, a thousand little pieces of type. Follow a point of light where the hills turn white. ',
  'Meet the story you love. In the printing room each letter is a little star. A blank space is the distance between two worlds. ',
  'Night on the Galactic Railroad    /    Kenji Miyazawa    /    Milky Way Railroad    /    One story, many names.    ',
  'A window on the midnight train. The river of stars runs south past the platform, the grass is bending with the wind. ',
  'Northern Cross    ·    Swan Station    ·    Pliocene Coast    ·    Albireo Observatory    ·    A journey through the Milky Way.    ',
  'All the lights along the line, each one a reader in another city. Which stop would you choose? ',
  'Across the sky the railway curves through a meadow of lights. On a quiet morning the letters begin to fall again. ',
] as const;
