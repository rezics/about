# What the homepage shows

REZICS is building a shared index of knowledge across fields, languages and platforms. A work, a person, a place, an idea and even a single passage can have an entry. People can follow a relationship from either end, examine its evidence and contribute what they learn. A new connection can change what someone finds in a collection they have kept for years.

Read the [vision](https://github.com/rezics/rezics-next/blob/dev/docs/overview.md), [product guide](https://docs.rezics.com/products/), [entry plan](https://github.com/rezics/rezics-next/blob/dev/docs/product-entries.md) and [first public scope](https://github.com/rezics/rezics-next/blob/dev/docs/scope.md) together. Books and hosted novels lead the release. Distinguish an indexed work, an available reading copy and a personal record. Use the guide for a product's capabilities and the roadmap for availability.

## Homepage

**Meet the story you love.** At a distance the dots look like stars. Up close they are letters. Begin with a field of type and end with six letters, REZICS. The torii marks the threshold. The [shifting text of Sunniva Dahl](https://screeneryui.com/templates/poet/) and the [depth of Penderecki's Garden](https://pendereckisgarden.pl/en) inform the original point clouds. The Milky Way, the clock at eleven and a fleeting shape caught in grains of sand draw on [Night on the Galactic Railroad](https://www.aozora.gr.jp/cards/000081/files/48222_59645.html). Let the imagery carry that influence. The subject of the journey is REZICS.

The railway gives the camera a direction. The visitor travels along the rails. A point of light is enough to show the distance. Keep the same grains in view when their meaning changes, from letters to stars, stars to a map, station lights to writing. Reserve a full stop for a question that REZICS can answer.

In [every language](src/content/railway.ts), a familiar drawing, a writer’s voice and a forgotten river name lead to three different discoveries. Each first answer should make sense in either direction. The later discovery needs another person’s contribution. Keep the intervening scenes about what a visitor can do, so the ending has time to feel like a return.

### Eight stops in one continuous shot

| View | What the visitor learns | Direction |
| --- | --- | --- |
| Threshold | What REZICS brings together | Set the title inside the monumental gate in daylight. Type rises from the landscape. Keep the red logo flat in the navigation. |
| Index | A work, a person or a question can be a starting point | Offer three questions. The choice determines what aligns at the next stop and what the visitor finds years later. Let other fields pass in the landscape. |
| Constellation | A link can be followed across fields, in either direction | Answer the chosen question just as distant stars align into Cygnus. Only the head-on view reveals the whole shape. Two differently coloured currents fall into step below it for that instant. As the camera moves sideways the near wing tips slip first and the far stars linger. Keep the silhouette open, with no drawn lines. |
| Observatory | The reader can inspect the source behind a claim, compare records and correct a fact | The stars settle into a map that extends off screen. Let Worlds pass like a place name as the lens comes into focus. The map is a transition. |
| Library | A personal collection holds copies, progress and notes | The lens opens onto shelves. Keep the focus on what a reader can keep and resume. |
| Station | Communities can share a catalogue and form different interpretations | Visit one station suspended in the Milky Way. The clock grows out of the compass on the cover. Lights arrive from different directions. |
| Creation | A reader can become a contributor | Let lights and type gather under the nib. Carry the writing into an open volume. |
| Return | Someone else's contribution can give an old favourite a new destination | Recall the starting choice after the rest of the journey. Let the letters burst into seven individual illustrations that settle into the long directory. |

### Motion and review

- A porous, breathing fleck of light leads the eye. A nearby pointer draws out its outer grains. A click or tap releases them briefly. Scrolling determines the camera position, with no speed-based stretching, tail or orbit.
- Hold the last bend of the railway. The light recedes to the crest and vanishes. Both rails, their ties and the surrounding type scatter from their own positions. Their direction must still be legible one moment before they disperse. No rail survives to turn into a line on the map.
- Let motion run continuously and give words time to settle. Keep the sky open for the title on wide screens and put the artwork below the copy on phones. No scroll snapping, timed waits or required clicks. Support reverse travel, pause, chapter links, keyboard input and still reading.
- The directory owns product breadth. Keep it full bleed over several screens. Library and Worlds share the opening with other destinations. Finish with useful footer links above the red wordmark. The product is **Worlds**. An atlas is an object within it. The handbook path still uses `atlas`.
- [Journey](src/railway/Journey.astro) owns the accessible reading. [Layout](src/railway/layout.ts) connects the eight stops to the camera. [Scene](src/railway/scene.ts) renders Three.js layers. [The controller](src/torii/home.ts) handles input and fallback.
- Review the entry, alignment, separation and return in both scroll directions. Inspect intermediate frames on phone, desktop and ultrawide screens. Run `task railway:stills` after artwork or lettering changes and check both `/en/?motion=on` and `/en/?motion=off` in a production build. The same choices and destinations must work with scripts or WebGL unavailable.

## Shared site

All eight languages use the same [homepage](src/pages/index.astro), [illustrated directory](src/torii/mosaic.ts) and [footer](src/torii/Colophon.astro). Localize the letters in the landscape, on the rails and on both pages of the manuscript along with the reading. [Lettering](src/railway/lettering.ts) supplies the same text to the live camera and stills. The gate, railway, quill and open book each need a local poster in five aspect ratios. Check the two-line title between the pillars, especially on narrow screens.

Product pages use editorial headings, paper still lifes and flat tiles in the product colours. Give each section one idea, clear space for type and an obvious next step. See [the kit](src/kit/README.md) for examples, [tokens](src/styles/tokens.css) for typography and [theme](src/kit/theme.ts) for colour.

The [content schema](src/content/schema.ts) defines the product order and shared parts. [Copy checks](tests/unit/copy.test.ts) cover the product pages. Each section links its product sources in `src/sites/<section>/facts.md`. The [chapter map](src/kit/handbook.ts) sends readers to a relevant task in the Handbook.
