# Developers sources

- [Developer platform](https://docs.rezics.com/platform/developers/) explains
  Save, sign-in, a single status snapshot and client review. A general partner
  API is deferred beyond the first release.
- [Save to REZICS](https://github.com/rezics/rezics-next/blob/dev/apps/web/save-to-rezics.md)
  defines the example UUID, localized Subject path and `slot=save`. Replace that
  ID with one verified against the matching edition. Links return no result to
  the bookseller.
- [Connect](https://github.com/rezics/rezics-next/blob/dev/apps/auth/developers.md)
  and its [example](https://github.com/rezics/rezics-next/blob/dev/examples/connect/README.md)
  own the narrow sign-in flow. A reader may decline optional sharing.
- [The client](https://github.com/rezics/rezics-next/blob/dev/packages/client/README.md)
  and the [Subject routes](https://github.com/rezics/rezics-next/blob/dev/services/kernel/src/semantic/http/subjects.ts)
  define the installed Kernel example. Use the checkout with its dependencies.
  A service decides which operations and records the viewer can read.
- [Agent tools](https://docs.rezics.com/platform/agents/),
  [host examples](https://github.com/rezics/rezics-next/blob/dev/examples/agents/README.md)
  and [Subjects](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-subjects/SKILL.md)
  cover the local CLI, MCP, sourced proposals and receipts. Public contributions
  require an authorized account and approval for that exact change.
- [Zones](https://docs.rezics.com/knowledge/zones/) and
  [routes](https://github.com/rezics/rezics-next/blob/dev/docs/zones.md) support
  the two-page club example. The reading-order slug is illustrative. Keep
  editor-written pages separate from restricted dynamic sources.
