import type { MiniSite } from '../schema';
import type { RoadmapStrings } from './roadmap';

export default {
  id: 'roadmap',
  base: '/roadmap/',
  name: 'Roadmap',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'The REZICS roadmap',
        description: 'Books and hosted novels lead the first public release. See what readers, writers and reading groups can expect, and which ideas are still under consideration.',
      },
    },
  ],
  strings: {
    hero: {
      headline: 'Books come first.',
      lede: 'REZICS is in development. The first public release will focus on finding a book, reading available chapters and publishing your own.',
      alt: 'A long strip of charcoal paper unrolls, carrying a sequence of colored paper markers.',
    },
    order: {
      label: 'First public release',
      headline: 'From the first page to a return visit.',
      lead: 'The aim is to make a book worth coming back to, whether it lives on your shelf or an author publishes it here.',
      steps: [
        { title: 'Find your edition', body: 'Start with the title or ISBN. Check the language, translator and chapter order against your copy.' },
        { title: 'Read or play', body: 'Open available text in Reader. In a Gamebook, follow a choice or browse another chapter without moving your saved route.' },
        { title: 'Keep your place', body: 'Record a borrowed paperback in Library. Use Continue to reopen a reading session.' },
        { title: 'Compare notes', body: 'Save a private thought, propose a Wiki correction or discuss an ending with a reading group.' },
        { title: 'Publish a chapter', body: 'Write in Studio, choose the saved version to release and check the result in Reader.' },
      ],
    },
    further: {
      label: 'Beyond launch',
      headline: 'Some tools have a different timetable.',
      lead: 'A guide can describe work still in development. Here is what falls outside the first public release.',
      items: [
        { title: 'Library transfers', body: 'Importing reading histories from other catalogues and exporting a personal Library are planned for a later release.' },
        { title: 'More ways to search', body: 'Advanced filters and sorting books by a particular community’s ratings come later.' },
        { title: 'Live lists in Zones', body: 'A club can start with pages it writes. Embedding a changing catalogue or Collection requires separate access.' },
        { title: 'Private messages', body: 'The first release focuses on discussion threads and Inbox notices. Direct messaging stays closed.' },
        { title: 'Purchases', body: 'A Library can record a copy you already have. Checkout, orders and creator payouts stay closed.' },
        { title: 'Vault', body: 'The hosted Vault beta has its own access list. A REZICS account alone does not open it.' },
      ],
    },
    statement: ['What could you learn tomorrow', 'about a book you finished ten years ago?'],
    promises: {
      label: 'Longer term',
      headline: 'Connections worth exploring.',
      lead: 'These are questions guiding the work. Each needs evidence before it can become part of a public product.',
      items: [
        { title: 'After the credits', body: 'A series rearranges two chapters. Where should someone who finished the show pick up the novel?' },
        { title: 'A familiar tune', body: 'The same melody opens a game and closes a film. Are you hearing the same recording or two performances?' },
        { title: 'A different name', body: 'A translator signs a screenplay with a pen name. Which credit links the film to the book on your shelf?' },
        { title: 'A second opinion', body: 'Two labs give the same model different scores. Did they test the same release under the same conditions?' },
        { title: 'A place in the story', body: 'Three towns share a name. Which one appears on the map tucked inside the original edition?' },
      ],
    },
    constant: {
      label: 'What carries over',
      headline: 'Keep the details that made it yours.',
      items: [
        { title: 'The exact edition', body: 'A later printing can move a passage. Your citation still needs the page in the copy you read.' },
        { title: 'The evidence', body: 'A new source might settle an old argument. A reader should be able to see what supports a correction.' },
        { title: 'Your own shelf', body: 'Giving a book away need not erase the notes you made while reading it.' },
        { title: 'The club’s view', body: 'Two groups can disagree about the same story and keep their own discussions.' },
        { title: 'Access to the work', body: 'We want to offer more works directly. Availability depends on the rights for each version, language and territory.' },
      ],
    },
    closing: 'See what the first release covers.',
  },
} satisfies MiniSite<RoadmapStrings>;
