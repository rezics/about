import type { MiniSite } from '../schema';
import type { BooksStrings } from './books';

const strings: BooksStrings = {
  common: {
    contents: 'On this page',
    nextPage: 'Next page',
    nextSite: 'Across the index',
    closing: {
      title: 'Follow a book from draft to reader.',
      body: 'Start with a title or ISBN. Check the contents against the edition in your hands.',
    },
  },

  landing: {
    hero: {
      headline: 'Find the chapter that moved.',
      lede: 'You know the scene from a serial. A friend has the paperback. Compare the two editions to find the same passage.',
      alt: 'A row of deep green sheets unfolds with a pale green strip between them, like a bookmark.',
    },
    editions: {
      label: 'Two editions',
      headline: 'The letter comes later in print.',
      lead: 'In the serial, a letter arrives before the crossing. The paperback puts it on the far shore. Both readers remember the right chapter.',
      caption: 'An example from the fictional novel The Tide Ledger.',
      link: 'Compare the editions',
      alt: 'Green sheets of different sizes are stacked and aligned at the lower left, with one pale blue sheet.',
    },
    progress: {
      label: 'Reading together',
      headline: 'Give your friend a place to start.',
      lead: 'The chapter title gets you close. The edition and page take you to the line.',
      steps: [
        { title: 'Choose the book', body: 'Search Books by title or ISBN. Check the author if the title belongs to several works.' },
        { title: 'Compare the contents', body: 'Open Editions, choose the serial and paperback, then compare Chapters in contents order.' },
        { title: 'Find the letter', body: 'Follow its entry in each edition. If the text is available, open it in Reader.' },
        { title: 'Cite the paperback', body: 'Use the title, edition and page from your copy. That reference works even when the chapter has no text online.' },
        { title: 'Keep your place', body: 'Save the edition in My Library. Continue takes you back to the reading session in that language.' },
      ],
    },
    reading: {
      text: 'A chapter has a place in the index',
      sub: 'even before anyone can read it online.',
    },
    writing: {
      label: 'Studio',
      headline: 'Write the next crossing.',
      body: [
        'Start a private manuscript. Save a chapter, give it a title in the outline and preview what a reader will see.',
        'Want to let the reader choose whether to open the letter? Try both paths in a Gamebook before publishing.',
      ],
      link: 'Write a serial in Studio',
      alt: 'A long sheet of deep green paper is folded into pages, with the second half open and a small pale green sheet at the fold.',
    },
    pages: {
      label: 'Books',
      headline: 'From a title to a published chapter.',
      rows: [
        { slug: 'work', line: 'Find the book behind a translated title' },
        { slug: 'wiki', line: 'Cite a page from your own copy' },
        { slug: 'editions', line: 'Check where a chapter moved' },
        { slug: 'library', line: 'Return to a saved passage' },
        { slug: 'serial', line: 'Try a choice in a draft' },
        { slug: 'publish', line: 'Release one chapter at a time' },
      ],
    },
    parts: {
      label: 'Inside Books',
      headline: 'What the catalogue connects.',
      lead: 'Follow a credit, compare a source or keep a reading record of your own.',
    },
    connections: {
      label: 'Adaptations',
      headline: 'Follow the story off the page.',
      lead: 'The first release focuses on books. These examples explore where the same clues could lead next.',
      tiles: [
        { kind: 'anime', line: 'Identify a song in the adaptation' },
        { kind: 'manga', line: 'Find a chapter the season skipped' },
        { kind: 'visual-novels', line: 'Check the translation for one route' },
        { kind: 'games', line: 'Trace an extra chapter to a game edition' },
      ],
    },
  },

  work: {
    hero: {
      headline: 'Start with the title you remember.',
      lede: 'A work brings its editions together. Start there to explore a story, then choose the publication that matches your copy.',
    },
    example: {
      title: 'The Tide Ledger',
      original: 'A novel in letters',
      author: 'Mira Vale',
      caption: 'A fictional example. A friend has the paperback and you remember the online serial.',
    },
    sections: {
      label: 'The catalogue',
      headline: 'Find a passage from a clue.',
      lead: 'You remember a sealed envelope. Your friend knows the translator’s name.',
      rows: [
        {
          title: 'Title',
          body: 'Check the author as well as the title.',
          example: 'Two books share the name. Only one credits Mira Vale.',
        },
        {
          title: 'Series',
          body: 'Look for the surrounding works and their order.',
          example: 'The harbour story opens the series.',
        },
        {
          title: 'Edition',
          body: 'Compare language, publisher and format.',
          example: 'The paperback has a translator’s credit on the title page.',
        },
        {
          title: 'Contents',
          body: 'Read the headings in each edition.',
          example: '“The Letter” comes after “Crossing” in the paperback.',
        },
        {
          title: 'Chapter',
          body: 'Open the entry and look for a reading link.',
          example: 'The serial has text. The print chapter has a page reference.',
        },
        {
          title: 'Credit',
          body: 'Follow the spelling used in that edition.',
          example: 'The translator signs the afterword with a pen name.',
        },
        {
          title: 'Source',
          body: 'Check which evidence supports the credit.',
          example: 'A publisher’s note identifies the pen name.',
        },
        {
          title: 'Collection',
          body: 'Share a suggested reading order with your group.',
          example: 'Read “The Letter” first to follow the original serial.',
        },
      ],
    },
    action: {
      label: 'Three ways in',
      headline: 'Start with what you have.',
      lead: 'A catalogue entry and a readable copy answer different questions.',
      rows: [
        { title: 'An ISBN', body: 'Look for the matching edition and check its language.' },
        { title: 'A title', body: 'Choose the work and open Editions to compare publications.' },
        { title: 'An open book', body: 'Use Continue to return to your reading session.' },
      ],
      caption: 'With a paper copy alone, you can still check a credit or cite a passage.',
    },
    ratings: {
      label: 'Reviews',
      headline: 'Name the edition you read.',
      lead: 'A review of the translation helps a reader choose between paperbacks.',
      rows: [
        { title: 'Subject', body: 'Choose the edition when a particular translation matters.' },
        { title: 'Audience', body: 'Check whether a score represents one Realm or a wider group.' },
        { title: 'Scope', body: 'A difficult opening volume may still begin a favourite series.' },
      ],
    },
    edit: {
      label: 'Corrections',
      headline: 'Give the correction to the right reader.',
      rows: [
        { title: 'Your shelf', body: 'Change the status or copy in My Library.' },
        { title: 'Shared details', body: 'Check Sources and propose a correction to the catalogue entry.' },
      ],
    },
    languages: {
      text: 'A familiar title',
      sub: 'can lead to another language.',
      note: 'The title you searched for may be a translation of the name alone. Check the language of the edition before you start.',
    },
    finaleLead: 'Follow a discrepancy in your copy to the Wiki.',
  },

  wiki: {
    hero: {
      headline: 'Your copy is a source.',
      lede: 'The catalogue lists a different publication year. Check the printing in your hands before proposing a change.',
      alt: 'Several slits of different lengths are cut into a deep green sheet, with the cut pieces arranged on pale blue card beside it.',
    },
    flow: {
      label: 'A correction',
      headline: 'Trace the year to the imprint.',
      steps: [
        { title: 'Match the edition', body: 'Check the publisher, language and ISBN against your copy.' },
        {
          title: 'Inspect the source',
          body: 'Open Details and choose Why this value to see the evidence behind the date.',
        },
        {
          title: 'Propose the change',
          body: 'Cite the imprint. If it gives only a year, leave the month and day open.',
        },
        {
          title: 'Follow the result',
          body: 'Review the comparison before submitting. Open History to follow the proposal.',
        },
      ],
    },
    position: {
      label: 'Chapter references',
      headline: 'See what a source reveals.',
      lead: 'Try a chapter in this fictional reading guide. The notes below stop at the chapter you choose.',
      control: 'Read through',
      positions: [
        { label: 'Chapter 1', chapter: 1 },
        { label: 'Chapter 3', chapter: 3 },
        { label: 'Chapter 9', chapter: 9 },
        { label: 'Chapter 16', chapter: 16 },
        { label: 'Chapter 22', chapter: 22 },
        { label: 'All', chapter: 30 },
      ],
      groups: { people: 'People', events: 'Events' },
      source: 'Chapter {n}',
      aliases: 'Also called ',
      entries: [
        { group: 'people', name: 'Mira', aliases: 'M.', chapter: 1, note: 'The narrator grew up in a port city.' },
        { group: 'people', name: 'Ada', chapter: 1, note: 'Mira’s sister works at the bookshop.' },
        { group: 'people', name: 'The new neighbour', chapter: 3, note: 'A stranger moves into the house opposite.' },
        { group: 'people', name: 'The painter', chapter: 16, note: 'A guest at the harbour inn remembers the sisters.' },
        { group: 'events', name: 'The bookshop reopens', chapter: 1, note: 'Ada hangs a new sign.' },
        { group: 'events', name: 'The harbour banquet', chapter: 9, note: 'Mira speaks to her neighbour for the first time.' },
        { group: 'events', name: 'The letter arrives', chapter: 16, note: 'A letter reveals why the painter returned.' },
        { group: 'events', name: 'A ship leaves', chapter: 22, note: 'Ada sends word of its departure.' },
      ],
      later: 'From chapter {n}',
      status: 'Showing notes through chapter {n}.',
      statusAll: 'All notes are visible.',
      rail: 'Example guide to a novel in 30 chapters.',
      rules: [
        'Compare chapter 9 with chapter 16 to see when the letter appears.',
        'A source for the banquet cannot tell you why the painter returned.',
        'Cite the chapter that supports each claim, even if a character appeared earlier.',
        'Changing this example leaves your reading history alone.',
      ],
    },
    text: {
      text: 'A page number helps',
      sub: 'when the next reader knows the edition.',
      facts: [
        { title: 'Work', body: 'Give the title and author.' },
        { title: 'Edition', body: 'Name the language, format and publisher.' },
        { title: 'Chapter', body: 'Include its title and its position if it occurs twice.' },
        { title: 'Passage', body: 'Note the page or choose the exact published text you used.' },
      ],
    },
    zone: {
      label: 'Following a reference',
      headline: 'A chapter can answer several questions.',
      lead: 'For a reading group, one citation can lead to a character, a place or an event.',
      tiles: [
        { name: 'The Tide Ledger', line: 'The novel' },
        { name: 'Ada' },
        { name: 'The harbour' },
        { name: 'The banquet' },
        { name: 'The letter' },
        { name: 'The sisters' },
      ],
      caption: 'Possible entries in a guide to the fictional book.',
    },
    review: {
      label: 'Evidence',
      headline: 'Check what the page actually proves.',
      lead: 'An imprint can settle a date and leave a question about the translator open.',
      states: [
        { title: 'Same printing', body: 'Use the page that identifies the edition.' },
        { title: 'Another printing', body: 'Check whether both dates might be right.' },
        { title: 'Two names', body: 'Look for a credit linking a pen name to the same person.' },
        { title: 'Missing source', body: 'Leave a gap until another reader can check it.' },
      ],
      rules: [
        'Check the existing evidence before submitting a replacement.',
        'Explain the difference between the two printings.',
        'Keep the original spelling of a name in the citation.',
        'A community can choose another well-supported value for its own readers.',
        'An accepted proposal may still await selection for display.',
      ],
    },
    finaleLead: 'Compare both editions in contents order.',
  },

  editions: {
    hero: {
      headline: 'Open both tables of contents.',
      lede: 'The same chapter can appear earlier, later or twice. Compare its positions before deciding what the editor changed.',
      alt: 'Green sheets of different sizes are stacked and aligned at the lower left, with one pale blue sheet.',
    },
    releases: {
      label: 'Find the editions',
      headline: 'Begin with the copy you know.',
      lead: 'From a work, open Editions. Choose two or three publications, select Compare and open Chapters.',
      kinds: [
        { title: 'Paperback', body: 'Check the ISBN, publisher and language on the imprint.' },
        { title: 'Online serial', body: 'Check the series and author. Look for a reading link on the published chapter.' },
        { title: 'Translation', body: 'Match the translator’s credit and the language of the text.' },
        { title: 'Collected edition', body: 'Look for the included works and any chapters added in print.' },
      ],
    },
    translations: {
      label: 'Credits',
      headline: 'Follow the translator’s name.',
      rows: [
        { title: 'Title page', body: 'Copy the credited spelling, including a pen name.' },
        { title: 'Language', body: 'Check the language of the text inside the book.' },
        { title: 'Source', body: 'Look for evidence of which publication the translator used.' },
        { title: 'Other work', body: 'Follow the credit to the translator’s other books.' },
      ],
      stateLabel: 'A path through the catalogue',
      states: ['Book', 'Edition', 'Credit', 'Person'],
      notes: [
        'A translated title can appear before a translated edition exists.',
        'A publisher can issue a new translation under an old title.',
        'A reprint may keep the earlier translation and add a new foreword.',
        'Check the imprint in your copy before correcting a credit.',
      ],
    },
    sameWork: {
      label: 'Comparison',
      headline: 'Read both lists before calling a chapter missing.',
      lead: 'Choose Contents order. Load more on the shorter side if a chapter has no match in the entries shown.',
      rows: [
        { title: 'Same title', body: 'Check the entry behind it. Two chapters may share a name.' },
        { title: 'New title', body: 'A translator may choose another name for a familiar chapter.' },
        { title: 'New position', body: 'Find the same chapter earlier or later in the book.' },
        { title: 'Repeated chapter', body: 'Keep both positions. A letter might open the book and appear again in the final scene.' },
        { title: 'Extra chapter', body: 'A print edition may include a coda absent from the serial.' },
        { title: 'No match shown', body: 'Check the rest of the contents and a copy of the book before drawing a conclusion.' },
      ],
      caption: 'If the catalogue lacks a chapter, cite the table of contents when proposing the missing entry.',
    },
    orders: {
      label: 'Example',
      headline: 'The letter crosses the water.',
      lead: 'Follow “The Letter” through two editions of a fictional novel.',
      rows: ['Online serial', 'Paperback'],
      tiles: ['The Port', 'The Letter', 'Crossing', 'Landfall'],
      reading: [0, 2, 1, 3],
      notes: [
        { title: 'In the serial', body: 'The reader knows what the letter says before the boat leaves.' },
        { title: 'In print', body: 'The reader learns the secret after the crossing.' },
        { title: 'In discussion', body: 'One group may want to follow the original order. Explain your choice in a Collection.' },
        { title: 'In a citation', body: 'Give the edition, chapter and page so a friend can find the passage.' },
      ],
    },
    isbn: {
      text: 'Start with an ISBN.',
      sub: 'Check the book it finds.',
      note: 'An ISBN can take you to an edition. Check the publisher, language and contents against your copy before adding it to My Library.',
    },
    finaleLead: 'Keep the paperback and your reading session separate.',
  },

  library: {
    hero: {
      headline: 'Come back to your edition.',
      lede: 'My Library keeps your relationship with a book. Continue takes you back to the edition and language you were reading.',
      alt: 'Three dark green strips of different lengths lie parallel, with a small pale green sheet beside the shortest.',
    },
    reads: {
      label: 'Reading sessions',
      headline: 'Read the same story again.',
      lead: 'A reread starts a separate session. Finishing it leaves the earlier one intact.',
      rows: [
        { title: 'First reading', body: 'A borrowed paperback, paused at the crossing.', share: 0.62 },
        { title: 'Second reading', body: 'Finished the digital translation.', share: 1 },
        { title: 'Third reading', body: 'Back at the harbour in the original language.', share: 0.24 },
      ],
      caption: 'Three possible readings of the same novel. Each strip shows how far this reader got.',
    },
    move: {
      label: 'Save an edition',
      headline: 'Keep the book a friend sent you.',
      steps: [
        { title: 'Check the link', body: 'Compare language, format and translator with your friend’s copy.' },
        { title: 'Add to library', body: 'Sign in if needed. Check the account beside My Library.' },
        { title: 'Choose a status', body: 'Select Want to read, review visibility and confirm.' },
        { title: 'Check the shelf', body: 'Open My Library and look for the edition. Use Shelf record for details.' },
      ],
      retention: 'Saving the edition gives you a place to find it. A reading session begins separately.',
    },
    continue: {
      text: 'Revisit a line.',
      sub: 'Keep your place.',
      note: 'Open Account bookmarks in Continue to check a passage without changing your current position.',
    },
    shelf: {
      label: 'On the shelf',
      headline: 'A book can stay on your shelf after you give away a copy.',
      rows: [
        { title: 'Copies', body: 'Record a paperback and an ebook separately.' },
        { title: 'Loans', body: 'A lent paperback can sit beside the digital copy you still use.' },
        { title: 'Labels', body: 'Keep a private wish on a label before you own a copy.' },
        { title: 'Following', body: 'Follow an author to see new posts in Feeds.' },
        { title: 'Collections', body: 'Put the editions your group should read in order and explain why.' },
      ],
    },
    privacy: {
      label: 'Sharing',
      headline: 'Choose what to share.',
      rows: [
        { title: 'Copies', body: 'Your holdings stay private when you share a reading status.' },
        { title: 'Progress', body: 'Your precise position and session history stay private.' },
        { title: 'Review', body: 'A published review has its own audience.' },
        { title: 'Old copies', body: 'Removing a copy preserves your notes, labels and progress.' },
      ],
    },
    finaleLead: 'Start the next chapter as its author.',
  },

  serial: {
    hero: {
      headline: 'Write the next chapter in Studio.',
      lede: 'Start with a private manuscript. A catalogue entry can come later.',
      alt: 'A long sheet of deep green paper is folded into pages, with the second half open and a small pale green sheet at the fold.',
    },
    safe: {
      label: 'A private outline',
      headline: 'Choose what belongs in the book.',
      rows: [
        { title: 'New book', body: 'Enter a title and opening, check the licence and create the private book.' },
        { title: 'New chapter', body: 'Write the scene on the quay and save a draft.' },
        { title: 'Review addition to outline', body: 'Check the text and choose a title for the contents.' },
        { title: 'Preview', body: 'Reread the passage. A new save leaves the outline unchanged until you select that version.' },
      ],
    },
    mirror: {
      label: 'Two views',
      headline: 'Keep writing while readers catch up.',
      rows: [
        { title: 'Save a correction', body: 'A change to chapter three stays in your draft.' },
        { title: 'Review the outline', body: 'Select the corrected text for a future release.' },
        { title: 'Publish chapter twelve', body: 'Use the single chapter option to leave the public version of chapter three intact.' },
        { title: 'Read the result', body: 'Open the published snapshot and follow the chapter link into Reader.' },
      ],
      notes: [
        'Check the new scene in its place in the book.',
        'Compare a published chapter with the correction before replacing it.',
        'Use Version history to bring an earlier version into a working draft.',
      ],
    },
    ai: {
      label: 'Gamebooks',
      headline: 'Give the reader a choice.',
      rows: [
        { title: 'Reader choice', body: 'On the quay, the reader can open a letter or leave it sealed.' },
        { title: 'Remember this option', body: 'Keep the decision for a later scene.' },
        { title: 'Conditional passage', body: 'Show a different line at the landing if the reader opened the letter.' },
      ],
      notes: ['Try both paths in Play draft. Rewind to the choice and change your answer.', 'After editing a rule, replay the scene and save the version you want in the outline.'],
    },
    world: {
      label: 'Translation',
      headline: 'Carry a decision into another language.',
      lead: 'Translate a chapter from a source draft to bring its choices and rules across.',
      items: [
        'Fill in the lines that still need translation.',
        'Check the destination chapter of each choice, especially when titles repeat.',
        'Save the translation and attach it under Chapter body languages.',
        'Check each language before releasing the Gamebook.',
      ],
    },
    backup: {
      text: 'Share the opening',
      sub: 'while chapter one is still private.',
      note: 'Publish the introduction and share its link. Return to Studio when the chapters are ready.',
    },
    finaleLead: 'Choose the exact version readers will open.',
  },

  publish: {
    hero: {
      headline: 'Publish one chapter at a time.',
      lede: 'Chapter twelve is ready. Chapter three has a correction you want to hold back. Studio lets you review just the addition.',
    },
    buy: {
      label: 'A serial update',
      headline: 'Add chapter twelve.',
      steps: [
        { title: 'Prepare the outline', body: 'Save the chapter and add that version to your private outline.' },
        { title: 'Choose one chapter', body: 'Open Review one chapter for publication and choose Add a public chapter.' },
        { title: 'Verify the version', body: 'Select the saved chapter, reread the text and check the language alternatives.' },
        { title: 'Confirm the placement', body: 'Check the parent and position. Review the edit before confirming publication.' },
      ],
      caption: 'For a first release, publish the opening first. Then select the chapters readers should see.',
    },
    statement: {
      label: 'A full release',
      headline: 'Replacing the contents changes the whole book.',
      rows: [
        { title: 'Selection', body: 'Include every chapter you want to keep public in the new release.' },
        { title: 'Versions', body: 'Inspect the text. Selecting the whole outline could include that correction to chapter three.' },
        { title: 'Order', body: 'Check the parts and chapter sequence, including repeated titles.' },
        { title: 'Languages', body: 'Review each attached translation.' },
        { title: 'Gamebook', body: 'Choose a starting chapter and include the destinations your choices can reach.' },
      ],
      note: 'Open the release in Reader to check the result. A working draft can still differ from what readers see.',
    },
    distributed: {
      label: 'Later changes',
      headline: 'Make the smallest change that fits.',
      rows: [
        { title: 'Fix a passage', body: 'Replace a public revision to keep its current title and position.' },
        { title: 'Move a chapter', body: 'Review a replacement table of contents.' },
        { title: 'Update the introduction', body: 'Publish an opening update to leave the chapters in place.' },
        { title: 'Share a chapter', body: 'Open it from the published snapshot and share that reader link.' },
      ],
      policy: [
        { title: 'Reuse a Post', body: 'Select the exact revision. The author keeps their credit.' },
        { title: 'Check permission', body: 'The author of a private Post can revoke access to that text later.' },
      ],
    },
    community: {
      text: 'One essay can be a preface',
      sub: 'and chapter four in another book.',
      note: 'Each editor chooses where to place the Post and which version to use. Updating one book leaves the other editor’s choice intact.',
    },
    finaleLead: 'Follow a clue from a screen adaptation to its recording.',
  },
};

export default {
  id: 'books',
  base: '/books/',
  name: 'Books',
  theme: { kind: 'books' },
  next: 'anime',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Books and hosted novels',
        description:
          'Compare a paperback with a serial, follow a chapter into Reader and see how an author publishes the next instalment in Studio.',
      },
    },
    {
      slug: 'work',
      label: 'Work',
      meta: {
        title: 'Find a book from a title or ISBN',
        description:
          'Use the author, series and translator to distinguish titles and find the edition you want.',
      },
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: {
        title: 'Correct a book entry in the Wiki',
        description:
          'Check a fact against your copy and cite the edition and page so another reader can verify your correction.',
      },
    },
    {
      slug: 'editions',
      label: 'Editions',
      meta: {
        title: 'Compare two tables of contents',
        description:
          'Trace a chapter from serial to paperback, even when the editor moved it or used it twice.',
      },
    },
    {
      slug: 'library',
      label: 'My Library',
      meta: {
        title: 'Return to an edition in My Library',
        description:
          'Keep a borrowed copy, a reading session and a passage bookmark separate when you return to a book.',
      },
    },
    {
      slug: 'serial',
      label: 'Serials',
      meta: {
        title: 'Write a serial or Gamebook in Studio',
        description:
          'Prepare a chapter, test a choice and select a saved draft for the private outline.',
      },
    },
    {
      slug: 'publish',
      label: 'Publishing',
      meta: {
        title: 'Publish a chapter in Studio',
        description:
          'Release a single chapter or replace the contents of a book, then open the result as a reader.',
      },
    },
  ],
  strings,
} satisfies MiniSite<BooksStrings>;
