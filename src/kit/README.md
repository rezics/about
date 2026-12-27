# Product pages

Start with an existing [landing](../pages/books/index.astro) or [inner page](../pages/books/editions.astro). Check the [site design](../../DESIGN.md) for the homepage.

- Register the page slug, navigation label, metadata and visible copy in `src/content/sites/<site>.ts` and its translations. Keep the URL and navigation in sync with [sites.ts](sites.ts).
- Put the route in `src/pages/`, site-specific components in `src/sites/<site>/` and images in `public/images/sites/<site>/`.
- Use [MiniSiteLayout](layouts/MiniSiteLayout.astro) for metadata, navigation and shared chrome. Pick one `PhotoHero` or `PageHead` for the h1. Build sections with the [shared components](components/).
- For a picture, supply responsive sources and a phone crop. Preload only a first visible image. See [Picture](components/Picture.astro) and [PhotoPreload](components/PhotoPreload.astro).
- Use [theme colours](theme.ts), [typography](../styles/tokens.css) and the existing [motion lifecycle](../engine/). Keep every link and all essential copy readable without JavaScript.

## Reading paths

- Use `navigation(Astro.url.pathname)` from [handbook.ts](handbook.ts) for the shared menu. Only the homepage uses the original directory. Inside the guide, each section takes its name from the [registered site](sites.ts) and its invitation from the [product guide](../content/product-guide.en.ts).
- Use `kindTiles(['books', 'manga'])` from [tiles.ts](tiles.ts) for neighbouring sections. A page can provide a short line about its own example. For individual entries, `guideEntry(kindById(id))` and `guideEntry(moduleById(id))` use the same labels as the menu and footer.
- Use [TileRow](components/TileRow.astro) for an even directory and [TileMasonry](components/TileMasonry.astro) when a page has a lead tile. Heights are minimums. Leave room above the text for a relation or a focused link’s arrow.
- End the page with [Closing](components/Closing.astro). Pass a local `title` and optional `body` when the last paragraph sets up a particular question. The [chapter map](handbook.ts) selects the handbook link by route, then by section. Check that the destination answers the question. Use `handbook(id)` for the same link within an article, or `handbookUrl(path)` for a specific section of the handbook.

Use [the project commands](../../README.md) to check the affected paths. Verify the landing, the changed page and the route back on desktop and phone.
