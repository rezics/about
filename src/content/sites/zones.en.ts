import type { MiniSite } from '../schema';
import type { ZonesStrings } from './zones';

export default {
  id: 'zones',
  base: '/engine/zones/',
  name: 'Zones',
  theme: { module: 'zones' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Zones for readers and clubs',
        description: 'Visit a reading group’s site, find this week’s chapter or make your own guide. Learn what a Zone can share and which discussions require membership.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'How it works',
      headline: 'Give new readers a way in.',
      lede: 'A Zone is a site for a topic or group. Give your club a front page, a reading order and a place to explain how to join.',
      alt: 'A doorway leads into a folded paper house with a colored sheet in each room.',
    },
    routes: {
      label: 'The Night Train Club',
      headline: 'A newcomer starts on Friday.',
      lead: 'Most of the club has read twelve chapters. A new reader wants to catch up without seeing the ending. Send the page for this week.',
      caption: 'Example pages in a fictional reading club’s Zone',
      entries: [
        { title: 'Welcome', path: '/' },
        { title: 'Reading order', path: '/reading' },
        { title: 'This Friday', path: '/reading/friday', depth: 1 },
        { title: 'Which edition to bring', path: '/editions' },
        { title: 'After the last chapter', path: '/ending', note: 'Spoilers' },
        { title: 'How to join', path: '/join' },
        { title: 'Club archive', path: '/archive' },
      ],
      note: 'These paths belong to the club site. Copy link gives a visitor the full address of the saved page.',
    },
    templates: {
      label: 'Make a Zone',
      headline: 'Start with two pages.',
      lead: 'A welcome and a reading guide are enough for the first meeting. The first public release focuses on pages you write yourself.',
      steps: [
        { title: 'Name the site', body: 'In My Zones, choose Create Zone. Start with Simple page for headings and text.' },
        { title: 'Welcome visitors', body: 'Explain what the group reads, how often you meet and where to start.' },
        { title: 'Add a reading guide', body: 'On a second page, give the chapter title and stopping point. Add the page to navigation.' },
        { title: 'Read it back', body: 'Save the site. In the saved preview, follow the same path a new member would take.' },
      ],
      note: 'Finish saving a new page before sending its link.',
    },
    themes: {
      label: 'Visibility',
      headline: 'Choose who can visit.',
      lead: 'A change to the Zone’s audience applies to all of its pages. Check your choice before you publish.',
      items: [
        { title: 'Private', body: 'Keep the site private while drafting a change you want to review first.' },
        { title: 'Unlisted', body: 'People with a working link can visit. Keep private meeting details out of the text.' },
        { title: 'Public', body: 'Share the reading guide widely. Check the published result as a guest.' },
      ],
    },
    wiki: {
      label: 'Reading order',
      headline: 'One book, two Fridays.',
      lead: 'For a schedule that readers can follow, make a Collection in Lists. A link from the Zone can lead to that public guide.',
      items: [
        { title: 'First meeting', body: 'Add the novel and set a stopping point at chapter twelve. Ask who might still be waiting on the platform.' },
        { title: 'Second meeting', body: 'Add the same book again. Set the coda as the stopping point and give this meeting its own prompt.' },
        { title: 'One week at a time', body: 'Preview the list as a visitor. Share a link to this week’s entry so readers land on the right prompt.' },
        { title: 'Room for a surprise', body: 'Readers can reveal a scheduled prompt when ready. Anyone with access to that entry can read it.' },
      ],
    },
    shared: {
      label: 'The club',
      headline: 'Keep the discussion in a Realm.',
      lead: 'The Zone explains how to take part. The Realm is the community, with members, rules and discussions. A link from the guide can lead to a thread.',
      more: 'A public guide can point to a members-only discussion. Readers still need access to the Realm to open it.',
      alt: 'Two folded paper structures stand apart on the same pale blue strip.',
    },
    log: {
      label: 'Later edits',
      headline: 'The meeting moves to Saturday.',
      lead: 'Once the Zone is public or unlisted, saving an edit makes it visible immediately. Change the site back to private before a larger rewrite.',
      caption: 'What the club organizer checks after the change',
      entries: [
        { title: 'The site', body: 'Update the welcome page and the directions for this week.' },
        { title: 'The schedule', body: 'Change the date on the Collection entry. Links to that entry follow the update.' },
        { title: 'The conversation', body: 'Tell the group in the Realm. Readers following the Zone alone may miss a restricted reply.' },
      ],
      items: [
        { title: 'To share one page', body: 'Open the saved page and use Copy link.' },
        { title: 'To keep up with the site', body: 'Follow the Zone. Find your followed Zones in the sidebar after signing in.' },
        { title: 'To display a live list', body: 'Embedded Collections, saved searches and live catalogue results require separate access beyond the first public release.' },
      ],
    },
    closing: 'Make a guide for the next person to join.',
  },
} satisfies MiniSite<ZonesStrings>;
