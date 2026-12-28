import type { MiniSite } from '../schema';
import type { TrustStrings } from './trust';

const strings: TrustStrings = {
  contentsLabel: 'On this page',
  hero: {
    headline: ['A name and', 'its source.'],
    lede: 'Trace a credit back to the page. Check the source and leave a record the next reader can follow.',
    example: 'Your paperback names two translators. The Catalogue names one. Find out what the evidence supports and suggest a correction.',
  },
  marks: {
    label: 'Sources',
    headline: 'Start with the title page.',
    lead: 'One person translated the novel. Another translated the extra chapter. To give both credit, check which text each person worked on.',
    facts: [
      { title: 'Identify the edition', body: 'Check the ISBN, language, publisher and printing. A later edition can add a chapter.' },
      { title: 'Read the credit', body: 'Under Details, find the translator and choose Why this value to inspect the references.' },
      { title: 'Check coverage', body: 'In Sources, open Coverage. Look for the references that support this particular credit.' },
      { title: 'Read the original', body: 'A publisher’s page may name the translator of the novel and say nothing about the coda.' },
      { title: 'Look at the chapter', body: 'Check the credit printed beside “The Passenger”. It might use a pen name.' },
      { title: 'Leave room for doubt', body: 'If two people share a name, check their other credits before linking either to this chapter.' },
    ],
  },
  imports: {
    label: 'Wiki',
    headline: 'Give the second translator credit.',
    lead: 'Bring the evidence to the entry it describes. A claim about the coda belongs with that chapter in the right edition.',
    facts: [
      { title: 'Find the entry', body: 'Return to the chapter from the book. Search for an existing match before adding a missing entry.' },
      { title: 'Suggest a change', body: 'Sign in and choose Propose correction beside the fact. Compare the current credit with your copy.' },
      { title: 'Cite what you saw', body: 'Give the edition and page. Keep the name as printed alongside the contributor it identifies.' },
      { title: 'Review the proposal', body: 'Check that the change leaves the credit for the rest of the book intact.' },
      { title: 'Follow the decision', body: 'Submit and keep the receipt. Use Proposal status or History to revisit the change.' },
      { title: 'Correct a mistake', body: 'If you cited the wrong printing, look for Withdraw contribution on the receipt.' },
    ],
  },
  humans: {
    label: 'Moderation',
    trail: {
      label: 'Example of a reader reporting a spoiler',
      stages: ['Reader', 'Moderator', 'Author'],
    },
    headline: 'A disputed credit and a broken rule need different responses.',
    lead: 'Use the Wiki for a factual correction. If someone posts the ending in a spoiler-free discussion, report the specific reply for review.',
    facts: [
      { title: 'Choose the reply', body: 'Open Report. Select the relevant community rule, if offered, and explain where the spoiler appears.' },
      { title: 'Review the wording', body: 'The moderator checks the reply against the rule and decides whether to act.' },
      { title: 'Read the decision', body: 'In Inbox, check the reason and any deadline. If an appeal is available, explain what the reviewer should reconsider.' },
      { title: 'Return to a report', body: 'The reporter can open My reports to check the receipt, even if the reply becomes unavailable.' },
      { title: 'Return to an appeal', body: 'The author can reopen the decision to check the outcome. The group responsible for the original action handles the appeal.' },
    ],
  },
  numbers: {
    label: 'Evidence',
    headline: 'Count the sources behind the claim.',
    lead: 'A long bibliography can rest on one piece of evidence. Follow this example back to the printed credit.',
    figures: [
      { value: '1', unit: 'novel', body: 'The story appears as a serial and later in print.' },
      { value: '2', unit: 'editions', body: 'Only the paperback includes the extra scene.' },
      { value: '2', unit: 'translators', body: 'One translated the serial, the other the coda.' },
      { value: '3', unit: 'articles', body: 'Each repeats the publisher’s announcement about the serial.' },
      { value: '1', unit: 'announcement', body: 'All three articles rely on one source for that first credit.' },
      { value: '1', unit: 'printed credit', body: 'The coda itself names the second translator on page 217.' },
    ],
    note: 'The articles help trace the first translation. To check the second, open the paperback.',
  },
  views: {
    label: 'Different views',
    headline: 'Two clubs can read the same evidence differently.',
    lead: 'Global is the shared selection of facts in the Wiki. A Realm can choose an editorial view of its own. Check the view you’re reading before proposing a change.',
    facts: [
      { title: 'The shared entry', body: 'The Catalogue connects both editions to the same novel.' },
      { title: 'One club', body: 'A discussion group might follow the shared choice for the translator’s name.' },
      { title: 'Another club', body: 'A translation circle might prefer a different supported spelling.' },
      { title: 'An accepted proposal', body: 'An editor can accept evidence before selecting a different value for display.' },
      { title: 'A missing field', body: 'A group can hide a field in its own view. Another view may still show it.' },
      { title: 'A new question', body: 'Discuss how the second translation changes the ending in a thread. A review can explain your own reading.' },
    ],
  },
  privacy: {
    label: 'Private notes',
    headline: 'Share the finding you choose.',
    facts: [
      { title: 'Write a memo', body: 'In Notes, save a private thought and link the book. That link leaves the memo private.' },
      { title: 'Build an argument', body: 'Choose an unshared notebook. Insert just the passage you need from the memo into a new note.' },
      { title: 'Compare evidence', body: 'In Research, select published passages. Mark each one as supporting, challenging or inconclusive.' },
      { title: 'Keep a reference', body: 'Cite a saved revision when the exact wording matters. A live link follows later changes.' },
      { title: 'Publish a revision', body: 'Review the chosen note and its links. The published selection leaves your other private drafts out.' },
      { title: 'Read it back', body: 'Open the published note as a reader. Someone following a citation still needs access to its source.' },
    ],
  },
  family: { closing: 'Bring a correction to the Wiki.' },
};

export default {
  id: 'trust',
  base: '/engine/trust/',
  name: 'Sources & review',
  theme: { module: 'trust' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Sources and review in REZICS',
        description: 'Check the evidence behind a credit, submit a Wiki correction and follow its review. See when to report a post and how to share selected notes.',
      },
    },
  ],
  strings,
} satisfies MiniSite<TrustStrings>;
