# Product pages

Start with an existing [landing](../pages/books/index.astro) or [inner page](../pages/books/editions.astro). Check the [site design](../../DESIGN.md) for the homepage.

- Register the page slug, navigation label, metadata and visible copy in `src/content/sites/<site>.ts` and its translations. Keep the URL and navigation in sync with [sites.ts](sites.ts).
- Put the route in `src/pages/`, site-specific components in `src/sites/<site>/` and images in `public/images/sites/<site>/`.
- Use [MiniSiteLayout](layouts/MiniSiteLayout.astro) for metadata, navigation and shared chrome. Pick one `PhotoHero` or `PageHead` for the h1. Build sections with the [shared components](components/).
- For a picture, supply responsive sources and a phone crop. Preload only a first visible image. See [Picture](components/Picture.astro) and [PhotoPreload](components/PhotoPreload.astro).
- Use [theme colours](theme.ts), [typography](../styles/tokens.css) and the existing [motion lifecycle](../engine/). Keep every link and all essential copy readable without JavaScript.

Use [the project commands](../../README.md) to check the affected paths. Verify the landing, the changed page and the route back on desktop and phone.
