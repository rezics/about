import type { MiniSite } from '../schema';
import type { MangaStrings } from './manga';

export default {
  id: 'manga',
  base: '/manga/',
  name: 'Manga',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Manga after the season finale',
        description:
          'Choose where to start reading after an anime adaptation skips one manga chapter and moves another.',
      },
    },
    {
      slug: 'series',
      label: 'Editions',
      meta: {
        title: 'Follow a manga chapter into print',
        description:
          'Compare a magazine instalment, a collected volume and a translation using the credits and contents.',
      },
    },
    {
      slug: 'progress',
      label: 'Progress',
      meta: {
        title: 'Find your place in another manga edition',
        description:
          'Move from a magazine to a collected edition by matching the story, chapter and last panel you read.',
      },
    },
    {
      slug: 'creators',
      label: 'Creators',
      meta: {
        title: 'Find the artist behind a manga page',
        description:
          'Distinguish the story, drawing, cover and translation credits. Follow the artist across books and games.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptations',
      meta: {
        title: 'Compare the finale with the manga',
        description:
          'Match scenes to chapters and see how the suggested reading order changes when an episode moves a scene.',
      },
    },
    {
      slug: 'community',
      label: 'Discussion',
      meta: {
        title: 'Discuss a page with a reading group',
        description:
          'Name the edition and last chapter in a discussion so a friend can join without learning a later twist.',
      },
    },
    {
      slug: 'publish',
      label: 'Reading lists',
      meta: {
        title: 'Share a reading order after the anime',
        description:
          'Explain your route through the manga, then check what a guest can see in a shared Collection.',
      },
    },
  ],
  strings: {
    action: 'Choose a reading route',
    landing: {
      hero: {
        headline: 'Read beyond the finale.',
        lede: 'The anime moved one chapter and skipped another. Try two ways into the manga in this fictional example for REZICS.',
        picture: {
          name: 'hero',
          alt: 'A sheet of thick near-black paper has windows of different sizes cut into it like a manga page. A rose-colored sheet shows through one window.',
        },
      },
      parts: {
        eyebrow: 'Reading notes',
        heading: 'Check the volume on your shelf.',
        notes: {
          identity: 'A manga and its source novel can share a title. Compare the credited artist.',
          editions: 'A collected volume may add a short story between familiar chapters.',
          credits: 'The translation credit helps identify the copy your friend read.',
          relations: 'The anime may draw on the original novel as well as the manga.',
          progress: 'Record the last panel you read in your edition.',
          ratings: 'A review of the translation helps most when it names the edition.',
          discussion: 'Give readers the last chapter your discussion covers.',
          offers: 'Check the edition before relying on a bookseller’s volume number.',
        },
      },
      pages: {
        eyebrow: 'The reading guide',
        heading: 'From the spine to the last panel.',
        tiles: [
          { slug: 'series', chapter: 'Chapter 1', line: 'Compare the magazine and the collected volume' },
          { slug: 'progress', chapter: 'Chapter 2', line: 'Find your place in a translation' },
          { slug: 'creators', chapter: 'Chapter 3', line: 'Follow an artist’s credit' },
          { slug: 'adaptations', chapter: 'Chapter 4', line: 'Match a scene to a chapter' },
          { slug: 'community', chapter: 'Chapter 5', line: 'Discuss the page you read' },
          { slug: 'publish', chapter: 'Chapter 6', line: 'Share your reading order' },
        ],
      },
      statement: {
        text: 'The finale ends at the harbour.',
        muted: 'The chapter you missed starts inland.',
      },
      neighbours: {
        eyebrow: 'Other adaptations',
        heading: 'The letter takes a different path.',
        lead: 'See how a chapter, a soundtrack cue or a player’s choice can change what the audience knows.',
        tiles: [
          { kind: 'books', line: 'Check the order in print' },
          { kind: 'anime', line: 'Hear about the harbour scene' },
          { kind: 'games', line: 'Find the edition with an extra chapter' },
          { kind: 'visual-novels', line: 'Check the language of one route' },
        ],
      },
      closing: {
        statement: 'Open the guide to comparing editions.',
        nextLabel: 'Next chapter  1',
        nextName: 'Editions',
      },
    },
    series: {
      intro: {
        eyebrow: 'Chapter 1  Editions',
        headline: 'One chapter can move between volumes.',
        lede: 'Start with a scene you remember. The magazine instalment, collected volume and translated edition may put it in different places.',
      },
      levels: {
        eyebrow: 'The bookshelf',
        heading: 'Look inside the volume.',
        lead: 'A cover can tell you which series you have. The contents tell you where to look for the letter.',
        picture: {
          name: 'series',
          alt: 'A neat stack of more than a dozen slim, near-black books, with a dark green paper band around the top few.',
        },
        items: [
          { title: 'Series', body: 'Find the run that includes the harbour story.' },
          {
            title: 'Collected volume',
            body: 'Check the chapter headings and any bonus material.',
          },
          {
            title: 'Chapter',
            body: 'Look for the scene title. A number alone can point to a different chapter in another edition.',
          },
          { title: 'Omnibus', body: 'A single binding may collect several volumes. Check whether the numbering starts over.' },
          {
            title: 'Translation',
            body: 'Look for the translator’s credit and the source edition.',
          },
        ],
      },
      catalogue: {
        eyebrow: 'Comparing copies',
        heading: 'Read the imprint as well as the spine.',
        items: [
          { title: 'Format', body: 'Is this a magazine issue, a paperback or a collection?' },
          { title: 'Publication year', body: 'Use the year for this edition when checking a reprint.' },
          { title: 'Volume number', body: 'Look for a part number or a new series beginning at one.' },
          { title: 'Contents', body: 'Check where bonus pages appear.' },
        ],
        footnotes: [
          'Keep the source with each detail you share.',
          'If the issue is missing, say which collected edition you checked.',
        ],
      },
      names: {
        eyebrow: 'Titles',
        heading: 'A familiar scene under a new name.',
        body: [
          'In one translation, “The Crossing” becomes “The Far Shore”. Compare the opening panel and where the boat lands.',
          'If the scenes match, give both titles in your recommendation so a reader can use either edition.',
        ],
        items: [
          { title: 'ISBN', body: 'Look for an edition from the number printed on the book.' },
          { title: 'Title language', body: 'Check the language inside. A translated title gives only a clue.' },
        ],
      },
      closing: {
        statement: 'Let the contents settle the order.',
        nextLabel: 'Next chapter  2',
        nextName: 'Progress',
      },
    },
    progress: {
      intro: {
        eyebrow: 'Chapter 2  Progress',
        headline: 'Start from the last panel you remember.',
        lede: 'Your magazine stops at the harbour. A borrowed collection begins with the same boat, but the chapter numbers have changed.',
      },
      language: {
        eyebrow: 'A new translation',
        heading: 'Match the scene before you turn the page.',
        lead: 'In The Tide Ledger, the clue is a sealed envelope in the last panel. Find it in the new edition, then look for the next heading. A bonus chapter might come first.',
        picture: {
          name: 'progress',
          alt: 'A long charcoal paper strip is folded into sections. Several sections on the right are unfolded and stacked, with a small rose-colored paper slip between them.',
        },
      },
      caught: {
        eyebrow: 'Reading history',
        heading: 'Decide what you still want to read.',
        items: [
          { title: 'Caught up in translation', body: 'You finished the latest volume in that language. The original may be further ahead.' },
          { title: 'Current with the magazine', body: 'You reached the newest issue. A collected volume may add pages later.' },
          { title: 'End of the series', body: 'The publisher identifies the final chapter. Check whether your edition includes it.' },
          { title: 'Uncertain match', body: 'Keep your place in the first edition until you identify the scene in the second.' },
          { title: 'Side story', body: 'Decide whether to read it now or return after the main story.' },
        ],
      },
      statement: {
        text: 'A volume on the shelf',
        muted: 'can still be waiting for its first reading.',
      },
      travels: {
        eyebrow: 'Library',
        heading: 'Keep a reading note you can use again.',
        items: [
          { title: 'Edition', body: 'Give the publisher and language of the volume.' },
          { title: 'Chapter', body: 'Write down the title as it appears in your copy.' },
          {
            title: 'Location',
            body: 'Add the page and panel number when you know them.',
          },
          {
            title: 'Last scene',
            body: 'A short visual clue can help you find it in another format.',
          },
          { title: 'Next visit', body: 'Note whether to start a new chapter or finish the current scene.' },
        ],
        footnote: 'The first release plan focuses on books and serials. This manga example shows why the edition matters for reading progress.',
      },
      closing: {
        statement: 'See how Continue handles a reread.',
        nextLabel: 'Next chapter  3',
        nextName: 'Creators',
      },
    },
    creators: {
      intro: {
        eyebrow: 'Chapter 3  Creators',
        headline: 'Find the hand behind the harbour scene.',
        lede: 'You recognise the same thin lines on a novel cover. Start with the credit for the page you remember.',
      },
      roles: {
        eyebrow: 'Credits',
        heading: 'Look for the role beside the name.',
        items: [
          { title: 'Story', body: 'Who wrote the scene?' },
          { title: 'Art', body: 'Who drew the panels and their backgrounds?' },
          { title: 'Illustration', body: 'Who made the cover or colour insert?' },
          { title: 'Translation', body: 'Who chose the words in the edition you read?' },
          { title: 'Supervision', body: 'Did the original writer advise on this adaptation?' },
        ],
        footnotes: ['Keep the spelling printed with the credit, even if the artist now uses another name.', 'A credit for the cover alone leaves the interior art an open question.'],
      },
      person: {
        eyebrow: 'Across the index',
        heading: 'Follow the artist into another field.',
        lead: 'An artist could draw the manga, illustrate the original novel and design scenery for a game. Check a source for each role before connecting the names.',
        tiles: [
          { kind: 'books', line: 'A novel cover' },
          { kind: 'anime', line: 'Designs for the series' },
          { kind: 'games', line: 'Background art in a game' },
        ],
      },
      statement: {
        text: 'A name in the credits',
        muted: 'can lead to an artist who has never opened an account.',
      },
      closing: {
        statement: 'Look up the person behind the credit.',
        nextLabel: 'Next chapter  4',
        nextName: 'Adaptations',
      },
    },
    adaptations: {
      intro: {
        eyebrow: 'Chapter 4  Adaptations',
        headline: 'The anime took a shortcut.',
        lede: 'To find your place in the manga, compare scenes on both sides of the season finale.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: 'The missing stop on the voyage.',
        lead: 'In this fictional story, the show reaches the far shore before it returns to the letter. The manga follows the painter inland along the way.',
        picture: {
          name: 'adaptations',
          alt: 'Three sheets in dark green, near-black, and rose are arranged from upper left to lower right, with their corners touching.',
        },
        items: [
          { title: 'Chapter 9 · The quay', body: 'At 02:14 in episode eight, the boat leaves the quay.' },
          { title: 'Chapter 10 · The letter', body: 'The anime saves this scene for the end of episode eight.' },
          { title: 'Chapter 11 · The painter', body: 'The season skips the trip inland. Start here for the missing story.' },
          { title: 'Chapter 12 · Landfall', body: 'At 18:32, the melody returns as the boat reaches the far shore.' },
          { title: 'Chapter 13 · The lighthouse', body: 'The first event beyond the season. Start here to continue directly.' },
        ],
        footnote: 'The last scene on screen comes from chapter 10, even though the season has covered chapter 12.',
      },
      relations: {
        eyebrow: 'Evidence',
        heading: 'Give a reason for each match.',
        items: [
          { title: 'Source', body: 'Check the work named in the credits. The anime and manga might each adapt a novel.' },
          { title: 'Episode', body: 'Identify the season, episode title and cut.' },
          { title: 'Chapter', body: 'Note the volume and chapter in the edition you checked.' },
          { title: 'Shared scene', body: 'Use a detail a reader can recognise, like the boat pulling away.' },
          { title: 'New scene', body: 'Describe an addition to the show without assigning it a chapter number.' },
          { title: 'Reading order', body: 'Explain why someone might go back a chapter before moving on.' },
        ],
        footnote: 'Leave uncertain matches open until a second reader can compare the scene.',
      },
      apart: {
        eyebrow: 'Progress',
        heading: 'A viewing history leaves room for a first reading.',
        lead: 'If you watched the entire season, you still have the painter’s chapter to discover. Save a place in the book you plan to read.',
      },
      statement: {
        text: 'The show tells you when the boat arrives.',
        muted: 'The manga tells you why the painter left.',
      },
      closing: {
        statement: 'Compare the cut with the printed scene.',
        nextLabel: 'Next chapter  5',
        nextName: 'Discussion',
      },
    },
    community: {
      intro: {
        eyebrow: 'Chapter 5  Discussion',
        headline: 'Give a page number and a stopping point.',
        lede: 'You want to discuss a letter in chapter 10. Someone at the same point in the show might already know what happens at the landing.',
      },
      spoilers: {
        eyebrow: 'A club discussion',
        heading: 'Leave room for a first reading.',
        items: [
          { title: 'Title', body: 'Name the chapter. Keep its twist out of the subject line.' },
          { title: 'Edition', body: 'Identify the translation so another reader can check the line.' },
          { title: 'Scope', body: 'Say whether replies can draw on the anime or later chapters.' },
          {
            title: 'Later events',
            body: 'Use a separate discussion with a clear warning when you reach the ending.',
          },
        ],
      },
      ratings: {
        eyebrow: 'Reviews',
        heading: 'Write about the volume in your hands.',
        lead: 'A reader choosing a translation needs to know which one you tried. A review of the entire story can make sense even if your copy has different lettering.',
      },
      gather: {
        eyebrow: 'Community',
        heading: 'Bring the reading group together.',
        items: [
          {
            title: 'Realm',
            body: 'Agree on the club’s spoiler rules and who moderates discussions.',
          },
          { title: 'Zone', body: 'Give visitors a starting page with the group’s suggested order.' },
          {
            title: 'Wiki',
            body: 'Cite the imprint when correcting the publication date.',
          },
          { title: 'Collection', body: 'Explain why the list returns to chapter 11.' },
          { title: 'Follow', body: 'Use Feeds for new posts from people you follow.' },
        ],
        footnote: 'A shared reading order can leave each member’s actual progress private.',
        tiles: [
          { module: 'community', line: 'Organize a group discussion' },
          { module: 'zones', line: 'Plan a public reading guide' },
        ],
      },
      closing: {
        statement: 'Take the chapter to your reading group.',
        nextLabel: 'Next chapter  6',
        nextName: 'Reading lists',
      },
    },
    publish: {
      intro: {
        eyebrow: 'Chapter 6  Reading lists',
        headline: 'Share the way you read it.',
        lede: 'Turn a recommendation into a short guide for someone who just finished the anime. A Collection can give the books an order and explain each choice.',
      },
      steps: {
        eyebrow: 'A suggested order',
        heading: 'Start with the missing chapter.',
        lead: 'Use The Tide Ledger as an example. A friend wants the material they missed before continuing the story.',
        picture: {
          name: 'publish',
          alt: 'A sheet of near-black paper is folded into a freestanding three-panel screen, each panel cut with windows that let light into the shadows. Several loose pages are stacked beside it.',
        },
        items: [
          { title: 'Choose the edition', body: 'Name the translation you checked.' },
          { title: 'Add the volume', body: 'Include the book containing the trip inland.' },
          { title: 'Write a note', body: 'Tell the reader to begin at chapter 11.' },
          { title: 'Continue the story', body: 'Point to chapter 13 for the next new event.' },
          { title: 'Explain the gap', body: 'Mention that the season already showed chapter 12.' },
        ],
      },
      decides: {
        eyebrow: 'Before sharing',
        heading: 'Read it as a newcomer.',
        items: [
          {
            title: 'Title',
            body: 'Give the season the guide follows.',
          },
          { title: 'Spoilers', body: 'Keep the painter’s reason for leaving out of the notes.' },
          { title: 'Translations', body: 'Mention where a chapter has a different title.' },
          { title: 'Audience', body: 'Check who can open the Collection and see the listed entries.' },
          { title: 'A second route', body: 'Let someone eager to move on skip straight to the lighthouse.' },
        ],
      },
      elsewhere: {
        eyebrow: 'Keeping it current',
        heading: 'Check the route when a new edition arrives.',
        lead: 'A publisher may combine volumes or add a side story. Keep the old route tied to its edition and explain where the newer one differs.',
      },
      closing: {
        statement: 'Make a Collection for the next reader.',
        nextLabel: 'Next stop',
        nextName: 'Games',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
