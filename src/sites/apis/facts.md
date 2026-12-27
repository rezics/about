# APIs sources

The station, requests, releases and dated notices are fictional. Version 2
allows anonymous reads and version 3 requires a key. Version 4 has only an
announcement. These terms do not describe the REZICS API.

- [Developer platform](https://docs.rezics.com/platform/developers/) and
  [scope](https://docs.rezics.com/engineering/scope/) distinguish installed
  Kernel capabilities from a future partner API.
- [Client](https://github.com/rezics/rezics-next/blob/dev/packages/client/README.md)
  and [Subject operations](https://github.com/rezics/rezics-next/blob/dev/services/kernel/src/semantic/http/subjects.ts)
  own the contract example. Check `GET /v1/openapi.json?view=index`, then
  `?operationId=subject.get` on the same installation. The action for
  `GET /v1/subjects/{id}` is `subject:read`. A definition alone cannot establish
  access to the particular edition.
- [API discovery](https://github.com/rezics/rezics-next/blob/dev/apps/web/public/agents/skills/rezics-api/SKILL.md)
  describes operation lookup in a connected host. [Agent tools](https://docs.rezics.com/platform/agents/)
  covers the development status and access model.
