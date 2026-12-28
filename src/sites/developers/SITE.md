# Developers

[Pages](../../pages/developers/) · [English copy](../../content/sites/developers.en.ts) · [Sources](facts.md)

Begin with a bookseller offering one French paperback to two audiences.
[SaveLink](SaveLink.astro) switches between English and French anchors using
native radio controls. The blue marks show the localized path, language and
label. Copying the sample preserves the original HTML and shared edition ID.
The example renders text and sends no requests.

The six routes take the reader from inspecting an edition to exploring the
workspace. Follow the API for a typed read, MCP for a local host and Apps for
a reader-approved status snapshot. The Wiki route checks a translator credit.
Zones builds two pages for a club. Open source points into the checkout.

The [brass compass](../../kit/plates/developers.svg) marks the landing.
Its cover link goes to `#save-link`. Use a compact `PageHead` on the six
inner pages. Below the tabs, [`FigureRow`](../../kit/components/FigureRow.astro)
introduces the MCP adapter, app permissions, Wiki credit checks and club pages.

Check that the anchor wraps, both language labels fit and keyboard focus
stays visible with scripts disabled.
