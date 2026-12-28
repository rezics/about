# What the homepage shows

REZICS is building a shared index of knowledge across fields, languages and platforms. A work, a person, a place, an idea and even a single passage can have an entry. People can follow a relationship from either end, examine its evidence and contribute what they learn. A new connection can change what someone finds in a collection they have kept for years.

Read the [vision](https://github.com/rezics/rezics-next/blob/dev/docs/overview.md), [product guide](https://docs.rezics.com/products/), [entry plan](https://github.com/rezics/rezics-next/blob/dev/docs/product-entries.md) and [first public scope](https://github.com/rezics/rezics-next/blob/dev/docs/scope.md) together. Books and hosted novels lead the release. Distinguish an indexed work, an available reading copy and a personal record. Use the guide for a product's capabilities and the roadmap for availability.

## Homepage

**Meet the story you love.** At a distance the dots look like stars. Up close they are letters. Begin with a field of type and end with six letters, REZICS. The torii marks the threshold. The [shifting text of Sunniva Dahl](https://screeneryui.com/templates/poet/) and the [depth of Penderecki's Garden](https://pendereckisgarden.pl/en) inform the original point clouds. The Milky Way, the clock at eleven and a fleeting shape caught in grains of sand draw on [Night on the Galactic Railroad](https://www.aozora.gr.jp/cards/000081/files/48222_59645.html). Let the imagery carry that influence. The subject of the journey is REZICS.

The reader follows the bend of the rails, the rising edge of a sheet of paper and the marks left by a pen. Keep the same grains in view when their meaning changes, from letters to stars and from station lights to writing. The scroll position controls both the scene and the type.

### Four movements

The four navigation links group eight addressable reading positions. The [camera timeline](src/railway/layout.ts) gives more room to the shared credit than to a change of viewpoint. Keep all eight fragments usable on direct entry and on the return trip.

1. **Departure** (`#threshold`). Set two lines inside the gate. As they part, the vanishing point of the tracks leads into the Milky Way. Hold the bend as the sleepers and surrounding type disperse.
2. **Discover** (`#catalogue`, `#compare`, `#wiki`). A drawing, a writer’s voice or a forgotten river name starts a fictional trail in [each language](src/content/railway.ts). Default to the swan. The stars align into Cygnus, then a single name bridges the film credit and the picture book. The other trails connect a pen name and two names for a river. A page rises through the letters, which change from ivory to ink and settle on the cover. Give the reader time to recognize the connection before introducing REZICS. Show what supports the claim as the telescope comes into focus.
3. **Keep** (`#library`, `#realms`, `#studio`). The lens opens onto the shelves. The compass on the book becomes a station clock. A reader elsewhere reaches the same page and leaves a mark. Carry the selected illustration and writing into the margin.
4. **Return** (`#return`). Years later, someone else's contribution changes the meaning of a familiar page. Let the open book release its letters around REZICS before seven covers unfold into the directory.

### Motion and review

- [Compose](src/railway/compose.ts) ties the shared credit to the physical edge of the paper. In still reading, present both attributions beside the printed answer.
- Let motion run continuously and give words time to settle. Keep the sky open for the title on wide screens and put the artwork below the copy on phones. No scroll snapping, timed waits or required clicks. Support reverse travel, pause, chapter links, keyboard input and still reading.
- The directory owns product breadth. Keep it full bleed over several screens. Library and Worlds share the opening with other destinations. Finish with useful footer links above the red wordmark. The product is **Worlds**. An atlas is an object within it. The handbook path still uses `atlas`.
- [Journey](src/railway/Journey.astro) owns the accessible reading. [Layout](src/railway/layout.ts) connects the eight stops to the camera. [Scene](src/railway/scene.ts) renders Three.js layers. [The controller](src/torii/home.ts) handles input and fallback.
- Review the entry, alignment, separation and return in both scroll directions. Inspect intermediate frames on phone, desktop and ultrawide screens. Run `task railway:stills` after artwork or lettering changes and check both `/en/?motion=on` and `/en/?motion=off` in a production build. The same choices and destinations must work with scripts or WebGL unavailable.

## Shared site

All eight languages use the same [homepage](src/pages/index.astro), [illustrated directory](src/torii/mosaic.ts) and [footer](src/torii/Colophon.astro). Localize the letters in the landscape, on the rails and on both pages of the manuscript along with the reading. [Lettering](src/railway/lettering.ts) supplies the same text to the live camera and stills. The gate, railway, quill and open book each need a local poster in five aspect ratios. Check the two-line title between the pillars, especially on narrow screens.

Product pages use editorial headings, paper still lifes and flat tiles in the product colours. Give each section one idea, clear space for type and an obvious next step. See [the kit](src/kit/README.md) for examples, [tokens](src/styles/tokens.css) for typography and [theme](src/kit/theme.ts) for colour.

The [content schema](src/content/schema.ts) defines the product order and shared parts. [Copy checks](tests/unit/copy.test.ts) cover the product pages. Each section links its product sources in `src/sites/<section>/facts.md`. The [chapter map](src/kit/handbook.ts) sends readers to a relevant task in the Handbook.
