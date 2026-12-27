import type { MiniSite } from '../schema';
import type { SoftwareStrings } from './software';

const site = {
  id: 'software',
  base: '/software/',
  name: 'Software',
  theme: { kind: 'software' },
  next: 'visual-novels',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Compare software releases',
        description:
          'Check a version against your devices, read the evidence for a feature and distinguish an application from the copy on your computer.',
      },
    },
    {
      slug: 'catalogue',
      label: 'Releases',
      meta: {
        title: 'Choose the right software release',
        description:
          'Compare release notes, dates and platforms for five fictional versions of an editor. Learn which details belong to the application.',
      },
    },
    {
      slug: 'compatibility',
      label: 'Compatibility',
      meta: {
        title: 'Check compatibility on the device you use',
        description:
          'Read a worked example and see why a successful beta test can leave a stable release unconfirmed.',
      },
    },
    {
      slug: 'reviews',
      label: 'Reviews',
      meta: {
        title: 'Write a review that names the software release',
        description:
          'Describe a publishing task, the version you tried, its environment and the part another reader can reproduce.',
      },
    },
    {
      slug: 'updates',
      label: 'Changes',
      meta: {
        title: 'Read the release notes before updating',
        description:
          'Trace the changes between an installed editor and a proposed upgrade. Check for a missing plugin before switching.',
      },
    },
    {
      slug: 'publishing',
      label: 'Packages',
      meta: {
        title: 'Plan a package update',
        description:
          'Check dependencies and licence evidence, preserve the selection in a project snapshot and compare the next release.',
      },
    },
    {
      slug: 'connections',
      label: 'Connections',
      meta: {
        title: 'Trace software dependencies',
        description:
          'Follow a translation pack to the version it needs and distinguish bundled content, required software and optional tools.',
      },
    },
  ],
  strings: {
    common: { nextPage: 'Next page', nextSite: 'Next site', sample: 'Proofroom is fictional. Select each system to compare the same three releases. The dates show when a tester opened a sample chapter.', go: 'Compare releases' },
    pictures: {
      hero: { name: 'hero', alt: 'Sheets of deep teal paper fan out in a staggered stack, with a light blue sheet on top.' },
      versions: { name: 'versions', alt: 'Three folded sheets of deep teal paper sit in a row, each wrapped with a gray blue strip.' },
      holes: { name: 'holes', alt: 'A sheet of deep teal paper has a neat row of round holes, with a few left uncut.' },
      slit: { name: 'slit', alt: 'A sheet of deep teal paper passes through a slit in gray blue paper.' },
      tabs: { name: 'tabs', alt: 'Two paper tabs connect a sheet of deep teal paper to one mustard sheet and one pale green sheet.' },
    },
    states: { compatible: 'Compatible', incompatible: 'Incompatible', unknown: 'Unknown', stale: 'Outdated', unavailable: 'Unavailable' },
    channels: { stable: 'Stable', beta: 'Beta' },
    sample: {
      program: 'Proofroom',
      releases: [
        { version: '4.1', channel: 'beta', date: '2026-10-06', platforms: 'System A · System B · System C', note: 'Adds split view for checking a translation against the original.' },
        { version: '4.0', channel: 'stable', date: '2026-08-25', platforms: 'System A · System B · System C', note: 'Adds project workspaces and drops the old annotation plugin format.' },
        { version: '3.2', channel: 'stable', date: '2026-03-17', platforms: 'System A · System B · System C', note: 'Adds a mobile edition and improves search within long chapters.' },
        { version: '3.1', channel: 'stable', date: '2025-11-04', platforms: 'System A · System B' },
        { version: '3.0', channel: 'stable', date: '2025-06-10', platforms: 'System A · System B' },
      ],
      environments: [
        { name: 'System A · 64-bit', short: 'A 64' },
        { name: 'System A · 32-bit', short: 'A 32' },
        { name: 'System B · 64-bit', short: 'B 64' },
        { name: 'System C · Mobile', short: 'C Mobile' },
      ],
      // Columns follow `releases` (4.1, 4.0, 3.2, 3.1, 3.0).
      cells: [
        [['unknown'], ['compatible', '2026-08-29'], ['compatible', '2026-03-20'], ['compatible', '2025-11-09'], ['compatible', '2025-06-14']],
        [['unavailable'], ['unavailable'], ['incompatible', '2026-03-22'], ['compatible', '2025-11-10'], ['stale', '2025-06-15']],
        [['compatible', '2026-10-09'], ['unknown'], ['compatible', '2026-03-20'], ['compatible', '2025-11-12'], ['unknown']],
        [['unknown'], ['compatible', '2026-09-02'], ['stale', '2026-03-25'], ['unavailable'], ['unavailable']],
      ],
    },

    landing: {
      hero: {
        label: 'Software',
        headline: 'Choose a version for your project.',
        lede: 'Your translators need a stable editor for 64-bit systems A and B. Only one of the three latest releases has test results for both. Explore a software comparison in development.',
      },
      pages: {
        label: 'Release guide',
        headline: 'Check what an upgrade would change',
        lines: {
          catalogue: 'Pick the application or a specific version',
          compatibility: 'Read the dated test results',
          reviews: 'Describe a task you tried',
          updates: 'Check what changes after 3.2',
          publishing: 'Review a dependency plan',
          connections: 'Trace a pack to the software it needs',
        },
      },
      compatibility: {
        label: 'Compatibility',
        headline: 'One test can settle only one part of the question',
        lead: 'Of these three releases, only 3.2 is stable with a successful test on both 64-bit systems. The team can keep using it while someone checks 4.0 on System B. The annotation plugin still needs a test of its own.',
        link: 'Read the test records',
      },
      statement: {
        text: 'A missing result leaves a question open.',
        sub: 'It takes another test to answer it.',
      },
      program: {
        label: 'Compare entries',
        headline: 'Review the evidence side by side',
        items: [
          { title: 'Start with two entries', body: 'In Compare, type a name or paste a public entry link or ID on each side. Check the publisher and version before choosing a pair.' },
          { title: 'Choose the right level', body: 'Compare applications for licences and services. Choose exact releases for version numbers, components and release notes.' },
          { title: 'Set requirements', body: 'Choose Compare values for a field of interest or select one value you need. Leave unrelated fields on Skip.' },
          { title: 'Read the source', body: 'Choose Show sources, then Why this value. A store listing can name the platform. Look for the feature in the documentation for the exact release.' },
          { title: 'Share the question', body: 'Copy link keeps the order, view and requirements. Each visit checks the current public records, so a colleague may see a newer answer.' },
          { title: 'Keep the reading', body: 'Export the text to keep the values you reviewed. A source link in that file can still change or become unavailable.' },
        ],
      },
      neighbours: {
        label: 'Connected tools',
        headline: 'Follow a dependency in either direction',
        lead: 'Start with an extension and check the program it needs. Start with the program to ask which extensions might stop working after an upgrade.',
        link: 'Trace the dependencies',
        tiles: [
          { kind: 'games', line: 'Match a mod to a game release' },
          { kind: 'mcp', line: 'Check an assistant’s tools' },
          { kind: 'skills', line: 'Read a task guide' },
          { kind: 'apis', line: 'Compare API versions' },
        ],
      },
      closing: 'Take the comparison back to your project.',
    },

    catalogue: {
      hero: {
        headline: 'Choose a release by its contents.',
        lede: 'A translation team needs its annotation plugin and mobile access. A single version number cannot tell the team whether both are available.',
      },
      releases: {
        label: 'Release history',
        headline: 'Five releases of one editor',
        lead: 'The fictional Proofroom editor added mobile support in 3.2. Version 4.0 has a newer workspace, but it dropped the team’s plugin format. Look along a single row before combining facts.',
      },
      list: {
        caption: 'Proofroom is fictional. The table lists the platforms named in each release announcement.',
        columns: ['Version', 'Channel', 'Date', 'Platforms'],
        points: [
          { title: 'Channel', body: 'The team needs a stable release. The 4.1 beta can demonstrate a feature while a stable build still lacks it.' },
          { title: 'Version', body: 'The team used 3.2. Start reading the change notes there and work forward, including changes that removed support.' },
          { title: 'Platform', body: 'System A appears on every row. Check the processor architecture and the task tested before choosing a particular build.' },
        ],
      },
      statement: {
        text: 'The publisher lists a platform.',
        sub: 'The team still needs to try its plugin.',
      },
      identity: {
        label: 'Identity',
        headline: 'Work out which entry to open',
        rows: [
          { title: 'Application', body: 'Start at Proofroom for the project’s name, developer and licence. A similar name in a different registry needs its own evidence.' },
          {
            title: 'Release',
            body: 'Open 3.2 to check the first mobile edition and the files available for it. Another build can have a different set of components.',
          },
          { title: 'Personal copy', body: 'Use Library to remember which release you have or want. A saved entry gives no information about the files installed today.' },
          { title: 'Installation', body: 'For supported software, Launcher manages the installation on this computer. Two working folders can point to the same catalogue entry.' },
        ],
      },
      browse: {
        label: 'Requirements',
        headline: 'Check the pair in Compare',
        lead: 'Use exact release links for 3.2 and 4.0. Choose Requirements, then select the fields that could affect the team’s work.',
        points: [
          { title: 'Compare components', body: 'Check the component lists and version labels side by side. Where a plugin is distributed separately, check its own requirements.' },
          { title: 'Read both notes', body: 'Use Both entries to see shared details. Choose Different values to focus on changes. A field shown on one side may be missing from the other record.' },
          { title: 'Confirm the decision', body: 'Read the release notes behind each claim. Test the plugin separately before moving the team’s work.' },
        ],
      },
      closing: 'Find the evidence for the exact release.',
    },

    compatibility: {
      hero: {
        headline: 'Check the system you actually use.',
        lede: 'A release page lists System A. A colleague reports a successful launch. Before relying on it, check whether they tried the same build on the same processor.',
      },
      anatomy: {
        label: 'One test',
        headline: 'Describe a result someone can repeat',
        lead: 'In this example, a tester launches the fictional Proofroom editor and opens a sample chapter on System A. Every result below covers just that task.',
        rows: [
          { title: 'Task', body: 'Open the supplied chapter and check that the first paragraph appears in the editor.' },
          { title: 'Method', body: 'Start with a clean profile. Open the same document and record any warning before retrying.' },
          { title: 'Environment', body: 'Record the system version, processor and relevant settings. A 64-bit success leaves the 32-bit build untested.' },
          { title: 'Files', body: 'Note the version and where the installer came from. A checksum, when supplied, lets another tester check the bytes they used.' },
          { title: 'Date', body: 'An operating system update can change the result. Include the test date alongside the release date.' },
          { title: 'Limit', body: 'The tester never opened the annotation plugin. Test it separately before promising it works.' },
        ],
      },
      states: {
        label: 'Test log',
        headline: 'Read the gaps in the table',
        lead: 'Start with the row for System B. The newest release has a successful result. The stable release beside it has no result in this example.',
        body: {
          compatible: 'The editor opened the sample chapter in that environment on the date shown.',
          incompatible: 'The tester could reproduce a failure with this release and setup.',
          unknown: 'There is no result for this combination in the example.',
          stale: 'The system changed after this test. Check it again before relying on the old result.',
          unavailable: 'The example offers no build for this combination.',
        },
        caption: 'Proofroom is fictional. Dates refer to tests of the sample chapter, not publication dates.',
        corner: 'Environment',
      },
      conditions: {
        label: 'Choosing a version',
        headline: 'Keep every requirement on one release',
        lead: 'The team wants a stable release, version 4.0 or later, with a successful result on 64-bit System B.',
        example: 'Two candidates reach the final check.',
        candidates: [
          { title: '4.1 beta', body: 'The chapter opened on System B. This release is still a beta.' },
          { title: '4.0 stable', body: 'The release is stable. A successful test on System A cannot answer the question for System B.' },
        ],
        result: 'Neither candidate satisfies all three requirements. Test 4.0 on System B or stay with 3.2 if the team can postpone the upgrade.',
      },
      statement: {
        text: 'A gap can change your choice',
        sub: 'without proving the software failed.',
        note: 'Preserve the evidence behind the decision. If the team later tests 4.0, compare the result with the original requirements.',
      },
      closing: 'Compare release facts and follow their sources.',
    },

    reviews: {
      hero: {
        headline: 'Review the version you used.',
        lede: 'Someone choosing an editor for a long translation needs to know which version opened your manuscript and whether your annotations survived.',
      },
      rules: {
        label: 'Target',
        headline: 'Put the review where it helps',
        facts: [
          { title: 'The application', body: 'Discuss the editor as a whole if you have followed the project for years. Identify the releases you have actually tried.' },
          { title: 'One release', body: 'Choose 3.2 if you are reporting on its mobile edition. A rating on that release can remain useful after 4.0 appears.' },
          { title: 'One audience', body: 'A club may judge a tool by the needs of its translators. Check the question and audience before comparing its score with a wider one.' },
        ],
      },
      anatomy: {
        label: 'Example',
        headline: 'A review another translator could use',
        lead: 'Imagine a reviewer testing the fictional Proofroom editor with a practice chapter.',
        points: [
          { title: 'Setup', body: '“I opened Proofroom 3.2 on a 64-bit System A computer with the old annotation plugin enabled.”' },
          { title: 'Task', body: '“I put comments on two paragraphs, closed the chapter and reopened it. Both comments still pointed to the right lines.”' },
          { title: 'Judgment', body: '“That was enough for our desktop review. I would still try the mobile edition before using it on a train.”' },
        ],
      },
      statement: {
        text: 'The result covers two comments on a desktop.',
        sub: 'The mobile question is still open.',
      },
      picks: {
        label: 'Read a review',
        headline: 'Decide whether it applies to your work',
        rows: [
          { title: 'Which release', body: 'Look for the exact version, channel and platform.' },
          { title: 'Which task', body: 'A successful launch cannot tell you how saving annotations went.' },
          { title: 'Which comparison', body: 'A review of 4.0 may describe a change from 3.2. Check which part the reviewer tried twice.' },
          { title: 'Which question', body: 'A score about ease of use and a timing measurement answer different questions.' },
          { title: 'Which readers', body: 'Look for the population and number of ratings when available. A hidden average gives no basis for assuming that nobody voted.' },
        ],
      },
      closing: 'Pick a release before weighing the reviews.',
    },

    updates: {
      hero: {
        headline: 'Read forward from your installed version.',
        lede: 'A new release may add a feature and remove another in the same update. Trace what happens to the annotation plugin your team already uses.',
      },
      levels: {
        label: 'Upgrade plan',
        headline: 'Compare 3.2 with 4.0',
        lead: 'Use the fictional Proofroom editor as a rehearsal. The team wants project workspaces but depends on a plugin built for 3.2.',
        rows: [
          { title: 'Identify the installation', body: 'Check the version shown by the application. The store page may already describe the next release.' },
          { title: 'Find the change', body: 'Read the 4.0 notes for the plugin format. A new workspace sounds useful until you discover what the release removes.' },
          { title: 'Check the dependency', body: 'Find the plugin’s own release notes. Look for a version that supports the new format and preserves existing comments.' },
          { title: 'Choose a test', body: 'Open a copy of a sample chapter with the proposed combination. Check both the comments and their positions before moving the project.' },
        ],
      },
      targets: {
        label: 'Evidence',
        headline: 'Keep these dates separate',
        rows: [
          { title: 'Announcement', body: 'A planned update tells the team when to start checking.' },
          { title: 'Release', body: 'The publisher names what shipped on each platform.' },
          { title: 'Test', body: 'A teammate can verify that a specific plugin loaded on the machine they tried.' },
          { title: 'Installation', body: 'Each team member chooses when to change their own copy. Two people can be working on different releases.' },
        ],
      },
      changelog: {
        label: 'Change notes',
        headline: 'Read the editor’s own history',
        lead: 'Start at 3.2 and read upward. The 4.0 notes explain why the team needs a separate plugin check.',
        more: 'The beta adds split view. It says nothing here about restoring the plugin format.',
        caption: 'Illustrative release notes for the fictional Proofroom editor.',
        start: 'Installed version',
      },
      statement: {
        text: 'Split view can wait.',
        sub: 'The team needs to keep its annotations.',
      },
      closing: 'Check the next version against the same requirements.',
    },

    publishing: {
      hero: {
        headline: 'Plan a package update.',
        lede: 'A translation team wants to replace its annotation plugin. A dependency plan can show which editor release the new package requires before anyone changes an installation.',
      },
      record: {
        label: 'Example package',
        headline: 'Check the proposed replacement',
        lead: 'Suppose Proofroom 4.0 requires a new plugin format. A maintainer offers a replacement called Margins. Read the requirements and the publisher’s file details together.',
        caption: 'The software, package, files and terms in this example are fictional.',
        fields: [
          { title: 'Package', body: 'Margins' },
          { title: 'Release', body: '2.1' },
          { title: 'Purpose', body: 'Add paragraph comments to a translation' },
          { title: 'Host requirement', body: 'Proofroom 4.0' },
          { title: 'Included', body: 'Annotation panel and example chapter' },
          { title: 'Optional', body: 'A second dictionary' },
          { title: 'Publisher evidence', body: 'Release notes and file list for 2.1' },
          { title: 'Missing evidence', body: 'A checksum for the dictionary' },
          { title: 'Open question', body: 'Can the plugin reopen notes written with the old format?' },
        ],
      },
      steps: {
        label: 'Dependency plan',
        headline: 'Review the selection before downloading',
        steps: [
          { title: 'Open the package', body: 'In the Catalogue, look at the chosen release. Separate what it includes from what you need to obtain.' },
          { title: 'Resolve dependencies', body: 'In Dependency plan, compare the available releases with the software you have. Confirm the installed versions yourself.' },
          { title: 'Decide on extras', body: 'Select optional components. Pin an exact release when the project needs it. Allow alternatives only if you want to consider replacements.' },
          {
            title: 'Resolve again',
            body: 'Inspect conflicts, missing dependencies and skipped components. Save version lock keeps the chosen package and release IDs.',
          },
          { title: 'Save a snapshot', body: 'Review Files and licences where available. Download a project snapshot to keep the selection and available file and licence evidence together.' },
        ],
        note: 'Planning is in development. It leaves the installation unchanged. Paid distribution is outside the first public release.',
      },
      licence: {
        label: 'Files and licences',
        headline: 'Keep the terms with each component',
        lead: 'A dictionary may have its own publisher and terms even if the plugin includes a link to it.',
        points: [
          { title: 'Read each licence', body: 'Check the exact version, scope and source. Record any gap before deciding how to distribute the project.' },
          { title: 'Review credits', body: 'Choose Review credits for a resolved project. Check each credit line with the original source and include only those you reviewed.' },
          { title: 'Keep the files together', body: 'Save the credit sheet alongside its project snapshot. A change in terms can require a fresh review even when all files match.' },
        ],
      },
      lock: {
        label: 'Project history',
        headline: 'Compare the next proposal',
        lead: 'Open the previous project on the same package or another release of it in the same catalogue context.',
        points: [
          { title: 'Select the earlier snapshot', body: 'Use the original JSON file. It remains on your device.' },
          { title: 'Confirm local versions', body: 'The snapshot preserves the required runtime range. Check what the computer actually has installed now.' },
          { title: 'Resolve the new selection', body: 'If the new runtime conflicts with the editor, keep the earlier record and decide what to change.' },
          { title: 'Inspect changed files', body: 'Compare checksums where available. Identical filenames and sizes alone cannot establish that the files match.' },
        ],
      },
      statement: {
        text: 'A saved plan records a choice.',
        sub: 'The machine can still be running yesterday’s build.',
        note: 'After reviewing the proposal, test the new plugin on a copy of the chapter before changing the team’s installation.',
      },
      maintenance: {
        label: 'Maintenance',
        headline: 'Leave useful evidence for the next update',
        rows: [
          { title: 'Versions', body: 'Publish a separate description of what changed in the package and the host.' },
          { title: 'Dependencies', body: 'Specify which components ship together, which are required and which are optional.' },
          { title: 'Files', body: 'Name the exact files, add checksums where possible and identify mirrors.' },
          { title: 'Credits', body: 'Keep the creator, release and source beside each licence. Resolve any missing information before publishing credits.' },
        ],
      },
      closing: 'Review the complete package plan.',
    },

    connections: {
      hero: {
        headline: 'Follow a translation pack to its host.',
        lede: 'A pack numbered 3.1 can require game version 1.0. To decide whether it fits, find the exact game release first.',
      },
      relations: {
        label: 'Requirements',
        headline: 'Start with the platform and language',
        lead: 'Check the game’s Releases for an included translation. If none appears, keep the platform selected, show all languages and inspect the packs listed for your release.',
        rows: [
          { title: 'Required software', body: 'A translation may need a specific game release and a loader. Follow the pack’s requirements to both.' },
          { title: 'Bundled files', body: 'If the pack already contains a font, identify its creator and terms before redistributing it.' },
          { title: 'Optional extras', body: 'A dictionary may help the reader without being necessary to launch the game.' },
          { title: 'Conflicts', body: 'Two patches may replace the same file. Check the evidence for that combination and release.' },
          { title: 'Alternatives', body: 'A newer game release may already include the language. Check its contents before adding a separate translation.' },
        ],
      },
      kinds: {
        label: 'Beyond the game',
        headline: 'Ask what each tool contributes',
        rows: [
          {
            kind: 'games',
            line: 'Find the matching game',
            body: 'Check the edition, platform and included languages. A patch can have its own release number.',
          },
          {
            kind: 'mcp',
            line: 'Inspect available tools',
            body: 'An assistant can use a host to inspect a catalogue entry if the host exposes that tool.',
          },
          { kind: 'skills', line: 'Read the task guide', body: 'Instructions can explain which release to look up and where to stop if evidence is missing.' },
          { kind: 'apis', line: 'Inspect a contract', body: 'A client and the API it calls can have different release histories. Check both before changing versions.' },
        ],
      },
      people: {
        label: 'Credits',
        headline: 'Find the people behind the translation',
        lead: 'A translator can work on several games and a novel. Follow the credit and check its source before assuming that two names belong to the same person.',
      },
      statement: {
        text: 'The same translator can connect two works.',
        sub: 'A patch still belongs to a particular release.',
      },
      closing: 'Start your next check with the exact edition.',
    },
  },
} satisfies MiniSite<SoftwareStrings>;

export default site;
