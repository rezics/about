# REZICS About

[about.rezics.com](https://about.rezics.com) is a static Astro site. [Design](DESIGN.md) covers the homepage and [the kit](src/kit/README.md) covers product pages.

## Local development

Use Node 22.22 or newer, Corepack and Task. Run `task install` for the pinned Yarn dependencies.

| Command | Result |
| --- | --- |
| `ABOUT_LOCALE=en task dev` | English at [localhost:4321](http://127.0.0.1:4321/) |
| `task railway:stills` | Rebuild the English posters after a scene change |
| `task torii:stills` | Rebuild the other homepage posters and icons |
| `task test` | Unit tests |
| `task check` | Type check, production build and unit and build tests |
| `task qa -- /en/ /en/books/` | Screenshots and accessibility checks in `.shots/` |
| `task e2e` | Playwright against local Cloudflare Pages |
| `task preview` | Local Pages preview at [localhost:4400/en/](http://127.0.0.1:4400/en/) |

Run `task --list` for additional commands. If Astro started in the background, use `task dev:logs` and `task dev:stop`.

## Locales and publishing

The English journey lives in [railway.en.ts](src/content/railway.en.ts). Shared content starts in Traditional Chinese. Its seven translations sit beside each source as `<module>.<locale>.ts`. [The locale test](tests/unit/locales.test.ts) checks their structure.

`task build` produces `dist/<locale>/` for all eight locales. [The Pages function](functions/%5B%5Bpath%5D%5D.ts) sends unprefixed URLs to the saved locale, browser language or English. Use a prefixed URL to share a specific version.

The Cloudflare Pages project is `rezics-about`. A remote preview needs an explicit non-production branch even when working on main. `task deploy` publishes **production**.
