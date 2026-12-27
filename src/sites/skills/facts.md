# Agent skills sources

- [Agent tools](https://docs.rezics.com/platform/agents/) and the
  [workspace guide](https://github.com/rezics/rezics-next/blob/dev/examples/agents/README.md)
  explain local guide access, MCP resources, optional service connections and
  development status. Tool availability depends on the host and its access.
- [The guide index](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/index.json)
  owns topic names, identifiers and paths. The checked-in `SKILL.md` files
  are available through the local CLI, MCP resources or `rezics_guide`.
- [Library](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-library/SKILL.md)
  requires explicit topic selection to read Continue. A trusted host needs
  separate approval to receive private exports.
- [Openings](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-openings/SKILL.md)
  covers venue requests and availability replies. It requires a separate grant
  and falls outside the first public release.
- [Conversations](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-conversations/SKILL.md),
  [Subjects](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-subjects/SKILL.md)
  and [Knowledge](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-knowledge/SKILL.md)
  cover attribution, identity and citations. An exact public reply uses a
  Conversation ID, publication revision and message ID. Sharing a note is
  independent of publishing its source.

The echo example and `reply-check` exercise are illustrative. Never count the
exercise as a shipped skill. Keep a missing model attribution unresolved.
