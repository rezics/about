# MCP sources

- [Agent tools](https://docs.rezics.com/platform/agents/) defines the example
  of comparing two replies. Without evidence of a model version, leave the
  identity unknown. Treat the example report as fictional.
- [The local host](https://github.com/rezics/rezics-next/blob/dev/examples/agents/README.md)
  lists setup, access and resources. [The runtime](https://github.com/rezics/rezics-next/blob/dev/packages/client/src/agent/runtime.ts)
  controls which tools appear. The comparison assumes default topics, read
  access and no account. Setting `REZICS_ORIGIN` adds public reads. A private
  write requires more than a configured origin.
- [Conversations](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-conversations/SKILL.md)
  and [Subjects](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-subjects/SKILL.md)
  cover local import and connected checks. A model may see prompts and tool
  results. Keep credentials in the trusted host.

The tools are in development. Check the session itself before assuming a tool
is available. A task report covers the particular setup and input described.
