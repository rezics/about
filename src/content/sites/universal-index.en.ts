import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: 'Catalogue',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'The REZICS Catalogue',
        description: 'Follow a book across titles, translations and editions. Compare two tables of contents and cite the passage from the copy in your hands.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'How it works',
      headline: 'Find the book behind a title.',
      lede: 'A friend recommends a novel by its Japanese name. You already have the translation on your shelf. The Catalogue connects the two.',
      alt: 'A corner lifts from one of many paper squares arranged on a dark sheet.',
    },
    names: {
      label: 'Titles',
      headline: 'Three covers, one novel.',
      lead: 'The title your friend remembers appears on only one cover. Start with that title, then check the author and look through the editions.',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: 'Title on the Taiwan edition' },
        { name: '午前零時の駅', lang: 'ja', label: 'Original Japanese title' },
        { name: 'The Last Train', lang: 'en', label: 'English title' },
      ],
      caption: 'A fictional example. A matching title alone can also lead to an entirely different book.',
    },
    people: {
      label: 'Credits',
      headline: 'Read the small print.',
      lead: 'There are three names on the title page. Follow the credit for the part of the book that caught your attention.',
      rows: [
        { title: 'The writer', body: 'Open the novelist’s entry to look for the book that came before this one.' },
        { title: 'The translator', body: 'The English edition credits a pen name. The credit can keep that spelling and link to the translator’s other work.' },
        { title: 'The illustrator', body: 'The map on the endpapers belongs to this printing. Check who drew it before crediting the author.' },
      ],
      characters: 'A name inside the story leads somewhere else. Open Characters from the book to find the stationmaster.',
    },
    layers: {
      label: 'Library',
      headline: 'Choose the copy you read.',
      lead: 'A review of the ending, a citation on page 217 and a note that your sister borrowed your paperback belong in different places.',
      alt: 'Sheets of charcoal, gray and green paper overlap, with one corner curling upward.',
      items: [
        { title: 'The work', body: 'Open the novel to follow discussions of the story or write a review.' },
        { title: 'The edition', body: 'Choose the language, publisher and format. This is the entry to cite for page 217.' },
        { title: 'Your copy', body: 'Keep your paperback and ebook separately in Library. Your copy details stay private.' },
      ],
      aside: 'The Catalogue can describe a chapter even if REZICS has no text to offer. Look for a reading link on the edition you want.',
    },
    relations: {
      label: 'Related works',
      headline: 'Another way back to the station.',
      lead: 'Imagine a reader first encountering the passenger on screen. These examples show where a connection could take them as the Catalogue grows beyond books.',
      items: [
        { id: 'shinyaku', rel: 'Sequel', name: 'First Light', line: 'The passenger returns at dawn.', kind: 'books' },
        { id: 'souyaku', rel: 'Prequel', name: 'Before Midnight', line: 'The stationmaster’s first shift.', kind: 'books' },
        { id: 'manga', rel: 'Adaptation', name: 'Manga', line: 'A new artist draws the station from the other side.', kind: 'manga' },
        { id: 'anime', rel: 'Adaptation', name: 'Anime', line: 'The coda opens the first episode.', kind: 'anime' },
        { id: 'railgun', rel: 'Side story', name: 'The Ticket Office', line: 'A clerk hears the train but never sees it.', kind: 'manga' },
        { id: 'vn', rel: 'Adaptation', name: 'Visual novel', line: 'The player can board the train.', kind: 'visual-novels' },
      ],
      note: 'These are fictional works. The first public release focuses on discovering books, series and editions.',
    },
    values: {
      label: 'Compare',
      headline: 'Look for the extra chapter.',
      lead: 'The paperback ends with a coda called “The Passenger”. The online serial stops at chapter twelve. Open Editions on the work and compare the chapter lists.',
      items: [
        { title: 'Try another order', body: 'Check Contents order. One edition might use the coda as a prologue.' },
        { title: 'Check both positions', body: 'A chapter can appear twice in one edition. Open the occurrence you remember.' },
        { title: 'Look beyond the first page', body: 'Load more chapters before assuming the coda is missing. Then check the printed contents.' },
      ],
    },
    merge: {
      label: 'Cite',
      headline: 'Show a friend where to look.',
      lead: 'A reader who has the same paperback can check page 217 without a digital copy. Give them the details they need.',
      items: [
        { title: 'Find the edition', body: 'In Cite, enter the ISBN or paste the public entry link. Check the publisher and date.' },
        { title: 'Add a location', body: 'Type “The Passenger, p. 217” alongside the edition and add the citation.' },
        { title: 'Add a second passage', body: 'Use Cite again for the earlier scene on the same platform. Give it its own page number.' },
        { title: 'Check the list', body: 'Before exporting, review any changed records against your book.' },
        { title: 'Share the result', body: 'Copy an in-text citation and its matching bibliography. Both passages can point to one source.' },
      ],
    },
    closing: 'See what two editions have in common.',
  },
} satisfies MiniSite<IndexStrings>;
