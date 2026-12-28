# What the homepage shows

REZICS is building a shared index of knowledge across fields, languages and platforms. A work, a person, a place, an idea and even a single passage can have an entry. People can follow a relationship from either end, examine its evidence and contribute what they learn. A new connection can change what someone finds in a collection they have kept for years.

Read the [vision](https://github.com/rezics/rezics-next/blob/dev/docs/overview.md), [product guide](https://docs.rezics.com/products/), [entry plan](https://github.com/rezics/rezics-next/blob/dev/docs/product-entries.md) and [first public scope](https://github.com/rezics/rezics-next/blob/dev/docs/scope.md) together. Books and hosted novels lead the release. Distinguish an indexed work, an available reading copy and a personal record. Use the guide for a product's capabilities and the roadmap for availability.

## Homepage

**Meet the story you love.** At a distance the dots look like stars. Up close they are letters. Begin with a field of type and end with six letters, REZICS. The torii marks the threshold. The [shifting text of Sunniva Dahl](https://screeneryui.com/templates/poet/) and the [depth of Penderecki's Garden](https://pendereckisgarden.pl/en) inform the original point clouds. The Milky Way, the star chart and the clock at eleven draw on [Night on the Galactic Railroad](https://www.aozora.gr.jp/cards/000081/files/48222_59645.html). Let the imagery carry that influence. The subject of the journey is REZICS.

The railway leads to a choice a visitor can make. [Goodreads readers](https://www.reddit.com/r/goodreads/comments/1lwi1eo/) describe keeping track of what they read, finding the next book and following people whose taste they trust. [Another discussion](https://www.reddit.com/r/goodreads/comments/1ihw9u9/im_not_really_sure_what_im_doing/) illustrates how differently people use the same shelves. These accounts suggest tasks. They tell us little about how many REZICS visitors want each one. Give the site a short description and a direct route to each task, following [Nielsen Norman Group's homepage guidance](https://www.nngroup.com/articles/113-design-guidelines-homepage-usability/). Save examples, comparisons and detailed explanations for the linked guides.

### Five destinations

The homepage score starts only on request. Keep the same player available during motion and still reading, with a second control in the footer. Stop playback on leaving the page.

The [camera timeline](src/railway/layout.ts) keeps eight addressable reading positions. Maintain every fragment on direct entry and on the return trip. Keep the shortcut to the full directory available throughout the journey.

1. **Start** (`#threshold`). Set two lines inside the gate, followed by the purpose of the index. As they part, the vanishing point leads into the Milky Way.
2. **Explore** (`#catalogue`, `#compare`, `#wiki`). Lower the eye until the rails enter from the near corners. Two successive lines of type rise over the sleepers. Each becomes legible, holds and dissolves into stars. Five lights on a tilted star chart link to books, manga, anime, games and visual novels. Keep the question in the clear centre. The scale turns behind the telescope as the camera approaches the small eyepiece from behind.
3. **Library** (`#library`). Look up the tube toward the sky. Reveal the shelves within the rim of the eyepiece. Set the reading list and the bookmark on either side of the book. Group them above the book on phones. Link straight to the library guide.
4. **Community** (`#realms`). The compass on the book becomes a station clock. Someone else has read the story too. Offer a way to meet other readers. Travel under the dial and between the lamps until dawn breaks at the end of the tracks.
5. **Create** (`#studio`, `#return`). Light from the rails gathers into a quill. It writes the opening line on the right-hand page. Pull back from the words to reveal the whole book. Let the open book release its letters around REZICS before seven covers unfold into the directory.

### Motion and review

- [Passage](src/railway/passage.ts) samples the printed strokes and projects the type and its loose grains together. [Compose](src/railway/compose.ts) ties the gate, chart, signature and closing wordmark to scroll position. The accessible heading supplies both lines in the still view.
- [The star chart](src/railway/route.ts) shares its axes with the chapter links and the last grains of the railway. [The manuscript](src/railway/manuscript.ts) projects each letter and the nib onto the same curved page. Check both alignments while scrolling in either direction.
- Let motion run continuously and give words time to settle. Keep the sky open for the title on wide screens and put the artwork below the copy on phones. No scroll snapping, timed waits or required clicks. Support reverse travel, pause, chapter links, keyboard input and still reading.
- The directory owns product breadth. Keep it full bleed over several screens. Library and Worlds share the opening with other destinations. Finish with useful footer links above the red wordmark. The product is **Worlds**. An atlas is an object within it.
- [Journey](src/railway/Journey.astro) owns the accessible reading. [Layout](src/railway/layout.ts) connects the eight stops to the camera. [Scene](src/railway/scene.ts) renders Three.js layers. [The controller](src/torii/home.ts) handles input and fallback.
- Review the entry, alignment, separation and return in both scroll directions. Inspect intermediate frames on phone, desktop and ultrawide screens. Run `task railway:stills` after artwork or lettering changes and check both `/en/?motion=on` and `/en/?motion=off` in a production build. The same destinations must work with scripts or WebGL unavailable.

## Shared site

All eight languages use the same [homepage](src/pages/index.astro), [illustrated directory](src/torii/mosaic.ts) and [footer](src/torii/Colophon.astro). Localize the letters in the landscape, on the rails and in the manuscript along with the reading. [Lettering](src/railway/lettering.ts) supplies the same text to the live camera and stills. The gate, railway, quill and open book each need a local poster in five aspect ratios. Check the two-line title between the pillars, especially on narrow screens.

The header opens a wall of illustrated links from the selected tab. Fit all four rows below the header on desktop and give the same links room to scroll on a phone. The main action opens the REZICS site in the current language.

Product pages use editorial headings, paper still lifes and quiet crops of the same prints behind the type. Give each section one idea, clear space for type and an obvious next step. See [the kit](src/kit/README.md) for examples, [tokens](src/styles/tokens.css) for typography and [theme](src/kit/theme.ts) for colour.

The [content schema](src/content/schema.ts) defines the product order and shared parts. [Copy checks](tests/unit/copy.test.ts) cover the product pages. Each section links its product sources in `src/sites/<section>/facts.md`. Sources are for authors. The [reading paths](src/kit/navigation.ts) keep visitors in About, with a [product index](src/pages/products/index.astro) for features that share a page.
