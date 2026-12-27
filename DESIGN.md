# What the homepage shows

REZICS connects works, people and knowledge across languages, cultures and fields. Show how one discovery changes what someone can find in a collection they already have. The [product handbook](https://docs.rezics.com/products/) is the reference for product roles.

## English homepage

**Meet the story you love.** Choose a melody or a place. The same question travels from a game or a film to an earlier performance or a lost platform. A stranger supplies evidence. Years later another reader finds the contribution in a collection they already had.

- Give the letter gate, tracks and sky the whole viewport. Keep the light small. At the bend it recedes into the Milky Way. Two banks of dust briefly suggest Cygnus, without borders or connecting lines. The warm current underneath becomes the river in Worlds.
- Let the map lead to the telescope, the lens open onto Library and the cover compass become a clock at eleven. Visit just one platform in the stars. After it, show the listener’s record or the projectionist’s film reel. Its marks become type, then a quill. The last volume opens into the two illustrated covers.
- Keep choices, reading positions and links in HTML. Scroll sets the composition in both directions. Visitors can skip to the directory, pause the ambient movement, read without motion and return to any chapter.
- [Journey](src/railway/Journey.astro) owns the two readings. [Layout](src/railway/layout.ts) sets their timing. [Scene](src/railway/scene.ts) renders the Three.js layers. [The controller](src/torii/home.ts) connects scrolling, keyboard navigation and still reading.

The [product vision](https://github.com/rezics/rezics-next/blob/dev/docs/overview.md) supplies the question. The starlit river, the hour on the clock and the fleeting shape in the sand draw on chapters VII and VIII of [Night on the Galactic Railroad](https://www.aozora.gr.jp/cards/000081/files/48222_59645.html). The examples and inscriptions are fictional.

Check `/en/?motion=on` and `/en/?motion=off` in a production build. Inspect the transitions as well as the stops. The same story must be readable with WebGL or scripts unavailable.

## Shared site

The other languages retain the three-scene [homepage](src/pages/index.astro). All versions end with [the illustrated directory](src/torii/mosaic.ts) and [footer](src/torii/Colophon.astro).

Product pages use editorial headings, paper still lifes and flat tiles in the product colours. Give each section one idea, clear space for type and an obvious next step. See [the kit](src/kit/README.md) for examples, [tokens](src/styles/tokens.css) for typography and [theme](src/kit/theme.ts) for colour.

The [content schema](src/content/schema.ts) defines the product order and shared parts. [Copy checks](tests/unit/copy.test.ts) cover the product pages. Each section links its product sources in `src/sites/<section>/facts.md`. The [chapter map](src/kit/handbook.ts) sends readers to a relevant task in the Handbook.
