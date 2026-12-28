# How it works

The [overview](../../pages/engine/index.astro) starts with two readers who remember different endings to the same fictional novel. The online serial stops at chapter twelve. The paperback adds “The Passenger” on page 217. Keep chapter twelve visible when switching copies. The [edition pair](editions.ts) also supplies the Catalogue diagram and the spoiler in the club example.

The [locomotive cover](../../kit/plates/engine.svg) links to the comparison at `#endings`. Each single-page guide uses its own `Cover` and [GuideCall](GuideCall.astro) to reach an example. In Catalogue, `FigureRow` illustrates the difference between a work, an edition and a copy. In Zones, the club illustration accompanies the link to membership rules.

- [Catalogue](../../pages/engine/universal-index/index.astro) lines up both tables of contents before following the book through credits, copies, citations and adaptations.
- [Zones](../../pages/engine/zones/index.astro) opens the Night Train Club’s first meeting. A separate disclosure protects the second prompt and the last scene.
- [Communities, Studio and Sources](../community/SITE.md) use the same book to explore discussion, writing and evidence.
- [Roadmap](../../pages/roadmap/index.astro) links each step of the first public release plan to a worked example. Later plans, separate access and longer-term questions have their own sections.

[Workspaces](Workspaces.astro) starts with comparing the two editions. A task selects one explanation and its handbook link. Keep destinations in [guide.ts](guide.ts) and text in the locale content.

Check the [phone journey](../../../tests/e2e/guide-journey.e2e.ts) without scripts. With motion enabled, follow the checks below the ending and the Roadmap links to their section headings. These cross-page fragments use native navigation so the target is in view after loading. See the [product sources](facts.md) and [kit](../../kit/README.md).
