# Agent skills sources

- [Agent tools](https://docs.rezics.com/platform/agents/) and the
  [workspace guide](https://github.com/rezics/rezics-next/blob/dev/examples/agents/README.md)
  explain local guide access, MCP resources, optional service connections and
  development status. Tool availability depends on the host and its access.
- [The guide index](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/index.json)
  owns topic names, identifiers and paths. The checked-in `SKILL.md` files
  are available through the local CLI, MCP resources or `rezics_guide`.
- [Conversations](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-conversations/SKILL.md),
  [Subjects](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-subjects/SKILL.md)
  and [Knowledge](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-knowledge/SKILL.md)
  cover attribution, identity and citations. An exact public reply uses a
  Conversation ID, publication revision and message ID. Sharing a note is
  independent of publishing its source.

The echo example and `reply-check` exercise are illustrative. Never count the
exercise as a shipped skill. Keep a missing model attribution unresolved.
