import type { MiniSite } from '../schema';
import type { EngineStrings } from './engine';

export default {
  id: 'engine',
  base: '/engine/',
  name: 'How it works',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'How REZICS works',
        description: 'Follow a missing chapter from a paperback to a reading club. Explore the Catalogue, compare sources and choose a workspace for your own writing.',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['Follow the', 'connections.'],
      lede: 'One novel can have two endings. See how REZICS connects editions, chapters and the people who read them.',
      example: 'You finish a novel on an empty platform. Your friend remembers someone getting off the train. You both read the same book.',
    },
    config: {
      label: 'The last train',
      headline: 'Open both copies.',
      lead: 'Look up the book in REZICS. Under Editions, compare the chapters in the online serial and your friend’s paperback.',
      items: [
        { title: 'Online serial', body: 'At midnight, the stationmaster locks the gate. The timetable is blank.' },
        { title: 'Paperback', body: 'A train pulls in just after midnight. One passenger gets off.' },
        { title: 'Check the order', body: 'The paperback has the same twelve chapters, then a coda called “The Passenger”.' },
        { title: 'Check the source', body: 'Your friend finds the coda on page 217. The contents page confirms its title and position.' },
        { title: 'Bring it back', body: 'Cite the paperback and page in your reply. Now another reader can check the ending in their own copy.' },
      ],
      note: 'A gap in the Catalogue can also mean someone has yet to add the chapter. Check the book before drawing a conclusion.',
    },
    statement: ['A chapter can have a page in REZICS', 'even when its only home is a printed book.'],
    modules: {
      label: 'How it works',
      headline: 'Follow the passenger.',
      lead: 'The coda gives your club a new ending to debate. It also gives a writer an idea for another story.',
      roles: {
        'universal-index': 'Find the edition with the coda',
        community: 'Ask who saw the passenger',
        zones: 'Make a guide for the club',
        create: 'Write another ending',
        trust: 'Check the evidence',
      },
    },
    picker: {
      label: 'Workspaces',
      headline: 'Bring your own question.',
      lead: 'Choose a task to open its guide. REZICS is in development. Books and hosted novels lead the first release.',
      legend: 'Workspace guides',
      listTitle: 'Explore {kind}',
      link: 'Read about {kind}',
      note: 'Bookmark a workspace to start there next time. To share something you made, use the link for the finished piece.',
    },
    parts: {
      label: 'Beyond books',
      headline: 'A clue can cross into another field.',
      lead: 'Imagine finding the station again in a film or hearing its departure tune in a game. Here are questions a wider index could help you answer.',
      toggle: 'Explore more connections',
      example: 'For example',
      examples: {
        identity: 'A novelist also writes a game. Which credits belong to that writer?',
        names: 'What title did the translator use for the station?',
        editions: 'Which printing includes the map on the endpapers?',
        credits: 'Who composed the melody, and who performed it?',
        relations: 'Which adaptation borrows its final scene from the paperback?',
        facets: 'Which translated mysteries take place on night trains?',
        ratings: 'Did the club rate the story or the translation?',
        discussion: 'Which readers noticed a second passenger?',
        wiki: 'Which passage gives the station its name?',
        lists: 'Would you read the coda before or after watching the film?',
        progress: 'Where did you stop in the serial before switching to paper?',
        follow: 'Would you like updates from the author or discussions of the book?',
        offers: 'Which edition does a particular shop carry?',
        specs: 'Does the interactive adaptation work on your device?',
        schedule: 'When does the reading club meet to discuss the last chapter?',
      },
    },
    closing: 'Find a place to start.',
  },
} satisfies MiniSite<EngineStrings>;
