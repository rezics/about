import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: 'Trace the two cues',
  title: 'Two scenes, one melody.',
  episode: 'The Tide Ledger · Episode 8',
  intro: 'Compare the credits for “Low Tide” at the beginning and end of the crossing.',
  scenes: [
    {
      time: '02:14', title: 'The boat leaves',
      sound: 'A piano plays over the harbour bells.',
      credit: 'Composition only',
      evidence: 'The cue sheet names the tune. The performer is still unknown.',
    },
    {
      time: '18:32', title: 'The boat arrives',
      sound: 'The same melody plays on the far shore.',
      credit: 'Recording identified',
      evidence: 'The end credits name the Quay Trio. The album booklet puts their take on track four.',
    },
  ],
  conclusion: 'One recording is confirmed. A listener with a source for the first performance could help settle the other.',
  link: 'Check the credits',
};

export const readingRoutes = {
  series: 'The Tide Ledger · Volume 3',
  title: 'Pick a chapter after episode eight.',
  intro: 'The finale reaches chapter 12, then goes back to chapter 10 for the last scene. Which part would you like to read first?',
  choices: [
    { chapter: 11, label: 'Read the missing story', note: 'Start at chapter 11 for the painter’s trip inland. You can skip the familiar landing in chapter 12 and rejoin the story at 13.' },
    { chapter: 13, label: 'Go beyond the finale', note: 'Start at chapter 13. The boat has arrived and the lighthouse is the first place the season never visits.' },
  ],
  start: 'Start here',
  link: 'Compare the scenes',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: 'Look up a translated title and check the original author before saving the work.',
  editions: 'Compare the contents of the serial and the paperback. A chapter can move or appear twice.',
  credits: 'See who translated this edition and find other books they worked on.',
  relations: 'Follow an adaptation back to the volume it draws from.',
  progress: 'Save your place in the copy you read. A friend opening the same edition sees their own progress.',
  ratings: 'Check whether a review discusses the story or the wording of one translation.',
  wiki: 'Cite the page in your own copy when you propose a correction.',
  lists: 'Organize a reading club by adding the book twice, with a different stopping point each week.',
};
