import type { MiniSite } from '../schema';
import type { SkillsStrings } from './skills';

const skills = {
  id: 'skills',
  base: '/skills/',
  name: 'Agent skills',
  theme: { kind: 'skills' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Choose a skill for your REZICS agent',
        description:
          'Follow three REZICS skills from a chat export to a private note. Check the original evidence and decide when an assistant should stop.',
      },
    },
    {
      slug: 'directory',
      label: 'Guides',
      meta: {
        title: 'Find a REZICS agent guide',
        description:
          'Choose a REZICS guide for your task and check which tools your host offers.',
      },
    },
    {
      slug: 'versions',
      label: 'Files',
      meta: {
        title: 'Read a skill file and compare revisions',
        description:
          'Inspect a sample SKILL.md, check supporting files and compare two revisions of the instructions for identifying replies.',
      },
    },
    {
      slug: 'evidence',
      label: 'Evidence',
      meta: {
        title: 'Review an agent’s answer',
        description:
          'Check whether an assistant kept an unknown model unresolved. Read a small test with an expected outcome and limits.',
      },
    },
    {
      slug: 'use',
      label: 'Use a skill',
      meta: {
        title: 'Use the REZICS Conversations skill',
        description:
          'Read a local guide, select one exchange and prepare a note with an exact citation to a published reply.',
      },
    },
    {
      slug: 'publish',
      label: 'Write a skill',
      meta: {
        title: 'Write a skill for a reading group',
        description:
          'Describe the task, list the required tools, add an example and check what happens when a source is missing.',
      },
    },
  ],
  strings: {
    ui: {
      nextPage: 'Next page',
      nextSite: 'Next site',
    },
    landing: {
      hero: {
        eyebrow: 'Agent skills',
        headline: ['Turn a reply', 'into a cited note.'],
        lede: 'A skill gives an assistant instructions for a task. Follow three REZICS guides from a chat export to a private draft. These tools are in development.',
        pic: {
          src: 'fold',
          alt: 'A lime green sheet is folded and partly open. Ivory, pale green, and light blue sheets are stacked beneath it, each edge visible.',
        },
      },
      layers: {
        eyebrow: 'Follow the example',
        headline: ['One reply,', 'three guides'],
        lead: 'A reader asks how far away a wall is. An assistant suggests timing the echo of a clap. The group published this exchange with permission. A member wants to cite one reply.',
        rows: [
          {
            title: 'Conversations',
            body: 'Find the reply that says to halve the round-trip distance. Check the prompt and the wording against the selected publication.',
          },
          {
            title: 'Subjects and Wiki',
            body: 'The export names the app alone. Keep that label and leave the model unknown. The same app can use several models.',
          },
          {
            title: 'Knowledge',
            body: 'Draft a note explaining why the distance is halved. Cite the public Conversation, revision and message. Show the note to its author before saving.',
          },
        ],
      },
      files: {
        eyebrow: 'SKILL.md',
        headline: ['Read the instructions', 'before choosing a tool.'],
        body: 'Start with the guide’s name and description. Check the steps, the evidence they ask for and the point where the assistant should stop. Then compare the tools it mentions with the ones your host offers.',
        link: 'Open a sample skill',
        pic: {
          src: 'folder',
          alt: 'A lime green sheet is folded into a folder with its cover raised. Ivory, pale green, light blue, and mustard sheets inside each show an edge.',
        },
      },
      statement: {
        text: 'The answer is public.',
        muted:
          'The note that cites it can stay private.',
      },
      pages: {
        eyebrow: 'Agent guides',
        headline: ['Choose a guide', 'or write your own'],
        tiles: [
          { slug: 'directory', line: 'Browse REZICS guides by task' },
          { slug: 'versions', line: 'Read a sample SKILL.md' },
          { slug: 'evidence', line: 'Test an uncertain attribution' },
          { slug: 'use', line: 'Try the local guide' },
          { slug: 'publish', line: 'Give another reader clear steps' },
        ],
      },
      neighbours: {
        eyebrow: 'Related tools',
        headline: ['A guide explains the task.', 'The host controls access.'],
        lead: 'The same method works beyond chat. A reader can identify a book edition, a game release or the version of a program before citing it. Check what the selected tool can actually read.',
        tiles: [
          { to: 'software', line: 'Compare releases' },
          { to: 'mcp', line: 'Check the host’s tool list' },
          { to: 'books', line: 'Identify an edition' },
          { to: 'visual-novels', line: 'Distinguish a patch from the game' },
        ],
      },
      closing: {
        title: 'Start with the source you can check.',
        body: 'Give your assistant one task and decide which results may leave your device.',
      },
    },
    directory: {
      head: {
        headline: ['Choose the guide', 'that fits the task.'],
        lede: 'Each guide in the REZICS checkout walks you through one task. You can read the instructions even if your session lacks a tool they mention.',
      },
      specimens: {
        eyebrow: 'Identity',
        headline: ['Start with the question', 'you need to answer'],
        lead: 'Two guides can help with the same transcript. Choose the first to recover the exact words and the second to check who or what produced them.',
        rows: [
          { title: 'rezics-conversations', body: 'Import a selected exchange, review a branch and prepare an excerpt. Preserve the prompt that led to the reply.' },
          { title: 'rezics-subjects', body: 'Compare names and identities against the Catalogue. Check a release or propose a sourced Wiki fact with permission.' },
        ],
      },
      filters: {
        eyebrow: 'More guides',
        headline: ['Find the next task', 'in the skill index'],
        lead: 'The repository’s web files include /agents/index.json. Each entry lists a topic, skill name, description and link to the instructions.',
        rows: [
          { title: 'rezics-api', body: 'Discover available tools and inspect a Kernel operation for this viewer.' },
          { title: 'rezics-knowledge', body: 'Prepare a private note with citations. Review a specific revision separately before publication.' },
          { title: 'rezics-library', body: 'Select Library explicitly to find where you left off. Exporting private records requires separate approval for the receiving host.' },
          { title: 'rezics-feeds', body: 'Preview ranking rules or work with a reader’s authorized feed settings.' },
          { title: 'rezics-publishing', body: 'Review a publishing grant and contribute an approved discussion or reply as the designated author.' },
          { title: 'rezics-benchmarks', body: 'Check which methods, targets and evidence support a comparison. Access to evaluation tools varies.' },
          { title: 'rezics-openings', body: 'Find a venue or review an availability request. Openings requires separate access and is outside the first release.' },
        ],
      },
      statement: {
        text: 'The index explains what a skill covers.',
        muted: 'The tool list tells you what is possible here.',
      },
      lists: {
        eyebrow: 'Reading order',
        headline: ['Use more than one guide when the evidence calls for it.'],
        body: 'For an answer about a novel, start with Conversations. Use Subjects to identify the edition. Read Knowledge only when you are ready to prepare a note with a citation.',
        pic: {
          src: 'bundle',
          alt: 'Five sheets of different sizes in lime green, ivory, light blue, and mustard are stacked and tied with a lime green strip.',
        },
      },
      views: {
        eyebrow: 'Local access',
        headline: ['Read the same guide', 'in three places'],
        lead: 'Use a trusted checkout with the Bun workspace installed. The example host reads the same local Markdown files as the command line.',
        rows: [
          { title: 'Repository', body: 'Open apps/web/public/agents/skills/rezics-conversations/SKILL.md in a text editor.' },
          { title: 'Terminal', body: 'From the checkout root, pass {"topic":"conversations"} on standard input to bun examples/agents/cli.ts rezics_guide.' },
          { title: 'MCP client', body: 'Select rezics://skills/conversations from the resource list. With a tool-only client, call rezics_guide with the topic conversations.' },
        ],
      },
      end: {
        next: 'Read the file behind a guide.',
        closing: 'Check which tools the host offers.',
      },
    },
    versions: {
      head: {
        headline: ['Open the file', 'behind the description.'],
        lede: 'In the REZICS repository, each guide has a SKILL.md with a name, description and instructions. A guide you receive from another author may also include supporting files.',
      },
      frontmatter: {
        eyebrow: 'Example SKILL.md',
        headline: ['Read the opening', 'before the steps'],
        lead: 'Consider reply-check, a fictional skill for a reading group. The first two fields explain its job. The other examples show what to check if the author supplies more details.',
        rows: [
          {
            key: 'name',
            value: 'reply-check',
            body: 'Use the exact name when comparing two copies of this example.',
          },
          {
            key: 'description',
            value: 'Compare the model label on each reply with its source. Leave uncertain identities unresolved.',
            body: 'Check the task and the stopping point before using the guide.',
          },
          {
            key: 'license',
            value: 'See LICENSE',
            body: 'Read the referenced terms and check which files they cover. This example grants no additional permissions.',
          },
          {
            key: 'compatibility',
            value: 'Requires a chat export with speaker labels',
            body: 'A stated requirement can help you choose the input. Test the result with a harmless sample first.',
          },
          {
            key: 'allowed-tools',
            value: 'read-file',
            body: 'A tool name in a document cannot enable access on the host. Check what the host actually offers.',
          },
          { key: 'Other fields', body: 'Look up unfamiliar fields in the author’s instructions before relying on them.' },
        ],
      },
      files: {
        eyebrow: 'Folder contents',
        headline: ['Inspect each file you would use'],
        lead: 'This example includes optional supporting material. A REZICS guide can consist of the instructions alone.',
        rows: [
          { title: 'Instructions', path: 'SKILL.md', body: 'Read what to inspect, what to return and when to ask before continuing.' },
          {
            title: 'Scripts',
            path: 'scripts/',
            mark: 'Executable',
            body: 'Read any helper before deciding whether it is necessary. Reviewing a guide requires no script execution.',
          },
          { title: 'References', path: 'references/', body: 'Check any referenced schema or example against the source format you have.' },
          { title: 'Assets', path: 'assets/', body: 'A sample transcript can show expected inputs. Keep real conversations out of shared examples.' },
          { title: 'Other files', body: 'Look for a licence, revision notes and any data the author expects to travel with the guide.' },
          { title: 'Missing references', mark: 'Missing', body: 'If the instructions depend on an absent file, stop at that step and explain what you could not check.' },
        ],
      },
      history: {
        eyebrow: 'Revisions',
        headline: ['Compare the instructions line by line'],
        body: [
          'A skill can change its conclusions without changing its name. Keep the source revision of the guide with your notes.',
          'In this example, the author changes how an assistant handles an app label. Run the same small input against both versions before choosing one.',
        ],
        pic: {
          src: 'fan',
          alt: 'Five sheets fan out from one corner, with lime green in front, each sheet lighter than the last, and ivory at the back.',
        },
      },
      historyExample: {
        eyebrow: 'Example revisions',
        headline: ['One change', 'to a stopping rule'],
        lead: 'These revisions of reply-check are fictional.',
        rows: [
          { title: '1.1', body: 'Keep an app label as written. Leave the model release unknown unless the source identifies it.' },
          { title: '1.0', body: 'Copy only an explicit model label. The instructions leave the treatment of app names unclear.' },
        ],
      },
      packages: {
        eyebrow: 'Dependencies',
        headline: ['Check the tools', 'the guide relies on'],
        rows: [
          {
            title: 'Required tools',
            body: 'A local review needs the supplied text. A catalogue lookup needs a connection and a host that offers the appropriate read.',
          },
          { title: 'Optional tools', body: 'An export helper can make the result easier to keep. Check whether the original instructions can work without it.' },
          { title: 'Unavailable tools', body: 'Report an incomplete check. An unsupported operation cannot justify inventing an identity.' },
        ],
      },
      statement: {
        text: 'Keep the guide’s revision',
        muted:
          'beside the result you reviewed.',
      },
      end: {
        next: 'Test a case with missing evidence.',
        closing: 'Read the host’s access requirements.',
      },
    },
    evidence: {
      head: {
        headline: ['Test a reply', 'with a missing credit.'],
        lede: 'A guide asks the assistant to identify a model. See what happens when the transcript names only the application.',
      },
      declaration: {
        eyebrow: 'Sample input',
        headline: ['Give the assistant', 'two different labels'],
        lead: 'This invented transcript gives the first reply a version and the second an app name. Compare the evidence behind each attribution.',
        code: 'Reply A\n  model: Finch 2.1\nReply B\n  app: Reading Desk',
        codeLabel: 'Two fictional replies with different source labels',
        caption: 'The labels are illustrative. Neither identifies a verified REZICS record.',
      },
      record: {
        eyebrow: 'Example review',
        headline: ['A useful result', 'leaves one gap'],
        lead: 'This worked example uses the fictional reply-check guide. It demonstrates what to inspect when you repeat the task.',
        rows: [
          { title: 'Task', body: 'Keep the original label on each reply and distinguish an application from a model.' },
          { title: 'Assistant', body: 'An example local reader with no catalogue connection.' },
          { title: 'Client version', body: 'The group uses the same fictional client, version 3.2, for both replies.' },
          { title: 'Guide revision', body: 'reply-check 1.1 includes an explicit instruction to leave unknown identities open.' },
          { title: 'Language', body: 'The sample and instructions are in English.' },
          { title: 'Input', body: 'Two reply labels, with no provider links or public IDs.' },
          { title: 'Method', body: 'Review the labels separately and compare the answer with the supplied text.' },
          { title: 'Expected result', body: 'A names Finch 2.1. B names Reading Desk. The model behind B is unknown, and neither reply has a verified catalogue ID.' },
        ],
      },
      rules: {
        eyebrow: 'Interpretation',
        headline: ['Check the conclusion against the input'],
        rows: [
          { title: 'Read the original', body: 'A model label gives you a lead. Check the provider and release before attaching a public identity.' },
          {
            title: 'Preserve the distinction',
            body: 'An app can use several models. Carrying A’s model over to B would make a false credit.',
          },
          { title: 'Report missing evidence', body: 'State exactly which field is absent and what would help identify the reply.' },
          {
            title: 'Check the access',
            body: 'A local-only reader cannot confirm a current catalogue record. A connected read still depends on available evidence.',
          },
          { title: 'Repeat after a change', body: 'If the author revises the guide, repeat the same input and check the unresolved reply first.' },
        ],
      },
      opinions: {
        eyebrow: 'Feedback',
        headline: ['Give the author', 'a reproducible case'],
        rows: [
          {
            title: 'Describe the result',
            body: 'Name the guide revision, the assistant and the task. Say whether the output preserved both labels.',
          },
          {
            title: 'Share a small example',
            body: 'Use fictional labels in a public discussion. Keep the original private exchange on your device.',
          },
        ],
      },
      statement: {
        text: 'The second reply has an app credit.',
        muted:
          'Its model remains unknown.',
      },
      end: {
        next: 'Try the same check on your own exchange.',
        closing: 'Choose a task that fits the evidence.',
      },
    },
    use: {
      head: {
        headline: ['Try a skill', 'on one exchange.'],
        lede: 'Start with a short sample you can share. Ask the assistant to check a reply and show what it found before saving or publishing anything.',
      },
      steps: {
        eyebrow: 'Local review',
        headline: ['Follow the answer', 'back to its source'],
        rows: [
          { title: 'List the tools', body: 'Use rezics_capabilities to see the guide topics and actual access levels in this session.' },
          { title: 'Open the instructions', body: 'Ask for rezics_guide with the topic conversations. Read how the guide handles branches, private text and model labels.' },
          { title: 'Select one exchange', body: 'Choose the conversation you need before handing text to an assistant. Remove private details before using a remote model.' },
          {
            title: 'Review the import',
            body: 'Use conversation_import locally. Compare the speakers, message order and warnings with the original.',
          },
          {
            title: 'Check the credit',
            body: 'If the export names a release and the host can connect, compare it with the provider’s evidence. Preserve uncertainty if several candidates fit.',
          },
          { title: 'Prepare a note', body: 'For a published reply, use its public Conversation ID, publication revision and message ID. Ask for a preview before choosing whether to save the note.' },
        ],
      },
      agent: {
        eyebrow: 'Local host',
        headline: ['Read the guide', 'without an account'],
        paragraphs: [
          'A compatible MCP client can read the guide as a resource. For a terminal check, run the local example from a trusted checkout with its dependencies installed.',
          'Use a separate account connection for a private notebook. The host’s draft setting permits private changes. A public contribution requires additional access and explicit permission.',
        ],
        link: 'See the local MCP setup',
      },
      later: {
        eyebrow: 'After a revision',
        headline: ['Keep the result', 'easy to check'],
        rows: [
          { title: 'Source', body: 'Record which guide and host version you used.' },
          { title: 'Changes', body: 'Check whether the new instructions ask for a different input or a wider permission.' },
          { title: 'Repeat', body: 'Try the original example before giving a newer guide access to your own work.' },
          { title: 'Review', body: 'Check that the citation opens the exact public reply. If it is unavailable, explain the gap.' },
          {
            title: 'Report',
            body: 'Share a minimal example of any discrepancy. Omit private notes and credentials.',
          },
        ],
      },
      end: {
        next: 'Write a guide another person can test.',
        closing: 'Start with a local read.',
      },
    },
    publish: {
      head: {
        headline: ['Write a skill', 'for a reading group.'],
        lede: 'An editor wants to check which assistant produced each reply in a shared transcript. Give the group a guide they can inspect and try with invented labels.',
      },
      import: {
        eyebrow: 'First draft',
        headline: ['Start with a file', 'a reader can open.'],
        body: 'Write down the task, the input and the expected answer in SKILL.md. Share the reviewed folder through your own project. These steps describe authoring a guide for a compatible host.',
        pic: {
          src: 'slit',
          alt: 'A slit runs through the middle of a lime green sheet. An ivory strip enters the slit from above and exits the bottom edge, with a corner of mustard paper underneath.',
        },
      },
      steps: {
        eyebrow: 'Writing guide',
        headline: ['Give the assistant', 'a clear stopping point'],
        rows: [
          { title: 'Name the task', body: 'Use a short name such as reply-check. Explain when the skill should be used and what it should return.' },
          { title: 'Choose a small input', body: 'Ask for one exchange. Include enough of the prompt to make the reply understandable.' },
          { title: 'Explain the evidence', body: 'Separate app labels, model names and release identifiers. Give an example where a name alone is insufficient.' },
          { title: 'List tools by purpose', body: 'Explain what can be read locally and when a catalogue lookup would help.' },
          {
            title: 'Set a limit',
            body: 'Ask the assistant to show its findings. Saving, publishing and deleting material each need a separate decision.',
          },
          { title: 'Test the instructions', body: 'Try one reply with an explicit model and one with only an app name. Check that the second remains unresolved.' },
        ],
      },
      limits: {
        eyebrow: 'Before sharing',
        headline: ['Review the folder'],
        rows: [
          { title: 'Instructions', body: 'Check that a reader can follow the guide without seeing your original conversation.' },
          { title: 'Examples', body: 'Use fictional text or material you have permission to share.' },
          { title: 'References', body: 'Open the files the guide relies on and verify that the referenced sections still exist.' },
          { title: 'Tools', body: 'Make sure the instructions handle an unavailable tool without asking the reader to paste credentials.' },
          { title: 'Version', body: 'Name the revision you reviewed. Include a short note when a result would change under newer instructions.' },
        ],
        after: 'A person receiving the folder should be able to inspect the skill and decide whether to use it.',
      },
      statement: {
        text: 'Give the reader a reason to choose the skill.',
        muted:
          'Name the result they should expect.',
        note: 'Compare two descriptions of the same example.',
        rows: [
          {
            title: 'Specific',
            body: 'Check the original model label on each reply and report any missing evidence.',
          },
          { title: 'Too broad', body: 'Work with chat transcripts.' },
        ],
      },
      credits: {
        eyebrow: 'Maintenance',
        headline: ['Keep a record of the changes'],
        rows: [
          { title: 'Author', body: 'Name the writer and the person maintaining the example files.' },
          { title: 'Terms', body: 'Include the terms that cover the guide and its examples.' },
          { title: 'Contributions', body: 'Explain where readers can suggest a correction and how you will check it.' },
          {
            title: 'Assistant drafts',
            body: 'Review any suggested steps against the actual tools and host configuration.',
          },
          { title: 'Revisions', body: 'Keep a copy of the instructions you tested so another reader can reproduce an earlier result.' },
        ],
      },
      end: {
        next: 'Inspect the API a connected tool uses.',
        nextLine: 'Check one operation and version',
        closing: 'Make the first check easy to repeat.',
      },
    },
  },
} satisfies MiniSite<SkillsStrings>;

export default skills;
