import type { MiniSite } from '../schema';
import type { McpStrings } from './mcp';

const strings: McpStrings = {
  next: { page: 'Next page', site: 'Next site' },

  pictures: {
    hero: 'Several ochre sheets are linked by paper cord through round holes, with a pale blue and a light green sheet attached.',
    records: 'An ochre sheet has blank paper tags tied through its edge holes, with one hole left empty.',
    identity: 'One sheet is divided into four slightly separated panels: two ochre, one deep teal, and one pale blue.',
    versions: 'Five equal sheets form a row, from dark to light, ending with a white sheet.',
    zone: 'An ochre sheet is folded into a small freestanding screen, with several small paper pieces beside it.',
  },

  pageLines: {
    directory: 'Find the tools in this session',
    evidence: 'Read a sample task report',
    versions: 'Compare two host configurations',
    community: 'Share a reproducible example',
    maintainers: 'Document a change in access',
  },

  landing: {
    hero: {
      label: 'Model Context Protocol',
      headline: 'Check your assistant’s tools.',
      lede: 'A local assistant can read a chat export. Connect it to REZICS to check who made the model. See which tools each setup offers in development.',
    },
    record: {
      label: 'Compare access',
      headline: 'From a local chat to a model credit',
      body: 'Imagine two answers to the same question. Your export gives a model version for one and only the app name for the other. Ask the assistant to check both without saving anything.',
      fields: [
        { title: 'Read the export', body: 'Use conversation_import on one selected exchange. Preserve the speaker names and any recorded model labels. A local tool can still send its output to the model through the client.' },
        { title: 'Inspect this session', body: 'Call rezics_capabilities to see the guides, tools and access levels offered by the host.' },
        { title: 'Look up the release', body: 'On a connected host, use subject_search and subject_inspect to compare the recorded version and developer with the catalogue.' },
        { title: 'Leave a gap', body: 'If the second reply only names the app, preserve that name and leave the model unknown.' },
        { title: 'Stop before saving', body: 'Show the findings to the reader. Saving a note needs a private destination and draft access. Publication needs its own approval.' },
      ],
      link: 'Read an example task report',
    },
    statement: {
      text: 'The same app can use several models.',
      sub: 'Only one reply here carries a version.',
    },
    pages: {
      label: 'MCP guide',
      headline: 'Check the host, then the result',
    },
    neighbours: {
      label: 'Behind the tools',
      headline: 'Follow the request',
      body: 'The host decides which tools to offer. A guide describes how to use them, and the connected service checks the request.',
      tiles: [
        { kind: 'software', line: 'Compare client releases' },
        { kind: 'apis', line: 'Inspect a Kernel operation' },
        { kind: 'skills', line: 'Read the Conversations guide' },
      ],
      developers: { name: 'Developers', line: 'Set up the local host with Bun', href: '/developers/mcp-server/' },
    },
    closing: {
      title: 'Give an assistant only the access it needs.',
      body: 'Start with a local task and review the result before connecting a notebook or authorizing publication.',
    },
  },

  directory: {
    hero: {
      headline: 'Find the tools in this session.',
      lede: 'Two people can run the same code and see different tools. Check the host’s settings and the current session before treating a missing tool as a software fault.',
    },
    records: {
      label: 'Setup',
      headline: 'Identify what your client started',
      body: 'The REZICS example uses a local process. It can serve guides from a checkout and connect to a separate installation when the operator configures one.',
      items: [
        { title: 'Source', body: 'Start with a trusted REZICS checkout and its Bun workspace dependencies. Record the revision so a colleague can inspect the same code.' },
        { title: 'Command', body: 'Use bun with arguments ["examples/agents/cli.ts","mcp"] and the checkout root as the working directory.' },
        { title: 'Connection', body: 'With no Kernel origin, the process can work locally. The operator can supply REZICS_ORIGIN to enable connected reads.' },
        { title: 'Tool list', body: 'Ask the client to list tools for this session. A listed tool has an input schema. A guide can describe additional tools.' },
      ],
    },
    filters: {
      label: 'Discovery',
      headline: 'Choose the right kind of help',
      body: 'A compatible client can read instructions as a resource or request them through a tool. Check which option your client supports.',
      rows: [
        { title: 'tools/list', body: 'Read the names and input schemas the host offers.' },
        { title: 'rezics_capabilities', body: 'Call with an empty object to see access levels and guide topics.' },
        { title: 'resources/list', body: 'Find the available guide URIs and choose one for resources/read.' },
        { title: 'rezics_guide', body: 'For a tool-only client, use the topic conversations to retrieve the guide for chat imports.' },
      ],
      caption: 'A local guide remains readable even if the host omits the corresponding tools. ',
      note: 'Check the tool list again before acting.',
    },
    traversal: {
      label: 'Access',
      headline: 'Choose the smallest useful connection',
      facts: [
        { title: 'Local only', body: 'Prepare an excerpt or read the guide without configuring an account or service.' },
        { title: 'Connected read', body: 'Use the installation’s Kernel origin to inspect a public Subject. Private reads need the selected account and its token in the host.' },
        { title: 'Changes', body: 'Only enable draft or publish access when the task needs it. Review the destination and exact change before sending anything.' },
      ],
    },
    parts: {
      label: 'Project notes',
      headline: 'Leave a trail another reader can follow',
      body: 'When comparing two reports about a server, start with these questions. They help distinguish a different project from a different configuration of the same code.',
      notes: {
        identity: 'Confirm the source repository and host command.',
        editions: 'Compare the exact revisions used in each run.',
        specs: 'Read the input schema for the tool being tested.',
        credits: 'Identify who maintains the host and who configured this session.',
        ratings: 'Check what the reviewer was trying to accomplish.',
        discussion: 'Find the original report and any later correction.',
        lists: 'Keep the client, host and guide together in the project notes.',
        follow: 'Revisit the maintainer’s release notes when a tool changes.',
      },
    },
    statement: {
      text: 'The guide can name a useful tool.',
      sub: 'The session tells you whether you can call it.',
      note: 'A host may limit its list by topic. The connected service can also refuse access to a specific record.',
    },
    next: 'Read a sample report from one local session.',
    closing: 'Check what your own session offers.',
  },

  evidence: {
    hero: {
      headline: 'Describe the task that succeeded.',
      lede: 'An assistant imported two answers and retained their speaker labels. What could another reader safely conclude about that result?',
    },
    specimen: {
      label: 'Illustrative report',
      headline: 'One exchange, read locally',
      fields: {
        server: { label: 'Server', value: 'REZICS example host', note: 'The tester ran a local checkout with the Conversations tools enabled.' },
        client: { label: 'Client', value: 'Example editor 3.2', note: 'This fictional client communicated over standard input and output.' },
        task: { label: 'Task', value: 'Import a chat with two replies', note: 'The tester supplied a short sample with two speaker labels.' },
        language: { label: 'Language', value: 'English', note: 'The test covered only the labels in this sample.' },
        result: { label: 'Result', value: 'Imported', note: 'The reader could distinguish the two replies.' },
        date: { label: 'Date', value: '2026/10/12', note: 'A later version needs a new check.' },
        submitter: { label: 'Tester', value: 'A reading club member', note: 'The member checked the imported message order against the sample.' },
        review: { label: 'Review', value: 'Local only', note: 'The member stopped before saving anything.' },
      },
      caption: 'Fictional test report. The date and client illustrate one setup. It establishes no compatibility guarantee.',
    },
    compare: {
      label: 'Scope',
      headline: 'Separate what happened from what remains open',
      says: {
        heading: 'Observed in this example',
        items: [
          'The client started the local host.',
          'The session offered conversation_import.',
          'The import preserved both speaker labels.',
          'The reader checked the order against the sample.',
        ],
      },
      not: {
        heading: 'Still unknown',
        items: [
          'Whether a different export format would work.',
          'Which model generated either reply.',
          'Whether a connected service would accept a draft.',
          'How a second client would display the result.',
        ],
      },
    },
    states: {
      label: 'Results',
      headline: 'Interpret a second report',
      body: 'A second tester may arrive at a different answer. Keep both setups visible while you compare the evidence.',
      names: { ok: 'Completed', fail: 'Failed', disputed: 'Disputed', none: 'Untested' },
      items: {
        ok: 'The tester saw the expected speakers in the right order.',
        fail: 'The same check returned an error or a different result. Keep the original steps for another attempt.',
        disputed: 'Two accounts disagree. Compare the export, client, host revision and tools before drawing a conclusion.',
        none: 'No one supplied a result for this setup. A claim in a guide cannot fill the gap.',
      },
    },
    statement: {
      text: 'Importing a chat preserves what it says.',
      sub: 'Attributing an answer takes more evidence.',
    },
    layers: {
      label: 'Sources',
      headline: 'Follow each claim to the right source',
      chapters: [
        { title: 'Guide', body: 'The Conversations skill describes accepted inputs and how to review an import.' },
        { title: 'Tool list', body: 'The client shows whether this host offers the import tool.' },
        { title: 'Result', body: 'The returned conversation, speakers and warnings show what the tool read from the sample.' },
        { title: 'Review', body: 'Compare the returned text with the original before relying on a speaker or model label.' },
      ],
    },
    client: {
      label: 'Repeat the check',
      headline: 'Start with a small sample',
      body: [
        'Choose the same client and host revision. Use a short exchange you can share and remove personal details before involving a remote model.',
        'If your outcome differs, record which step changed and which input produced the result. Leave credentials and private transcripts out of any report.',
      ],
    },
    next: 'See what changes when the host connects.',
    closing: 'Keep the source with your conclusion.',
  },

  versions: {
    hero: {
      headline: 'Compare two tool lists.',
      lede: 'A missing tool can mean that the client started a different version. It can also mean that someone changed the host’s access. Test one change at a time.',
    },
    start: {
      label: 'Configuration',
      headline: 'Hold the software version steady',
      body: 'Start the same REZICS checkout twice. Leave the first host local. Give the second a Kernel origin and read access, with no account. Keep the default topics in both sessions.',
      note: 'The comparison below shows selected tool names in the development example. It makes no network requests.',
    },
    diff: {
      label: 'Tools',
      headline: 'What changes when you connect',
      body: 'Both hosts can import a local chat. Only the connected host offers the public Subject lookup.',
      columns: ['Tool', 'Local', 'Connected'],
      rows: [
        { tool: 'rezics_guide', before: 'Listed', after: 'Listed' },
        { tool: 'conversation_import', before: 'Listed', after: 'Listed' },
        { tool: 'subject_search', before: 'Absent', after: 'Listed' },
        { tool: 'subject_inspect', before: 'Absent', after: 'Listed' },
        { tool: 'knowledge_create', before: 'Absent', after: 'Absent' },
      ],
      consequence: 'Neither configuration can save a private note. That needs a connected account and a separate grant for draft changes.',
      caption: 'Selected tools in the REZICS example. Both hosts use the same checkout, default topics and no account. Only the second has a Kernel connection.',
    },
    ledger: {
      label: 'Revisions',
      headline: 'Now compare two versions of the software',
      body: 'Return to the same configuration on both sides. If the tools differ, inspect the following details before changing your workflow.',
      rows: [
        { title: 'Checkout', body: 'Record the source repository and exact revision installed on each machine.' },
        { title: 'Client', body: 'Note the application, build and selected working directory.' },
        { title: 'Host settings', body: 'Record the topics and access level. Leave account details, private origins and tokens out of shared reports.' },
        { title: 'Transport', body: 'The example host speaks JSON-RPC over standard input and output. Confirm that the client can start it.' },
        { title: 'Guide', body: 'Check whether the instructions came from the same checkout as the running tool.' },
        { title: 'Input schema', body: 'Read the required fields again. A tool can keep its name while changing the input it accepts.' },
      ],
    },
    follow: {
      label: 'Retest',
      headline: 'Repeat one task',
      body: 'Use a short synthetic transcript and keep a record of what each version returned.',
      levels: [
        { title: 'Import', body: 'Compare the number of messages, their order and any warnings.' },
        { title: 'Selection', body: 'Check which replies survive the chosen excerpt and how the output identifies them.' },
        { title: 'Attribution', body: 'Look for original model labels. Report any unresolved identities without guessing.' },
        { title: 'Export', body: 'Open the resulting local file and check whether the text you wanted to keep is there.' },
      ],
      channels: 'A successful local export tells you nothing about permission to upload a draft.',
    },
    statement: {
      text: 'Hold access steady when comparing versions.',
      sub: 'Hold the version steady when comparing access.',
      note: 'Include both details in a report so another reader can repeat your check.',
    },
    next: 'Share a case another reader can repeat.',
    closing: 'Read the agent setup before changing access.',
  },

  community: {
    hero: {
      headline: 'Share the smallest useful example.',
      lede: 'Two reading groups disagree about a chat import. One used a pasted conversation and the other an exported file. A short public example can explain the difference.',
    },
    score: {
      label: 'Review',
      headline: 'Explain what your group tried',
      items: [
        { title: 'Question', body: 'Could a new member keep two alternative replies separate?' },
        { title: 'Input', body: 'Name the format and describe the message structure. A private chat should stay out of the post.' },
        { title: 'Versions', body: 'Record the client version and exact host revision. Include the tool name and access level.' },
        { title: 'Result', body: 'Describe what the group expected and what appeared instead. Include warnings if they contain no private details.' },
        { title: 'Audience', body: 'Name the readers for whom the difference matters. An archivist may need details a casual reader would skip.' },
      ],
      note: 'This is an example question for a group review.',
    },
    discussion: {
      label: 'Discussion',
      headline: 'Keep the disagreement reproducible',
      body: 'Post a small invented exchange with the same message structure. Invite someone using the other client to repeat the check and describe the result.',
      agents: 'A bot with its own account has a named operator and its own permissions. A person using an assistant in a session still decides what to share.',
    },
    list: {
      label: 'Project list',
      headline: 'Keep the tools together',
      body: 'In a reading guide, name the purpose of each component so a new member can tell where a difference might come from.',
      title: 'Reviewing a short exchange',
      items: [
        { kind: 'mcp', name: 'REZICS host', note: 'Runs the local import.' },
        { kind: 'skills', name: 'Conversations guide', note: 'Explains how to select a reply.' },
        { kind: 'apis', name: 'Kernel API', note: 'Can supply public model records when connected.' },
        { kind: 'software', name: 'Editor', note: 'Shows the imported text to the reviewer.' },
      ],
      caption: 'Illustrative project list for a reading group.',
    },
    zone: {
      label: 'Zone',
      headline: 'Write a short guide for newcomers',
      body: 'A club can explain its setup in a Zone and link to a Realm for discussion. The Realm controls who can join or reply.',
      routes: 'Start with a welcome page, the sample exchange and a page of known differences between clients.',
    },
    next: 'Write the setup guide for your own host.',
    closing: 'Check the access behind each reported result.',
  },

  maintainers: {
    hero: {
      headline: 'Explain what your server offers.',
      lede: 'A newcomer should be able to start the host, find a harmless example and understand what would change if they connected an account.',
    },
    steps: {
      label: 'Setup guide',
      headline: 'Write the first four steps',
      items: [
        { title: 'Name the source', body: 'Identify the repository, supported version and working directory. Mention which dependencies must already be installed.' },
        { title: 'Show a local read', body: 'Give one example with no account. In the REZICS host, a reader can start by listing the local guides.' },
        { title: 'Describe the connection', body: 'Explain what a service origin enables and which tasks require an account. Keep private configuration in the host.' },
        { title: 'Show a stopping point', body: 'Explain how to check a result and finish without saving, publishing or discarding anything.' },
      ],
    },
    rules: {
      label: 'Review',
      headline: 'Draw a line around the evidence',
      can: {
        heading: 'Include',
        items: ['A small synthetic input with an expected result.', 'The client, host revision and topic settings you tried.', 'A note about any remaining uncertainty.'],
      },
      cannot: {
        heading: 'Leave out',
        items: ['Credentials and private source material.', 'Compatibility claims for untested clients.', 'Instructions that treat a tool’s presence as permission to publish.'],
      },
    },
    licence: {
      label: 'Licences',
      headline: 'Keep terms with the right files',
      body: 'A host can bundle guides and depend on separately maintained code. Identify the terms for the components you actually distribute.',
      rows: [
        { title: 'Licence', body: 'Link to the original terms and their version.' },
        { title: 'Publisher', body: 'Identify who supplied the file or declaration.' },
        { title: 'Date', body: 'Note the release or date you checked.' },
        { title: 'Scope', body: 'List the files and versions covered by the declaration.' },
        { title: 'Evidence', body: 'Make the record traceable to the release and its source.' },
      ],
    },
    agent: {
      text: 'An assistant can help reproduce a report.',
      sub: 'You decide what leaves the machine.',
      note: 'Review the exact example and the public destination. A local tool may return text that a remote model can see.',
      link: 'Set up the REZICS host',
      href: '/developers/mcp-server/',
    },
    next: {
      headline: 'Check the guide the assistant reads next.',
      lines: {
        skills: 'Inspect a skill and its instructions',
        apis: 'Find the installed contract',
        software: 'Compare client releases',
      },
    },
    closing: 'Let a new reader start with a local task.',
  },
};

export default {
  id: 'mcp',
  base: '/mcp/',
  name: 'MCP',
  theme: { kind: 'mcp' },
  next: 'skills',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Check what a REZICS MCP session can do',
        description:
          'See how the local Model Context Protocol host can review a conversation and what changes when it connects to the Catalogue.',
      },
    },
    {
      slug: 'directory',
      label: 'Setup',
      meta: {
        title: 'Find the tools in a local MCP session',
        description:
          'Start the REZICS example host, inspect the available tools and read a guide before deciding whether a connection is needed.',
      },
    },
    {
      slug: 'evidence',
      label: 'Evidence',
      meta: {
        title: 'Read an example MCP task report',
        description:
          'Check the client, input and result of a fictional local import. Separate a successful read from an unresolved model identity.',
      },
    },
    {
      slug: 'versions',
      label: 'Versions',
      meta: {
        title: 'Compare MCP tools by access and revision',
        description:
          'Compare local and connected tool lists in the same REZICS checkout. Learn how to isolate a configuration or version change.',
      },
    },
    {
      slug: 'community',
      label: 'Community',
      meta: {
        title: 'Discuss an MCP result',
        description:
          'Share a small example that another reading group can repeat without access to a private transcript.',
      },
    },
    {
      slug: 'maintainers',
      label: 'Maintainers',
      meta: {
        title: 'Document an MCP server',
        description:
          'Explain setup, access levels and licences with a reproducible example that a new user can try locally.',
      },
    },
  ],
  strings,
} satisfies MiniSite<McpStrings>;
