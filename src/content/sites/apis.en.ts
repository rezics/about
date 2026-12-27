import type { MiniSite } from '../schema';
import type { ApisStrings } from './apis';

export default {
  id: 'apis',
  base: '/apis/',
  name: 'APIs',
  theme: { kind: 'apis' },
  pages: [
    {
      slug: '',
      label: 'Overview',
      meta: {
        title: 'Check an API version before upgrading',
        description:
          'See how an authentication change affects a timetable app, then trace a real operation in the REZICS Kernel.',
      },
    },
    {
      slug: 'directory',
      label: 'Discovery',
      meta: {
        title: 'Find an API operation',
        description:
          'Inspect the installed REZICS contract for subject.get. Check the viewer, version and documentation behind a request.',
      },
    },
    {
      slug: 'versions',
      label: 'Versions',
      meta: {
        title: 'Compare API versions and release evidence',
        description:
          'A fictional timetable service changes its access requirements. Determine which version a station display can still use.',
      },
    },
    {
      slug: 'specs',
      label: 'Specifications',
      meta: {
        title: 'Read API requirements and measurements',
        description:
          'Check the method, path, access and responses for an operation. Learn what a timing result tells you about one installation.',
      },
    },
    {
      slug: 'connections',
      label: 'Connections',
      meta: {
        title: 'Follow an API from the client to the service',
        description:
          'Trace a Subject lookup through an agent guide, the local MCP host, a typed client and the Kernel.',
      },
    },
    {
      slug: 'community',
      label: 'Community',
      meta: {
        title: 'Write up an API integration',
        description:
          'Discuss a specific version, review the documentation and list the dependencies of a station display.',
      },
    },
    {
      slug: 'publishing',
      label: 'Corrections',
      meta: {
        title: 'Correct an API example with evidence',
        description:
          'Identify the affected release and cite the specification that supports the change. Keep runtime observations distinct.',
      },
    },
  ],
  strings: {
    example: 'Example · ',
    next: { label: 'Continue reading', aria: 'Other API guides' },
    closingBody: 'REZICS is in development. The first public release focuses on books and hosted novels. A general partner API is deferred.',
    pictures: {
      hero: 'Several pale blue sheets overlap on warm white paper. Neat rows of round holes line their edges, with a dark blue sheet underneath.',
      request: 'Five pale blue sheets stand in a row like gates. A dark slate blue strip passes through a cut in each one.',
      versions: 'Six pale blue card sheets fan out in order, from light to dark, with their top holes aligned one after another.',
      specs: 'Three sheets of thick pale blue paper overlap, each with a blank square embossed in one corner. Dark slate blue paper shows underneath.',
      connections: 'A pale blue sheet has a row of holes down its center. Ochre, light green, and deep teal paper strips extend from the edges, each passing through one hole.',
    },
    home: {
      hero: {
        headline: 'Check the version your app calls.',
        lede: 'A station display can read departures without a key. The next API version asks for one. Follow this fictional upgrade, then see how to inspect the REZICS development API.',
      },
      pages: {
        eyebrow: 'Integration guide',
        headline: 'Follow a request from code to evidence',
        rows: {
          directory: 'Find an operation in the installed contract',
          versions: 'Compare versions',
          specs: 'Read access requirements',
          connections: 'Trace a Subject lookup',
          community: 'Explain a result to your team',
          publishing: 'Correct an outdated example',
        },
      },
      directory: {
        eyebrow: 'REZICS Kernel',
        headline: 'Look up one operation without running it',
        lead: 'On a configured installation, start with the OpenAPI index for the current viewer. Find subject.get and inspect its definition. A listed operation still checks access when the client uses it.',
        link: 'Find a Subject operation',
      },
      statement: {
        lead: 'Version two still serves the station.',
        rest: 'Version three needs a key the display lacks.',
      },
      parts: {
        eyebrow: 'Release review',
        headline: 'What to check before you switch',
        lead: 'In our timetable example, the station team needs to decide whether an existing display can keep reading departures. A small change in the provider’s documentation affects the whole project.',
        notes: {
          identity: 'Check whether the new documentation describes the same provider and timetable service.',
          editions: 'Keep the existing v2 call beside the proposed v3 call. Record which version the display uses today.',
          specs: 'Compare authentication for the departures operation. The new version requires an API key.',
          credits: 'The transit authority publishes the specification. A separate team maintains the display software.',
          ratings: 'A score for the quality of the documentation cannot establish whether the old client works.',
          discussion: 'Include the exact version when asking other stations how they made the switch.',
          follow: 'Check the provider’s notices for a retirement date before deciding to stay on v2.',
          lists: 'List the display, the client library and the API version together so the next maintainer can repeat the check.',
        },
      },
      connections: {
        eyebrow: 'Connections',
        headline: 'Trace a real request',
        lead: 'An assistant can use a guide to choose a tool. The local REZICS host offers the tool, a client sends the request and the Kernel decides what the reader can see.',
        link: 'Follow the lookup',
      },
      closing: 'Choose the smallest integration your project needs.',
    },
    directory: {
      hero: {
        headline: 'Look up a single operation.',
        lede: 'You have a REZICS edition ID and want the matching catalogue record. Start with the contract on the installation you’re using. It can differ from a repository example.',
      },
      facets: {
        eyebrow: 'Discovery',
        headline: 'Find subject.get',
        lead: 'These reads use the Kernel origin supplied by the installation operator. A general partner API is outside the first public release.',
        rows: [
          { title: 'Start with the viewer', body: 'Use the same viewer for discovery and the eventual read. A teammate may have different access.' },
          { title: 'Read the index', body: 'GET /v1/openapi.json?view=index lists the operations visible in this installation for that viewer.' },
          { title: 'Choose the ID', body: 'Find subject.get. Check the path and method alongside the operation ID.' },
          { title: 'Request the definition', body: 'GET /v1/openapi.json?operationId=subject.get narrows the contract to this one operation.' },
          { title: 'Check the action', body: 'The Subject read names subject:read. The service also checks access to the target.' },
          { title: 'Identify the input', body: 'GET /v1/subjects/{id} expects a Subject UUID. Use the selected edition’s ID in place of the braces.' },
          { title: 'Inspect the responses', body: 'Check the success shape and error alternatives. Your application needs to handle an unavailable edition.' },
          { title: 'Record the context', body: 'Keep the installation version and date with your findings. Exclude credentials and private data from shared notes.' },
        ],
      },
      complete: {
        lead: 'An empty set of paths leaves two possibilities.',
        rest: 'The operation may be unknown or unavailable to this viewer.',
        note: 'Check the spelling and the installed revision. Avoid substituting an unrelated operation just because its name looks similar.',
      },
      identity: {
        eyebrow: 'Agent tools',
        headline: 'Ask an assistant to check the same definition',
        lead: 'With a connected REZICS host, start by listing available tools. The following steps read the contract only.',
        rows: [
          { title: 'rezics_capabilities', body: 'Look for the API discovery tools in this session. A guide may describe tools the host has disabled.' },
          { title: 'rezics_operations', body: 'Search for the words subject and get with method GET. Use the next offset if there are more results.' },
          { title: 'rezics_operation', body: 'Pass the exact operation ID. Review the action, exposure, response codes and available sections.' },
          { title: 'section', body: 'Ask for the responses section if you need a closer look. Use returned keys to narrow a large result.' },
        ],
      },
      views: {
        eyebrow: 'Decision',
        headline: 'Keep the four answers together',
        lead: 'Before reading the edition, write down what you learned from the contract. Use the configured client only when all four match.',
        tiles: [
          { name: 'Operation', line: 'subject.get' },
          { name: 'Method', line: 'GET' },
          { name: 'Path', line: '/v1/subjects/{id}' },
          { name: 'Action', line: 'subject:read' },
        ],
        caption: 'Fields from the REZICS development contract. The current installation decides what is available.',
      },
      closing: 'Choose a client after checking the contract.',
    },
    versions: {
      hero: {
        headline: 'A timetable upgrade changes who can read.',
        lede: 'Our fictional station displays departures through version two of a timetable API. The team is considering a new version with a different access requirement.',
      },
      closed: {
        lead: 'The old display still serves passengers.',
        rest: 'An upgrade needs a plan for the new requirement.',
      },
      sequence: {
        eyebrow: 'Release history',
        headline: 'Four versions of one timetable service',
        lead: 'Read the provider’s notices beside the release notes. The display makes anonymous requests. Only one available version here still accepts them.',
        tiles: [
          { name: 'v1', rel: 'Withdrawn', line: 'Anonymous reads ended on 18 June.' },
          { name: 'v2', rel: 'Available', line: 'The 12 August notes allow anonymous reads.' },
          { name: 'v3', rel: 'Available', line: 'The 1 October specification requires a key.' },
          { name: 'v4', rel: 'Announced', line: 'A 19 October notice proposes the same rule.' },
        ],
        caption: 'The service, versions, dates and access rules are fictional.',
      },
      events: {
        eyebrow: 'Evidence',
        headline: 'Place each date on the right event',
        lead: 'The team finds an announcement for v4 and wonders whether v2 has closed. Look for evidence of each event separately.',
        rows: [
          { title: 'Announcement', body: 'A notice describes the proposed changes to v4.' },
          { title: 'Schedule', body: 'A target date tells the team when to check again. It cannot establish that the release happened.' },
          { title: 'Availability', body: 'A release notice for v3 states that the operation is open to clients meeting the new requirement.' },
          { title: 'Delay', body: 'If the provider moves the date for v4, keep both notices so another maintainer can trace the change.' },
          { title: 'Withdrawal', body: 'The notice for v1 explicitly ends service. Look for an equivalent notice before drawing the same conclusion about v2.' },
        ],
      },
      follow: {
        eyebrow: 'Decision',
        headline: 'Plan the station’s next step',
        lead: 'The display can stay on v2 while the team examines alternatives. The provider has given no end date for that version in this example.',
        rows: [
          { title: 'Check the required fields', body: 'Verify that the new service still supplies the platform number and scheduled departure.' },
          { title: 'Read the provider’s terms', body: 'Check which clients the provider accepts and the intended use of the data.' },
          { title: 'Inspect the client library', body: 'Find a release that supports the proposed API version. Record both version numbers.' },
          { title: 'Try the full journey', body: 'Check the response and then the display. A successful request can still put a departure under the wrong platform.' },
        ],
        footnote: 'Keep the test date with your decision. Recheck the provider’s notices before making the change.',
      },
      closing: 'Trace the version your own client uses.',
    },
    specs: {
      hero: {
        headline: 'Read what one call requires.',
        lede: 'In a timetable API, reading today’s departures and changing the schedule can require different permissions. Check the exact operation and release before comparing reports.',
      },
      facts: {
        eyebrow: 'Specification',
        headline: 'Read the provider’s document closely',
        lead: 'In this fictional example, the departures operation switched from anonymous reads in v2 to a required API key in v3.',
        rows: [
          { title: 'Operation', body: 'Confirm the method and path. A working stop lookup says little about whether the board can read departures.' },
          { title: 'Access', body: 'Check the requirement for this operation and version. Avoid generalizing from a service’s public website.' },
          { title: 'Response', body: 'Find the field for the platform number and the rule for a missing value. Decide what the sign should show if the platform is unknown.' },
          { title: 'Source', body: 'Attach the document’s version, publication date and section to each claim. A later test describes only the setup that was tried.' },
        ],
      },
      measure: {
        lead: 'The provider describes what to expect.',
        rest: 'A measurement records what happened.',
      },
      fields: {
        eyebrow: 'Measurements',
        headline: 'Make a timing result useful',
        lead: 'Suppose a station reports a median time of 180 milliseconds. To compare it with a second station, first recover the method.',
        rows: [
          { title: 'Metric', body: 'Time from sending the request until the complete response arrived.' },
          { title: 'Method', body: 'The station took the middle of 21 successful requests, with failures reported separately.' },
          { title: 'Conditions', body: 'The test used one station, its wired connection and the same v2 request with a warm cache.' },
          { title: 'Unit', body: 'Record milliseconds throughout. Convert any result reported in seconds before comparing values.' },
          { title: 'Date', body: 'Keep the date and time window. Morning service can put a different load on the provider.' },
        ],
        footnote: 'These figures illustrate the method. They describe no real service or REZICS performance.',
      },
      absent: {
        eyebrow: 'Missing data',
        headline: 'Keep unknown values visible',
        lead: 'A missing platform number leaves the passenger without an answer. Zero might be a real platform at another station. Check how the provider represents each case before choosing a fallback.',
      },
      closing: 'Read the exact contract before writing a client.',
    },
    connections: {
      hero: {
        headline: 'Trace a lookup across four tools.',
        lede: 'A reader asks which edition a translator worked on. The guide, host, client and service each play a different part in the answer.',
      },
      relations: {
        eyebrow: 'REZICS example',
        headline: 'From the assistant to the Catalogue',
        lead: 'Look at a connected development installation with Subject reads enabled. Start with a public edition link.',
        rows: [
          { title: 'Skill', body: 'The Subjects guide explains how to tell a work from an edition and how to check a credit against a source.' },
          {
            title: 'MCP host',
            body: 'The local host may offer subject_inspect for this session. It accepts the exact Subject ID and can limit the read to one property.',
          },
          {
            title: 'Typed client',
            body: 'The host uses the configured Kernel client for the request. A client update can change which fields the assistant receives.',
          },
          { title: 'Kernel', body: 'The service checks access before returning the record. The assistant should identify the edition and cite the supporting credit.' },
        ],
      },
      both: {
        lead: 'A tool can return a title',
        rest: 'while the credit is still unresolved.',
      },
      provider: {
        eyebrow: 'Attribution',
        headline: 'Report the gap to the right place',
        lead: 'If the operation is missing, check the host’s topics and the installation’s contract. If the record lacks a credit, look for a publisher’s source before proposing one.',
        more: 'Keep the tool version separate from the edition’s revision. A software update and an editorial correction can happen on different days.',
      },
      neighbours: {
        eyebrow: 'Next steps',
        headline: 'Inspect each part of the request',
        lines: {
          mcp: 'Check the session’s tools',
          skills: 'Read the Subjects guide',
          software: 'Compare client releases',
        },
        developers: { name: 'Developers', line: 'Look up the Kernel operation' },
      },
      closing: 'Start with a read your project actually needs.',
    },
    community: {
      hero: {
        headline: 'Make an integration report useful.',
        lede: 'A team may find the v3 timetable guide clear while another struggles to update a station sign. Read the question behind each review.',
      },
      rating: {
        eyebrow: 'Example review',
        headline: 'Judge a guide on its own terms',
        lead: 'Imagine a team rating the clarity of a fictional timetable specification. Keep enough context for the next team to decide whether its experience applies.',
        rows: [
          { title: 'Question', body: 'Could a new maintainer find the requirements for reading departures?' },
          { title: 'Scale', body: 'Define the endpoints before asking. One could mean the requirement was absent and five could mean the example explained it in full.' },
          { title: 'Version', body: 'Name the revision of the v3 guide. A new example in a later revision could change the answer.' },
          { title: 'Group', body: 'The station’s maintainers have different needs from the team that publishes the specification.' },
          { title: 'Count', body: 'Three colleagues who worked through the example together offer a narrower perspective than several independent teams.' },
        ],
      },
      discussion: {
        lead: 'Describe the issue where you saw it.',
        rest: 'Link the fix to the version that resolved it.',
      },
      lists: {
        eyebrow: 'Project list',
        headline: 'Give the next maintainer a starting point',
        lead: 'This sample project lists the pieces behind a station display and the assistant used to check its documentation. Each item explains its role.',
        tiles: [
          { kind: 'apis', rel: 'API', name: 'Departures v2', line: 'Times and platform numbers' },
          { kind: 'apis', rel: 'API', name: 'Stop lookup', line: 'Station names and identifiers' },
          { kind: 'software', rel: 'Software', name: 'Board client', line: 'Turns each response into a row' },
          { kind: 'mcp', rel: 'MCP', name: 'Guide reader', line: 'Reads the selected specification' },
          { kind: 'skills', rel: 'Skill', name: 'Release check', line: 'Compares two versions' },
        ],
        caption: 'A fictional station project. No live services are connected.',
      },
      zone: {
        eyebrow: 'Realm and Zone',
        headline: 'Separate the discussion from the guide',
        lead: 'A Realm can host the debate about upgrading. A Zone can present a short reading guide once the team agrees. The first public release targets authored Zone pages.',
        link: 'Explore Zones',
      },
      closing: 'Share enough detail for another reader to check.',
    },
    publishing: {
      hero: {
        headline: 'Correct a claim about one version.',
        lede: 'A sample integration guide says that any station can read departures anonymously. It describes v2 correctly. The same sentence misleads readers of v3.',
      },
      path: {
        eyebrow: 'Correction',
        headline: 'Narrow the claim before rewriting it',
        rows: [
          { title: 'Find the affected document', body: 'Record the guide’s exact version and the paragraph about departures.' },
          { title: 'Identify the service', body: 'Compare the provider, operation and API release with the guide’s example.' },
          { title: 'Find a source', body: 'Use the provider’s v3 specification and note the section describing access.' },
          { title: 'Write the smallest change', body: 'Explain that v2 permits an anonymous read and v3 requires a key. Preserve the earlier example under its correct version.' },
          { title: 'State the uncertainty', body: 'The team has no release notice for v4 yet. Keep any proposed requirement separate from current instructions.' },
          { title: 'Check the result', body: 'Return to the corrected paragraph and follow its source. Look again from a new maintainer’s perspective.' },
        ],
      },
      proposal: {
        eyebrow: 'Assisted review',
        headline: 'Give an assistant a bounded question',
        lead: 'Ask for a draft first. In REZICS, catalogue proposals depend on an available Subject, a suitable property and permission to contribute. This example concerns a fictional guide.',
        rows: [
          { title: 'Target', body: 'Name the exact document and revision.' },
          { title: 'Change', body: 'Request one corrected sentence about the departures operation.' },
          { title: 'Evidence', body: 'Ask for a reference to the exact section in the provider’s versioned guide.' },
          { title: 'Method', body: 'Have the assistant compare the two versions and describe which one the original covered.' },
          { title: 'Uncertainty', body: 'If the release is unclear, leave the question open and ask for another source.' },
          { title: 'Approval', body: 'Review the final text and destination before authorizing any public contribution.' },
        ],
      },
      paid: {
        lead: 'A successful test can support an observation.',
        rest: 'The published terms still need their own source.',
      },
      provider: {
        eyebrow: 'Follow-up',
        headline: 'When the provider revises its guide',
        lead: 'Record the date of the revision. A later clarification can explain an earlier result without changing what the original document said.',
        more: 'Keep the old reference with the original report and add the new one beside the correction. Check that both refer to the same operation.',
      },
      closing: 'Use a source readers can revisit.',
    },
  },
} satisfies MiniSite<ApisStrings>;
