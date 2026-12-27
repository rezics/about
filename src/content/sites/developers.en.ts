import type { MiniSite } from '../schema';
import { site as shared } from '../site';
import type { DevelopersStrings } from './developers';

const lines = (...l: string[]) => l.join('\n');

const edition = '01a17a3b-0884-721b-91ef-d7ffd7bb58e4';
const saveLink = (language: string, label: string) => lines(
  `<a href="https://rezics.com/${language}/subjects/${edition}?slot=save"`,
  `   lang="${language}" target="_blank" rel="noopener noreferrer">`,
  `  ${label}`,
  '</a>',
);

const strings: DevelopersStrings = {
  common: {
    nextSite: 'Next site',
    more: { label: 'Developers', headline: 'Choose another integration' },
    closing: {
      title: 'Start with the reader’s decision.',
      body: 'Check the exact fields, permissions and release scope before connecting your tools.',
    },
  },
  alts: {
    hero: 'On warm white paper, three paper strips extend from above, the right, and below. Their ends meet beneath one square of deep blue-gray paper.',
    mcp: 'A row of round holes runs through a sheet of deep blue-gray paper. A light blue strip weaves through them.',
    apps: 'Four sheets of paper are stacked from largest to smallest. The outer sheet is deep blue-gray, and the smallest light blue sheet sits on top.',
    wiki: 'A neat stack of thick ivory and light blue sheets sits beside three narrow strips of deep blue-gray paper.',
    zones: 'A sheet of deep blue-gray paper is folded into a small standing frame with a window. A light blue sheet stands behind it.',
  },

  landing: {
    hero: {
      headline: 'Add a save link to a book.',
      lede: 'Help a reader save the exact edition on display. The reader confirms in REZICS, and the shop gets no callback. This integration is in development.',
    },
    ways: {
      label: 'Compare save links',
      headline: 'Same edition, different languages',
      lead: 'Suppose you sell the French paperback to readers in two languages. In the developer guide, choose Create a Save to REZICS link. Check the language, publisher and ISBN against your copy.',
      person: { label: 'Link language', body: 'Switch languages to compare the HTML. Replace the example ID with the verified Subject ID from the generator.' },
      calls: [
        {
          label: 'English',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: 'French',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: 'The destination language changes. The book stays in French.',
        },
      ],
      shared: {
        label: 'Example edition ID',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: 'Integrations',
      headline: 'Choose how much access you need',
      lead: 'A save link needs no registration. Sign-in, agent tools and the development API each have their own requirements. A general partner API is outside the first public release.',
      lines: {
        api: 'Read one edition with the typed client',
        'mcp-server': 'Connect an assistant to a local host',
        apps: 'Ask to share one reading status',
        'wiki-toolkit': 'Propose a credit with a source',
        zones: 'Publish a reading guide for a book club',
        'open-source': 'Run the local examples',
      },
    },
    statement: {
      text: 'A click tells you someone followed a link.',
      sub: 'The link never tells the shop whether the reader saved the book.',
    },
    rules: {
      label: 'Link review',
      headline: 'Before you add the button',
      rows: [
        { title: 'Check the exact edition', code: 'subjectId', body: 'Find a title or paste a public Subject address. Use the UUID from the matching edition. Two translations can have the same cover.' },
        { title: 'Choose the interface', code: '/en/ · /fr/', body: 'Set the language for the reader. Preview the result and check that it still names the same edition.' },
        { title: 'Open the review', code: '?slot=save', body: 'Use a regular link that opens the page directly. The reader can sign in, choose a status and visibility, then confirm or leave.' },
        { title: 'Keep the decision private', code: 'rel="noopener noreferrer"', body: 'The save flow sends no callback to the shop. If a reading group needs a member’s status, ask separately through a registered client.' },
      ],
    },
    hubs: {
      label: 'Agent tools',
      headline: 'Trace a tool back to its source',
      lead: 'Look up the guide that suggests an action, the host that offers the tool and the API that checks access. Each can change independently.',
      items: [
        { kind: 'mcp', line: 'Inspect a host’s tool list' },
        { kind: 'skills', line: 'Read the instructions for a task' },
        { kind: 'apis', line: 'Check a specific operation' },
      ],
    },
  },

  api: {
    hero: {
      headline: 'Read the edition behind a link.',
      lede: 'Start with an edition’s Subject ID. The typed client can read that entry from a REZICS installation. These development contracts describe the Kernel, the service behind the site. A general partner API is deferred.',
    },
    anatomy: {
      label: 'Discovery',
      headline: 'Look up the operation first',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: 'Two separate requests to the Kernel origin configured for your installation. Use the same viewer for both.',
      rows: [
        { code: 'view=index', title: 'Find the operation', body: 'Search the index for the operation that reads one Subject. The installed version and the current viewer determine what appears.' },
        { code: 'operationId=subject.get', title: 'Read the contract', body: 'Check the parameters and responses. Empty paths mean this operation is unknown or unavailable to this viewer.' },
        { code: 'subject:read', title: 'Check access', body: 'An operation in the index can still refuse a particular request. Check the target under the same identity.' },
        { code: 'GET /v1/subjects/{id}', title: 'Use the edition ID', body: 'Replace the placeholder with the public UUID you checked. A book and its paperback edition have separate IDs.' },
        { code: 'application/problem+json', title: 'Read the error code', body: 'Use the problem code to choose a response. A translated message can change while the code stays the same.' },
      ],
    },
    replay: {
      label: 'An agent’s view',
      headline: 'Inspect the same contract from an assistant',
      lead: 'A connected host can offer two discovery tools. Use rezics_operations to search, then rezics_operation to look up the exact ID or one section. These inputs read documentation without executing the operation.',
      responses: [
        {
          label: 'Search',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: 'Inspect',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: 'Check responses',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: 'Read a single Subject',
      lead: 'The repository includes @rezics/client. Pass the Kernel origin and the chosen UUID into this function from your application. Compare the returned Subject with the edition the reader selected.',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: 'Adapted from the workspace client example. The caller handles the decoded failure.',
      openapi: 'The generated client and OpenAPI documents describe the same mounted operations. Check your installation’s contract when the two versions differ.',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: 'Recovery',
      headline: 'Choose the next step from the result',
      rows: [
        { code: 'problem', body: 'A verified error includes a code and request ID. Keep private details out of messages to users.' },
        { code: 'http · malformed · transport', body: 'A response can arrive in another format, fail validation or never arrive. Report an unavailable result without inventing a reason.' },
        { code: 'effect_status', body: 'For a write marked applied, read back the state. If delivery is uncertain, retain the original input and key while you check what happened.' },
        { code: 'Retry-After', body: 'Respect the delay before retrying. For a stale revision, read the latest version and review the change again.' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: 'Give an assistant a local guide.',
      lede: 'Start the REZICS Model Context Protocol host from a trusted checkout. It can explain how to identify an edition before you connect a service or sign in.',
    },
    adapter: {
      label: 'Local tools',
      headline: 'Start with a question about a book',
      body: [
        'Ask the assistant to find the guide for matching two translations to the right editions. With no connection, it can explain the checks and list the fields it needs.',
        'To look up a real book, the host needs a Kernel origin and access to the right tools. Leave the match open if the available evidence cannot distinguish the editions.',
      ],
    },
    connect: {
      label: 'Setup',
      headline: 'Connect a compatible client',
      rows: [
        { title: 'Check the workspace', code: 'bun examples/agents/cli.ts tools', body: 'From the repository root with Bun dependencies installed, inspect the enabled tools and input schemas.' },
        { title: 'Set the working directory', code: 'bun examples/agents/cli.ts mcp', body: 'Use the checkout root. Set the client’s command to bun and the arguments to ["examples/agents/cli.ts","mcp"]. The host reads and writes through standard input and output.' },
        { title: 'Inspect the session', code: 'tools/list', body: 'Ask the client to list available tools. Call rezics_capabilities with an empty object for their access levels and the guide list.' },
        { title: 'Read the instructions', code: 'resources/read', body: 'Choose a URI returned by resources/list. A client that supports only tool calls can use rezics_guide with the same topic.' },
      ],
    },
    same: {
      label: 'Contract lookup',
      headline: 'Check a connected tool against the API',
      calls: [
        { label: 'Kernel request', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'MCP tool call',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: 'Use these parameters for tools/call on a host with API discovery enabled.',
        },
      ],
      shared: {
        label: 'Fields to compare',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: 'This example reads the definition. To inspect an actual edition, use subject_inspect with its verified Subject ID on a host that offers the tool.',
    },
    tools: {
      label: 'Tool reference',
      headline: 'From a transcript to a cited note',
      lead: 'Each row shows a tool’s access level and selected input fields. Use the session’s tool list for the complete schema. A host can expose only some of these tools.',
      scopes: 'Access level',
      groups: [
        {
          name: 'Identify a Subject',
          tools: [
            { title: 'List the guides and access levels available here.', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: 'Find a book by title and language.', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: 'Look up a field on a specific type.', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: 'Read the current evidence for an edition.', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: 'Check the decision on an earlier proposal using its saved receipt.', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: 'Review a Conversation',
          tools: [
            { title: 'Keep only selected messages from a local import.', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: 'Save a local copy in the chosen format.', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: 'Check an export and inspect the warnings on this device.', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: 'Read one public version for a citation.', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: 'Review the exact selection from a private draft.', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: 'Publish the reviewed selection only with the author’s permission.', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: 'Reopen a private draft for review.', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: 'Save the reviewed conversation privately.', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: 'Write a note',
          tools: [
            { title: 'Render the text and citations locally.', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: 'List private notebooks for a Subject.', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: 'Save a draft in the chosen notebook.', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: 'Read back the public revision separately if the author publishes it.', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: 'Permissions',
      headline: 'Choose access for this session',
      rows: [
        { title: 'Local', body: 'The guide and import tools work without an origin. A remote model can still see the prompts and tool results you give it.' },
        { title: 'Connected', body: 'REZICS_ORIGIN selects the Kernel. Private reads also require the account and its token in the trusted host. Keep credentials out of messages and tool arguments.' },
        { title: 'Changes', body: 'REZICS_AGENT_ACCESS defaults to read. Use draft for private changes or publish for approved public work. The service checks each action.' },
      ],
    },
  },

  apps: {
    hero: {
      headline: 'Ask about one book.',
      lede: 'A reading group wants to know who has finished this month’s edition. Members can sign in with REZICS and decide separately whether to share their status.',
    },
    layers: {
      label: 'Reader choice',
      headline: 'Let members join either way',
      body: ['One member shares a snapshot. Another signs in and skips every optional field. Both should reach the discussion. Neither decision gives the group a view of the member’s Library.'],
    },
    each: {
      label: 'Registration',
      headline: 'Test a client with the right publisher',
      rows: [
        { title: 'Choose the publisher', body: 'Open Developer console in Account. Choose Personal apps or Manage organization apps. The registration stays with the original publisher.' },
        { title: 'Add the client', body: 'In New app, select the platform, register the exact return address and enable only the optional fields this client needs. Add another client for different permissions.' },
        { title: 'Try a local sign-in', body: 'Use the example in the guide. Test as the owner or a current member of the publishing organization. Check both approval and refusal.' },
        { title: 'Request review', body: 'For public use, submit each client with its homepage, privacy policy and support page on the same HTTPS origin as the callback. Listing in the directory is optional.' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: 'Read the approved snapshot',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: 'Use discovery for the sign-in flow. After authorization, read UserInfo with the issued access token. The ID token contains no optional profile or reading details.',
    },
    consent: {
      label: 'Sharing',
      headline: 'Plan for missing fields',
      rows: [
        { text: 'Sign-in identifies a member within this app. Use the verified issuer and subject together.', code: 'openid · sub' },
        { text: 'Ask for a display name or public handle only when needed.', code: 'profile' },
        { text: 'Email and its verification status need separate approval from the member.', code: 'email' },
        { text: 'For this scope, send the lowercase UUID of exactly one saved book or edition with the request. Omit the ID for other requests.', code: 'reading_status · subject_id' },
        { text: 'Check the returned ID and type against your request. Treat the state as an opaque value. Progress, notes and history stay private.', code: 'subject_id · subject_type · state' },
      ],
      note: 'A member can decline every optional request and still sign in. Missing status means the app has no answer.',
    },
    revoke: {
      label: 'After sign-in',
      headline: 'What happens when access ends',
      rows: [
        { title: 'Five minutes', body: 'The app can retrieve approved fields for up to five minutes. A snapshot will never track the reader’s later changes.' },
        { title: 'Manage sharing', body: 'A reader can stop sharing a category earlier. The service may still have a copy of information it already received.' },
        { title: 'Security', body: 'A reader can disconnect an app from Account. The app’s own account records are separate.' },
        { title: 'Directory', body: 'Removing a listing changes where people discover the client. Existing connections remain in place.' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: 'Check a translator credit.',
      lede: 'Two editions can have the same title, cover and publisher. Before your assistant proposes a correction, trace the credit to the exact edition and a source readers can check.',
    },
    boundary: {
      label: 'Evidence',
      headline: 'Start with the title page',
      body: [
        'Suppose the publisher lists a new translation for the paperback while the hardback still credits the original translator. Find both catalogue entries and compare dates, formats and identifiers.',
        'Ask for the paperback’s ID, the evidence behind its current credit and any reason to doubt the match. Leave the hardback alone.',
      ],
    },
    steps: {
      label: 'Subjects and Wiki',
      headline: 'Read the guide, then check the evidence',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: 'From a trusted checkout with dependencies installed, this reads the local Subjects guide. The following tools need a configured connection.',
      rows: [
        { code: 'subject_search', title: 'Find the edition', body: 'Try the original title, translation and aliases. Follow the next cursor if the first page leaves more results.' },
        { code: 'subject_inspect', title: 'Compare candidates', body: 'Check each exact ID against the publisher’s details. Inspect the credited person separately to distinguish people with similar names.' },
        { code: 'subject_describe', title: 'Look up the property', body: 'Check the available fields and target types. Use the catalogue editor for a credit that needs additional qualifiers.' },
        { code: 'subject_propose', title: 'Ask before submitting', body: 'Review the exact edition, property, value and public source. A proposal requires permission, publish access and a fresh key.' },
        { code: 'subject_proposal_status', title: 'Keep the receipt', body: 'Use the original receipt to check the proposal’s decision, whether the value is selected and which evidence a reader can see.' },
      ],
    },
    limits: {
      label: 'Review',
      headline: 'Three reasons to pause',
      rows: [
        { title: 'The title matches twice', body: 'Keep the names and explain the ambiguity. Ask for the publication date or ISBN before choosing an ID.' },
        { title: 'The source is private', body: 'Avoid sharing private URLs or files. Look for a public reference that supports this exact credit.' },
        { title: 'The reply is missing', body: 'Keep the original request and key. Check the outcome before retrying the same request.' },
      ],
    },
    statement: {
      text: 'A proposal can be accepted',
      sub: 'before readers see the credit.',
      licence: 'A current decision, selection of a value and the evidence visible to this reader are separate checks. A missing search result alone settles none of them.',
    },
  },

  zones: {
    hero: {
      headline: 'Give a reading club a home.',
      lede: 'A Zone can introduce the club and explain the reading order. The first public release targets pages written by editors. Live lists and catalogue sources require separate access.',
    },
    theme: {
      label: 'Site design',
      headline: 'Start with two pages',
      body: ['Choose Simple page in My Zones. Put a welcome on Home and the reading order on a second page. Include both pages in the navigation. A visitor who opens the reading order directly should know which club wrote it.'],
    },
    settings: {
      label: 'Home',
      headline: 'Use the saved Zone ID',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: 'The site’s Home path includes the interface language and the Zone ID. Supply an ID from a saved Zone.',
    },
    slots: {
      label: 'Page links',
      headline: 'Share the reading order directly',
      lead: 'Save the page with a route such as reading-order. Copy its link from the saved preview and check it against the path you expect.',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: 'Illustrative path helper for the English site. Use the actual saved route when it differs.',
    },
    rules: {
      label: 'Ownership',
      headline: 'What the guide can point to',
      rows: [
        { title: 'A book', body: 'Link to a Subject for the edition, publication details and credits. A reader can use the same page from another club.' },
        { title: 'A Collection', body: 'The curator controls its order and visibility. Giving the guide a public address leaves those controls in place.' },
        { title: 'A Realm', body: 'A link takes visitors to the discussion. The community controls who can join and post.' },
        { title: 'A reading position', body: 'Each reader keeps their own place. A club’s guide can recommend the next chapter without knowing who finished it.' },
        { title: 'A live list', body: 'An installation needs explicit access to use dynamic sources. A static guide can still explain the reading order.' },
      ],
    },
    review: {
      label: 'Publication',
      headline: 'Test a guest’s first visit',
      rows: [
        { title: 'Preview the saved page', body: 'Open each page from the navigation and copy the second link. A draft route has no public destination yet.' },
        { title: 'Choose the audience', body: 'Private sites require access. Unlisted sites allow eligible visitors with a direct link. Public sites can also appear in the directory.' },
        { title: 'Check both links', body: 'Try the guide from Home and from its own address as a guest. Confirm that private destinations stay private.' },
        { title: 'Review the next edit', body: 'Saving changes on an unlisted or public Zone makes them visible immediately. Switch to private before drafting confidential changes.' },
      ],
    },
    statement: {
      text: 'One link can introduce a club.',
      sub: 'Joining is a separate decision.',
      note: 'Follow applies to the whole Zone. Discussion membership stays with the Realm, and the reader’s own copy stays in Library.',
    },
  },

  open: {
    hero: {
      headline: 'Read the code behind the guide.',
      lede: 'The REZICS repository includes the website, services, typed client and working examples. Try a local agent guide with no account, then trace a request through the code.',
      link: 'Browse the repository',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: 'Source',
      headline: 'Check the project and its terms',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: 'The project’s root licence is the GNU Affero General Public License, version 3.' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: 'Read the setup and access requirements beside each example before connecting a service.' },
      ],
    },
    map: {
      label: 'Repository',
      headline: 'Follow a request through the workspace',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: 'Find the operation that reads one Subject and checks its visibility.' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: 'See how an edition page starts a save review.' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: 'Find the skill index and read the instructions for checking an edition.' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: 'Review client registration and optional sharing in Developer console.' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: 'Trace a typed request or the agent’s tool dispatcher.' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: 'Start the local CLI or MCP host from the repository root.' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: 'Try a local sign-in or open the offline reading status example.' },
        { code: 'docs/', licence: 'AGPL-3.0', body: 'Check the product guide, first public scope and engineering reference.' },
      ],
    },
    run: {
      label: 'Local example',
      headline: 'Read a guide without signing in',
      lead: 'Use a trusted checkout with its pinned Bun version and workspace dependencies installed. Leave the origin and account unset to work locally.',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: 'The first command prints input schemas. The second reports the guides and access levels available in this session.' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: 'For a TypeScript example in the examples/agents directory, pass the same guide readers to the dispatcher and inspect the result.',
        },
      ],
    },
    statement: {
      text: 'The code shows how a tool works.',
      sub: 'The host decides when it appears.',
      note: 'A connected service still checks the reader and the requested action. Check the first public scope before assuming an installation offers it.',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: 'Developers',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Build a Save to REZICS link',
        description: 'Help readers save an exact edition, compare two language choices and decide whether your integration needs a registered sign-in client.',
      },
    },
    {
      slug: 'api',
      label: 'API and SDK',
      meta: {
        title: 'Read a Subject with the REZICS API and SDK',
        description: 'Find subject.get in a development installation’s OpenAPI index, inspect its requirements and read the selected edition with the typed client.',
      },
    },
    {
      slug: 'mcp-server',
      label: 'MCP server',
      meta: {
        title: 'Run the local REZICS MCP host',
        description: 'Start the local host with Bun, inspect the tools an assistant can use and choose access for a task.',
      },
    },
    {
      slug: 'apps',
      label: 'Connected apps',
      meta: {
        title: 'Sign in with REZICS and share one book’s status',
        description: 'Register a client, test sign-in and handle a reader’s choice to share or withhold a single reading status.',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: 'Wiki credits',
      meta: {
        title: 'Propose a sourced Wiki credit',
        description: 'Use the Subjects guide to distinguish two editions, verify a translation credit and check a proposal’s receipt.',
      },
    },
    {
      slug: 'zones',
      label: 'Zone pages',
      meta: {
        title: 'Share a book club’s reading guide',
        description: 'Build a two-page Zone, share its reading order and check what a visitor can see without joining the club.',
      },
    },
    {
      slug: 'open-source',
      label: 'Open source',
      meta: {
        title: 'Explore the REZICS source',
        description: 'Find the website, services, typed client and local agent examples in the REZICS repository.',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
