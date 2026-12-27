# What the homepage shows

REZICS connects works, people and knowledge across languages, cultures and fields. Show how one discovery changes what someone can find in a collection they already have. The [product handbook](https://docs.rezics.com/products/) is the reference for product roles.

## English homepage

**Meet the story you love.** A gate made of type opens onto a railway in the stars. Choose a melody or a place. Follow the same clue through the index, a map, evidence, a personal library, a community and a published contribution. Return to the station in daylight with new routes to explore.

- Let the subject fill the viewport. Frame the type and artwork side by side on wide screens and stack them on phones. The title sits inside the gate.
- Form the light from a warm centre and cooler grains. Its surroundings react as it passes. Release the particles when the view opens out. Scroll position determines the composition in both directions.
- Keep the copy, choice, chapter links and product links in HTML. A visitor can skip to the illustrated product spread, turn motion off or return to a chapter. The footer ends with the REZICS wordmark.
- [Journey](src/railway/Journey.astro) owns the chapters. [Layout](src/railway/layout.ts) sets the reading positions. [Scene](src/railway/scene.ts) renders the Three.js layers. [The controller](src/torii/home.ts) connects scrolling, keyboard navigation and still reading.

Check `/en/?motion=on` and `/en/?motion=off` in a production build. Inspect the transitions as well as the stops. The same story must be readable with WebGL or scripts unavailable.

## Shared site

The other languages retain the three-scene [homepage](src/pages/index.astro). All versions end with [the illustrated directory](src/torii/mosaic.ts) and [footer](src/torii/Colophon.astro).

Product pages use editorial headings, paper still lifes and flat tiles in the product colours. Give each section one idea, clear space for type and an obvious next step. See [the kit](src/kit/README.md) for examples, [tokens](src/styles/tokens.css) for typography and [theme](src/kit/theme.ts) for colour.

The [content schema](src/content/schema.ts) defines the product order and shared parts. [Copy checks](tests/unit/copy.test.ts) cover the product pages. The 2026 product briefs and fact tables cite the original sections of `ee22aa7:DESIGN.md`.
