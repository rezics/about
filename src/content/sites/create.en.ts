import type { MiniSite } from '../schema';
import type { CreateStrings } from './create';

const strings: CreateStrings = {
  contentsLabel: 'On this page',
  hero: {
    headline: 'Write the next chapter.',
    lede: 'Start a private book in Studio. Write one ending or let the reader decide what happens when the last train pulls in.',
    imageAlt: 'A dark binding holds folded pages with colored edges.',
  },
  writing: {
    label: 'First draft',
    headline: 'Begin with the scene you can see.',
    lead: 'A stationmaster hears a whistle long after the last train has gone. You can write that scene before you know the title of chapter one.',
    facts: [
      { title: 'Start a private book', body: 'Choose New book in Studio. Give it a working title and opening text, then check the license.' },
      { title: 'Save the scene', body: 'Choose New chapter and write a few lines. Save draft keeps this version in Chapter drafts.' },
      { title: 'Find it again', body: 'Search your saved drafts for “whistle”. The search includes chapters you haven’t placed in the outline yet.' },
      { title: 'Return to an earlier line', body: 'In Version history, compare the passages. Copy the earlier text into your working draft to revise it.' },
      { title: 'Read before arranging', body: 'Preview the chapter. The saved scene stays private while you decide where it belongs.' },
    ],
  },
  world: {
    label: 'Gamebooks',
    headline: 'Let the reader open the gate.',
    lead: 'A Gamebook can remember a decision and change a later passage. Try a choice in this short example.',
    facts: [
      { title: 'Unlock the gate', body: 'A child steps onto the platform. “You kept your promise,” she says.' },
      { title: 'Ring the bell', body: 'The conductor answers with two short whistles. A window slides open.' },
      { title: 'Keep still', body: 'The train slips away. An envelope with your name on it lies between the rails.' },
      { title: 'Write the choice', body: 'Insert a Reader choice in the scene. Let each option continue here or send it to another chapter.' },
      { title: 'Remember it', body: 'Remember the chosen option. Use a conditional passage later to bring back the child, the whistle or the envelope.' },
      { title: 'Play both ways', body: 'Choose Play draft. Rewind to the gate and try another path before saving the chapter.' },
    ],
  },
  chapters: {
    label: 'Outline',
    headline: 'Give the scene a place.',
    lead: 'You called the draft “Whistle”. For the table of contents, you prefer “The Passenger”. Keep both titles.',
    facts: [
      { title: 'Add the saved version', body: 'Review the text and license. Give the chapter its public-facing title and append it to the private outline.' },
      { title: 'Change the order', body: 'Open Edit outline to place the scene after the stationmaster locks up.' },
      { title: 'Try a revision', body: 'Rewrite the last line and save it. The outline still uses your earlier version.' },
      { title: 'Choose the replacement', body: 'Review the outline change, compare the two passages and confirm the one you want.' },
      { title: 'Test the route', body: 'For an interactive story, follow each choice and make sure every destination is in the outline.' },
    ],
  },
  editions: {
    label: 'Publication',
    specimen: {
      label: 'An example serial before publication',
      items: [
        { title: 'Private outline', value: '13', unit: 'chapters', note: 'A new ending and a correction to chapter four.' },
        { title: 'Reader’s copy', value: '12', unit: 'chapters', note: 'The original fourth chapter is still in place.' },
      ],
      caption: 'Publishing chapter thirteen on its own keeps the correction to chapter four private.',
    },
    headline: 'Release just the new ending.',
    lead: 'Your readers are waiting for chapter thirteen. You’re still reconsidering a change to chapter four. Choose how much of the book to publish.',
    facts: [
      { title: 'Add one chapter', body: 'Choose Review one chapter for publication. Select the new chapter and reread that exact saved text.' },
      { title: 'Check its position', body: 'Confirm where it belongs, including any part titles and attached language versions.' },
      { title: 'Check the result', body: 'Open Read from the published snapshot. Follow the chapter link to see what a reader can open.' },
      { title: 'Correct one chapter', body: 'When chapter four is ready, replace its public revision. Check the current version before confirming.' },
      { title: 'Move or rename', body: 'Replace the table of contents to move a chapter or change its published title.' },
      { title: 'Replace the whole book', body: 'Select every chapter readers should have. Review omissions and changes before publishing.' },
    ],
    note: 'For your first release, publish the book opening first. You can share the introduction while every chapter is still private.',
  },
  copyright: {
    statement: 'A chapter can begin as an essay.',
    sub: 'In one book it opens the story. In another it comes after the ending.',
  },
  rights: {
    label: 'Contributors',
    headline: 'Bring another writer into the book.',
    lead: 'A friend wrote a Post about the railway that inspired your story. You want to include it as an afterword.',
    facts: [
      { title: 'Pick the text', body: 'Choose the exact saved version of the Post. The essay keeps its original author.' },
      { title: 'Agree on the use', body: 'For a private Post, its author grants permission for that version in this book.' },
      { title: 'Place the essay', body: 'Give it a title in the outline and put it after the final chapter.' },
      { title: 'Consider a correction', body: 'If the author revises the Post, decide whether to select the newer version for the book.' },
      { title: 'When access ends', body: 'If the author revokes permission, readers can lose access to the essay even in an earlier release.' },
      { title: 'Keep writing', body: 'Your own chapters remain independent of the permission to use the afterword.' },
    ],
  },
  sell: {
    label: 'Translation',
    headline: 'Keep the choices intact in another language.',
    lead: 'A different word for “gate” should still lead the reader to the same child. Review the path as well as the wording.',
    facts: [
      { title: 'Choose the source', body: 'In a chapter draft for the new language, open Translate and choose the source chapter and language.' },
      { title: 'Fill the gaps', body: 'Complete the lines marked Needs translation. Check any removals before applying changes.' },
      { title: 'Match the choices', body: 'Check that each translated option has the intended rules and destination.' },
      { title: 'Distinguish repeats', body: 'If two chapters share a title, compare their positions in the outline.' },
      { title: 'Attach the draft', body: 'Save the translation. Open Chapter body languages on the original chapter to attach that version.' },
      { title: 'Read both paths', body: 'Play the scene in both languages. Review every attached text before releasing it.' },
    ],
  },
  account: {
    label: 'Final check',
    headline: 'Take one last trip through the book.',
    lead: 'Check the route you’re about to offer. A playable release and a reading-only edition can start from the same manuscript.',
    rows: [
      { label: 'Opening', detail: 'Check the published title, introduction and optional Catalogue links.', kind: 'paid' },
      { label: 'Chapters', detail: 'Include every chapter that a choice can reach.', kind: 'deduct' },
      { label: 'Starting point', detail: 'Choose the exact appearance of the chapter where play begins.', kind: 'deduct' },
      { label: 'First choice', detail: 'Make sure a new player can choose without any points or clues.', kind: 'deduct' },
      { label: 'Languages', detail: 'Check the attached versions and any changed destinations.', kind: 'net' },
      { label: 'Release', detail: 'Read the proposed changes and confirm the reviewed selection.', kind: 'share' },
      { label: 'Reader', detail: 'Open Contents and check the story route. Readers can also browse chapters freely.', kind: 'share' },
    ],
    deduct: 'Review a Gamebook release',
    caption: 'If a publication is interrupted, keep the review open and retry the same operation. Check Publication history before making another change.',
  },
  family: { closing: 'Choose what reaches your readers.' },
};

export default {
  id: 'create',
  base: '/engine/create/',
  name: 'Studio',
  theme: { module: 'create' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Write and publish in Studio',
        description: 'Try a choice in a Gamebook, follow a chapter from draft to release and see how to publish a new ending while an earlier correction stays private.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CreateStrings>;
