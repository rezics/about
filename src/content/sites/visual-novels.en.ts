import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: 'Japanese original 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: 'None', source: 'None', status: 'Official' },
  { id: 'r2', name: 'Chinese console edition', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: 'Publisher', source: 'Japanese original', status: 'Official' },
  { id: 'r3', name: 'Fan patch 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: 'Common route and two character routes', translator: 'Quay Circle', source: 'PC 1.02', status: 'Unofficial' },
  { id: 'r4', name: 'Fan patch 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: 'Unofficial' },
  { id: 'r5', name: 'English demo', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: 'Publisher', source: 'Original', status: 'Official' },
  { id: 'r6', name: 'Mobile edition', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: 'None', source: 'None', status: 'Official' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: 'Example data',
    dims: { language: 'Language', platform: 'Platform', region: 'Region', coverage: 'Coverage' } as Record<Dim, string>,
    columns: { name: 'Version', translator: 'Translator', source: 'Source', status: 'Status' },
    options: {
      language: { zh: 'Traditional Chinese', ja: 'Japanese', en: 'English' },
      platform: { pc: 'PC', console: 'Console', mobile: 'Mobile' },
      region: { jp: 'Japan', tw: 'Taiwan', any: 'Any' },
      coverage: { full: 'Full', partial: 'Partial', trial: 'Demo' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: 'Missing · ',
    titleOnly: 'Chinese title only',
    match: 'Matches',
    closed: 'Not reached yet',
    nextPage: 'Next page',
    nextSite: 'Next site',
    nextSiteLine: 'Compare the tools a server offers.',
    /** The closing statement on every page of the site. */
    closing: 'Check the version behind the translation.',
    releases,
  },

  images: {
    routes: 'A purple paper strip branches across warm white paper, with a blue branch extending to the right.',
    window: 'Purple, blue, and pink sheets overlap, with one opening passing through every layer.',
    thread: 'Two purple sheets, one dark and one light, are linked through holes to show a translation and its source.',
    fold: 'A purple paper strip opens section by section, with the end still folded.',
    sites: 'One purple sheet folds into two separate small structures with a shared base.',
  },

  landing: {
    hero: {
      headline: 'Read every route in your language.',
      lede: 'The first patch stops before the painter’s ending. Try the fictional releases of The Tide Ledger to find one that goes further.',
    },
    match: {
      label: 'Game and patch',
      headline: 'A patch number belongs to the patch.',
      body: 'Quay Circle’s patch 2.0 translates every route. It still needs version 1.02 of the original PC game. Check the requirements on the patch before choosing it.',
      queriesLabel: 'Full text in Traditional Chinese',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} by {translator}, based on {source}.',
      none: 'The mobile release has a Chinese title. Its dialogue is in Japanese.',
      caption: 'Example results for the same story on three platforms.',
    },
    statement: { text: 'The name on the box', more: 'can be the only part in your language.' },
    parts: {
      label: 'A release checklist',
      headline: 'Check the copy you plan to read.',
      body: 'The visual novel catalogue is in development. These are the clues that distinguish one release from another.',
      notes: {
        identity: 'Check the original work behind the translated title.',
        editions: 'Match the game version to the language pack.',
        names: 'Compare the title on the box with the language of the text.',
        credits: 'Look for the team’s credit in the translation notes.',
        relations: 'Follow a port or adaptation back to the work it draws on.',
        facets: 'Keep platform, language and coverage together.',
        progress: 'A local reading journal in Launcher belongs to one installation.',
        wiki: 'Cite the release and route behind a character detail.',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: 'More to explore',
      headline: 'After choosing a version.',
      rows: {
        releases: 'Compare releases',
        translations: 'Check which routes the patch covers',
        characters: 'Identify a voice credit',
        spoilers: 'Write a hint without spoilers',
        wiki: 'Cite the choice that led to a line',
        zones: 'Compare two clubs’ reading guides',
      } as Record<string, string>,
    },
    neighbours: {
      label: 'Adaptations',
      headline: 'Follow the painter beyond this route.',
      body: 'The same character takes a different path in print and on screen. These examples follow the clues that connect them.',
      items: [
        { kind: 'books', label: 'Choose a path through a Gamebook' },
        { kind: 'anime', label: 'Trace the recording in a scene' },
        { kind: 'manga', label: 'Read the chapter the season missed' },
        { kind: 'games', label: 'Check which edition includes the expansion' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: 'Check the base game.',
      lede: 'A patch can translate the whole story and still require an older release. This example compares game editions and separate packages.',
    },
    matrix: {
      label: 'Example releases',
      headline: 'Find the complete PC translation.',
      body: 'The first selection looks for full text in Traditional Chinese on PC. Compare the two fan patches against the original.',
      filtersLabel: 'Match a version',
      any: 'Any',
      count: '{n} of {total} versions match',
      note: 'Fan patch 2.0 needs PC version 1.02. Check the game you have before choosing the patch.',
      caption: 'The Tide Ledger · Fictional editions and packages',
    },
    languages: {
      text: 'The title says one thing.',
      more: 'The dialogue can say another.',
      body: 'The mobile edition in this example carries a Chinese title. The game itself is in Japanese, so it falls outside the Chinese text results.',
    },
    coverage: {
      label: 'Story coverage',
      headline: 'Check where the translation ends.',
      body: 'One patch covers the opening and two routes. Another includes the painter’s ending.',
      items: [
        { title: 'Full', body: 'The translation covers every route in this edition.' },
        { title: 'Partial', body: 'Look for a list of translated routes before you make the first choice.' },
        { title: 'Demo', body: 'The English sample stops after the prologue.' },
      ] as Item[],
    },
    status: {
      label: 'Source',
      headline: 'Read the release notes.',
      body: 'Confirm who issued a package and whether the version you found is still available.',
      items: [
        { title: 'Publisher edition', body: 'Check the languages the publisher lists for this platform.' },
        { title: 'Fan patch', body: 'Look for the team’s own compatibility notes and source version.' },
        { title: 'Withdrawn release', body: 'An old reference may describe a package you can no longer get.' },
        { title: 'Cancelled edition', body: 'An announcement alone cannot confirm a playable release.' },
      ] as Item[],
    },
    follow: {
      label: 'Separate packages',
      headline: 'Keep the platform and widen the language search.',
      body: 'The handbook shows how to choose Show all languages and open the packages for a release. A separate translation can be missing from the base game’s language list.',
    },
    finale: 'Compare the two patches from Quay Circle.',
  },

  translations: {
    hero: {
      headline: 'The first patch leaves one ending in Japanese.',
      lede: 'Quay Circle revisits a translation of The Tide Ledger. Compare the team’s first patch with its second before you start the painter’s route.',
    },
    lineage: {
      label: 'A translation credit',
      headline: 'The console release comes from the publisher.',
      body: 'The publisher’s edition includes Chinese text. The PC translation comes from a fan team. A shared language tells you little about the wording or the files you need.',
    },
    record: {
      label: 'Patch notes',
      headline: 'Read past the version number.',
      items: [
        { title: 'Team', body: 'Quay Circle translated the PC edition.' },
        { title: 'Base game', body: 'Both patches name the Japanese PC release 1.02.' },
        { title: 'Coverage', body: 'Patch 1.0 translates the common route and two character routes.' },
        { title: 'Revision', body: 'Patch 2.0 adds the painter’s ending. It still uses the earlier game release.' },
      ] as Item[],
    },
    reviews: {
      text: 'Review the translation',
      more: 'you actually read.',
      body: 'If a phrase changes in a later patch, give the version behind the wording you discuss.',
    },
    several: {
      label: 'Versions',
      headline: 'Two readers can remember different lines.',
      body: 'Before correcting a quotation, compare the language pack and base game on both copies. The phrase might belong to the console translation.',
    },
    teams: {
      label: 'Translation teams',
      headline: 'Leave the next reader a way to check.',
      items: [
        { title: 'Credit', body: 'Name the people or group responsible for this version.' },
        { title: 'Requirements', body: 'Give the platform and game version you tested.' },
        { title: 'Coverage', body: 'Say which routes and extras you translated.' },
        { title: 'Corrections', body: 'Identify the passage and version affected by a change.' },
      ] as Item[],
    },
    finale: 'Follow a translated name to its voice credit.',
  },

  characters: {
    hero: {
      headline: 'Find the voice behind a nickname.',
      lede: 'The captain signs a letter with one name and answers to another on the quay. Which character does the cast list credit?',
    },
    variants: {
      label: 'Appearances',
      headline: 'Check who is speaking in this scene.',
      body: 'A name can belong to different people. Compare each appearance before deciding whether two credits describe the same role.',
      items: [
        { title: 'On the quay', body: 'The captain takes the letter from the painter.' },
        { title: 'In the translation', body: 'The crew uses a nickname for the captain.' },
        { title: 'In the port', body: 'A new actor voices the same scene in the console version.' },
      ] as Item[],
      caption: 'An example from The Tide Ledger. Check the cast list for the version you heard.',
    },
    names: {
      label: 'Names',
      headline: 'Keep later revelations out of the cast list.',
      body: 'A nickname used in the opening can help a first-time reader. A name revealed in a later ending needs a warning.',
      columns: { kind: 'Name type', language: 'Language', where: 'Appears in', spoiler: 'Spoiler' },
      rows: [
        { kind: 'Birth name', language: 'Japanese', where: 'Opening scene', spoiler: 'No spoiler' },
        { kind: 'Chinese translation', language: 'Traditional Chinese', where: 'Console release', spoiler: 'No spoiler' },
        { kind: 'Nickname', language: 'Japanese', where: 'Common route', spoiler: 'No spoiler' },
      ],
      hidden: { kind: 'True name', spoiler: 'Revealed on the second route' },
      caption: 'Example names grouped by the point where a reader encounters them.',
    },
    credits: {
      label: 'Cast',
      headline: 'Follow the role and the release.',
      body: [
        'Compare the character with the performer named in the cast list. A port may change the actor or add a voice to a previously silent scene.',
        'A person may also write scripts, illustrate a book or perform in another adaptation. Check the role on each work.',
      ],
    },
    query: {
      label: 'A credit check',
      headline: 'Match the scene to the right character.',
      body: 'Suppose the credit names a sailor with a red scarf. A second character on the quay wears the same colours.',
      items: [
        { title: 'Matching role', body: 'The sailor with the red scarf delivers the letter in the scene.' },
        { title: 'Different role', body: 'A passenger in a red coat stands behind the sailor.' },
      ] as Item[],
      caption: 'A visual clue narrows the search. The credited role helps settle the match.',
    },
    finale: 'Let the reader discover the captain’s other name.',
  },

  spoilers: {
    hero: {
      headline: 'Give a hint that stops at the choice.',
      lede: 'A player looking for the painter’s route needs to know which letter to keep. The name inside it can wait.',
    },
    fold: {
      label: 'Spoilers',
      headline: 'Save the explanation for later.',
      body: 'Offer a first hint near the choice. Put the explanation in a separate section with the route and a clear warning.',
    },
    route: {
      label: 'A sample guide',
      headline: 'A first visit to the quay.',
      here: 'You are here',
      nodes: [
        { name: 'Prologue', fact: '' },
        { name: 'Common route', fact: 'The painter hands you a letter.' },
        { name: 'Choice', fact: '' },
        { name: 'First route', fact: 'You keep the envelope sealed.' },
        { name: 'First ending', fact: '' },
        { name: 'Second route', fact: 'The captain signs a letter.' },
        { name: 'Final ending', fact: 'The painter returns.' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: 'This example withholds details beyond the first route.',
      rules: [
        { title: 'Opening', body: 'Introduce the painter without giving away the letter’s contents.' },
        { title: 'Choice', body: 'Tell the reader which option opens the route.' },
        { title: 'Ending', body: 'Warn readers before explaining what follows.' },
        { title: 'Other routes', body: 'Keep a second route separate. Completing one path leaves the others open.' },
      ] as Item[],
    },
    votes: {
      label: 'Descriptions',
      headline: 'A useful label can still spoil a surprise.',
      body: 'Decide whether a term helps a reader choose the work and whether seeing it early would reveal the plot.',
      columns: { tag: 'Label', fit: 'Useful', spoiler: 'Spoiler' },
      rows: [
        { tag: 'Harbour setting', fit: 'Yes', spoiler: 'No' },
        { tag: 'Multiple endings', fit: 'Yes', spoiler: 'No' },
      ],
      hidden: { fit: 'Yes', spoiler: 'Reveal after route two' },
      caption: 'An editor’s choices for this fictional guide.',
    },
    filters: {
      label: 'Reader notes',
      headline: 'Start with the broadest description.',
      body: [
        '“A seaside mystery with several endings” tells a new reader what sort of story to expect.',
        'Put the names behind the mystery in a later section for readers who finished that route.',
      ],
    },
    apart: {
      text: 'A warning can name the route',
      more: 'without revealing the outcome.',
      body: 'A player may have seen one ending and still want to discover the rest unaided.',
    },
    readings: {
      label: 'Reading groups',
      headline: 'Agree on a stopping point.',
      body: 'A first reading group can stop at the common route. A second group might discuss every ending. State the scope at the start of each discussion.',
    },
    finale: 'Cite a line without putting it in the heading.',
  },

  wiki: {
    hero: {
      headline: 'Give a reader the way back to a line.',
      lede: 'The painter’s reply changes with an earlier choice. Cite the release and route so someone else can check the scene.',
    },
    steps: {
      label: 'Source notes',
      headline: 'Start with the copy you read.',
      items: [
        { title: 'Identify the release', body: 'Give the platform, base game version and language.' },
        { title: 'Name the patch', body: 'Add the translation team and version if the text comes from a separate pack.' },
        { title: 'Describe the route', body: 'Include the earlier choice that changes the reply.' },
        { title: 'Find the scene', body: 'Use a day, place and speaker to locate the line.' },
        { title: 'Check the claim', body: 'Compare the passage with the existing citation before proposing a correction.' },
      ] as Item[],
    },
    locator: {
      label: 'A source reference',
      headline: 'The letter on the quay.',
      body: 'A reader with the same release can follow these clues to the exchange.',
      fields: [
        { label: 'Game', value: 'PC 1.02', code: true },
        { label: 'Translation', value: 'Quay Circle 2.0', code: true },
        { label: 'Scene', value: 'Day three on the quay', code: false },
        { label: 'Choice', value: 'Keep the letter sealed', code: false },
      ],
      caption: 'An example from The Tide Ledger. A different choice can lead to another reply.',
    },
    local: {
      text: 'The line is evidence.',
      more: 'Its meaning can be disputed.',
      body: [
        'State what the painter said in this version.',
        'Explain your reading of the reply in a discussion.',
        'If another translation changes the meaning, give its source separately.',
      ],
    },
    zone: {
      label: 'Wiki',
      headline: 'Propose a correction another reader can check.',
      body: [
        'Use Details to inspect the existing sources. If the entry credits the wrong translator, compare the release notes with the listed name.',
        'Cite the relevant edition in the proposal. Follow its progress in History.',
      ],
    },
    finale: 'Compare how two communities explain the same scene.',
  },

  zones: {
    hero: {
      headline: 'Two clubs, two ways into the same story.',
      lede: 'One group reads the Japanese original. Another starts with a Chinese translation. Each guide can introduce the novel in its own language.',
    },
    mirror: {
      label: 'A pair of guides',
      headline: 'The record they share.',
      body: 'The groups share the identity of the work and choose which edition to introduce first.',
      columns: { field: '', zh: 'Chinese guide', ja: 'Japanese guide' },
      rows: [
        { field: 'Edition', zh: 'Console translation', ja: 'PC original' },
        { field: 'First stop', zh: 'The translator’s notes', ja: 'The cast list' },
        { field: 'Reading order', zh: 'The painter first', ja: 'The captain first' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: 'Work', value: 'The Tide Ledger' },
      caption: 'An example of two reading groups introducing the same work.',
    },
    zone: {
      label: 'Zone',
      headline: 'Give a new reader a way in.',
      items: [
        { title: 'Introduction', body: 'Name the story and the audience for the guide.' },
        { title: 'Versions', body: 'List the edition each group used.' },
        { title: 'Route notes', body: 'Warn readers before discussing later choices.' },
        { title: 'Sources', body: 'Link the credits and release notes behind your advice.' },
        { title: 'Next step', body: 'Point to the club’s discussion where access allows.' },
      ] as Item[],
    },
    space: {
      label: 'Where to go',
      headline: 'Match the question to the place.',
      items: [
        { title: 'Zone', body: 'Read a curated introduction to a topic.' },
        { title: 'Realm', body: 'Discuss the route with members of a group.' },
        { title: 'Wiki', body: 'Inspect the sources for a credit.' },
        { title: 'Library', body: 'Keep personal records of the editions you care about.' },
      ] as Item[],
    },
    community: {
      label: 'A reading group',
      headline: 'Share what helps the next reader.',
      items: [
        { title: 'Discussion', body: 'Say which routes the group has finished.' },
        { title: 'Review', body: 'Name the patch behind a judgement about the translation.' },
        { title: 'Reading order', body: 'Explain why the painter’s route comes first.' },
        { title: 'Personal notes', body: 'Keep your own ending checklist out of the public guide.' },
      ] as Item[],
    },
    script: {
      text: 'One place can have',
      more: 'more than one name.',
      body: 'Keep the spelling used in each edition. A reader checking the Japanese text may need a different clue from someone reading the translation.',
    },
    creators: {
      label: 'For contributors',
      headline: 'Link the guide to a credit.',
      body: 'Include the team’s name and the exact patch notes you used. Another group can verify the reference even if it recommends a different edition.',
    },
    finale: 'Check versions and compatibility in another field.',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: 'Visual novels',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: meta(
        'Find a translation for your visual novel',
        'Compare the language, platform and coverage of a fictional visual novel’s releases and patches.',
      ),
    },
    {
      slug: 'releases',
      label: 'Releases',
      meta: meta(
        'Check the version a language patch needs',
        'Distinguish a translated title, a demo and a full patch for a particular game release.',
      ),
    },
    {
      slug: 'translations',
      label: 'Translations',
      meta: meta(
        'Compare the coverage of two patches',
        'Check the translator, base game and routes included in each revision of a translation.',
      ),
    },
    {
      slug: 'characters',
      label: 'Characters',
      meta: meta(
        'Check a character credit across languages',
        'Use the scene and release to trace a translated name or a voice actor’s credit without revealing another route.',
      ),
    },
    {
      slug: 'spoilers',
      label: 'Spoilers',
      meta: meta(
        'Write a route guide without revealing the ending',
        'Choose what to tell a new reader and where to put a spoiler warning for a different route.',
      ),
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: meta(
        'Cite a scene from a visual novel',
        'Give a reader the release, patch, route and choice they need to check a line of dialogue in their own copy.',
      ),
    },
    {
      slug: 'zones',
      label: 'Communities',
      meta: meta(
        'Compare two communities’ reading guides',
        'See how groups in different languages can explain the same visual novel to different audiences.',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
