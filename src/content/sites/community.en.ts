import type { MiniSite } from '../schema';
import type { CommunityStrings } from './community';

const strings: CommunityStrings = {
  contentsLabel: 'On this page',
  hero: {
    headline: ['Someone else', 'read it too.'],
    lede: 'Start with a passage you love. Meet the people you want to read the next book with.',
    example: 'Your club thinks the last train is empty. One reader sees a passenger. Bring both editions into the same conversation.',
  },
  person: {
    label: 'Replies',
    headline: 'Answer the line that changed your mind.',
    lead: 'Halfway through the thread, a reader posts a detail you missed. Keep that exchange easy to find.',
    facts: [
      { title: 'Read the parent', body: 'Open the post they answered. It might refer to the serial, while you have the paperback.' },
      { title: 'Pick a reply', body: 'Choose the person you want to answer and check that replies are open to you.' },
      { title: 'Quote the passage', body: 'Select a line and choose Quote in reply. The quotation links back to the version you read.' },
      { title: 'Give a page number', body: 'Name your edition alongside the page so someone else can check the text.' },
      { title: 'Save your place', body: 'Use Post details to mark where you stopped. Resume reading returns to that post.' },
    ],
  },
  lead: {
    label: 'Discussion',
    headline: 'Choose where to ask.',
    lead: 'A Realm is a community with its own members and rules. You can also start a discussion in Global, the general forum. Try both destinations below.',
    specimen: {
      toggleLabel: 'Choose a home for this example discussion',
      toggle: ['Global', 'Night Train Club'],
      you: 'Ask readers across REZICS. Open Discussions to find the thread in the general forum.',
      realm: 'Ask the club in its Realm. The club’s rules apply, and some readers may need to join first.',
      follow: 'Follow the discussion',
      post: '“On page 217, who gets off the train?”',
      caption: 'Example only. Choosing a forum here leaves the question unpublished.',
    },
    facts: [
      { title: 'Start with the book', body: 'Open Discussion and check the destination. A book page can show threads from several communities.' },
      { title: 'Link both editions', body: 'Add the relevant entries as Subjects on the opening post. Readers can reach one conversation from several places.' },
      { title: 'Protect the ending', body: 'Mark spoilers before publishing. Keep the surprise out of the title.' },
      { title: 'Keep a draft', body: 'If you need to check the paperback, save your draft and review the club’s rules when you return.' },
    ],
    note: 'A link in a reply gives readers context. To change which entries lead to the thread, edit the opening post’s linked Subjects where available.',
  },
  realm: {
    label: 'Realms',
    headline: 'Find people who read like you.',
    lead: 'One club is reading a chapter a week. Another compares translations after finishing the book. Each can set its own rules about spoilers.',
    facts: [
      { title: 'Visit first', body: 'In the Realms directory, open the group’s About page and read its recent discussions.' },
      { title: 'Join', body: 'Check whether the group is open. If a request is pending, check your membership before trying again.' },
      { title: 'Look for the novel', body: 'Where the club has an encyclopedia, open Works and choose the book to find related discussions.' },
      { title: 'Ask a question', body: 'Start a thread in the Realm. Select the book even if it’s missing from the club’s shelves.' },
      { title: 'Share a reading order', body: 'Put the same book in a Collection twice, with a separate stopping point for each meeting.' },
      { title: 'Start a group', body: 'Create a Realm when you need membership and moderation. A single discussion can start in Global.' },
    ],
  },
  leave: {
    statement: 'Leaving a club can end access to its threads.',
    sub: 'Check Following in Library if you also want to stop updates.',
  },
  ratings: {
    label: 'Reviews',
    headline: 'A score needs a question.',
    lead: [
      'You loved the novel and found the dialogue hard to follow. Answer two questions to keep those opinions distinct.',
      'A review lets you explain either score. Choose Global or a Realm you’ve joined. You can also publish a review on its own.',
    ],
    figures: [
      { value: '8', unit: 'overall', body: 'Your rating for the novel. A later change to another answer leaves this one alone.' },
      { value: '6', unit: 'for dialogue', body: 'Your answer to a separate question the club asks about the way characters speak.' },
      { value: '5', unit: 'eligible votes', body: 'The minimum for a work’s average on a given question in a particular group.' },
    ],
    note: 'These scores are examples. A private answer to a shared question can count anonymously. Show in review makes the selected score visible to the review’s readers.',
  },
  follow: {
    label: 'Following',
    headline: 'Choose what brings you back.',
    lead: 'Follow the writer for their posts, the novel for discussion around it or the club for its activity. Change your choices in Library under Following.',
    facts: [
      { title: 'A writer', body: 'Check the handle before following someone with a familiar name.' },
      { title: 'The book', body: 'See what other readers say, including people you don’t follow individually.' },
      { title: 'The club', body: 'Keep up with a Realm. Its members-only threads still require access.' },
      { title: 'A guide', body: 'Follow a Collection without changing your own reading progress.' },
      { title: 'A site', body: 'Follow the Zone to find the club’s pages again in your sidebar.' },
      { title: 'A reply', body: 'Find a direct response in Inbox and open that exact post in the thread.' },
    ],
  },
  feed: {
    label: 'Feeds',
    headline: 'Make room for the writers you follow.',
    lead: 'Keep a feed for author updates alongside your usual discoveries. Pin a favorite to the sidebar or make it the first tab on Home.',
    facts: [
      { title: 'Check the sources', body: 'In Feeds, choose Authors. Sources lists the writers. Activity shows their releases.' },
      { title: 'Rearrange Home', body: 'Use Edit Home tabs to put a feed first on your next visit.' },
      { title: 'Read in order', body: 'In Author updates, choose Oldest and mark where you stopped in a series.' },
      { title: 'Try a change', body: 'Tune feed can keep one topic in a separate tab. Try the change for a session before saving it.' },
    ],
  },
  recognition: {
    label: 'Inbox',
    headline: 'The club found another copy.',
    lead: 'A reply takes you back to the passage. Mark the notice as read when you’re done. The first release plans in-app notices for replies, mentions and moderation decisions.',
  },
  family: { closing: 'Give your reading group a home.' },
};

export default {
  id: 'community',
  base: '/engine/community/',
  name: 'Communities',
  theme: { module: 'community' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Communities in REZICS',
        description: 'Choose a forum, join a Realm, compare ratings or start a reading group. Follow authors and books, then decide which updates appear on Home.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CommunityStrings>;
