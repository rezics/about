# Manga

The [landing](../../pages/manga/index.astro) asks where to read after the season finale. In *The Tide Ledger*, the finale opens on chapter 12, returns to chapter 10 and skips chapter 11.

[Reading routes](ReadingRoutes.astro) uses the chapter labels from the adaptations example. Native radio buttons choose between reading the missing chapter and skipping ahead to chapter 13. The comparison link opens that chapter in the expanded [scene list](Chapters.astro). Native fragment navigation keeps the rose marker and nearby scenes in view with or without scripts.

The six chapters follow an edition, a reading position, a credit, the adaptation, a discussion and a shared reading list. The existing publish route explains sharing that list. [Next chapter](next.ts) keeps the sequence in sync with navigation.

## From page to screen

Keep the reflected bird in view when cropping the [cover](../../kit/plates/manga.svg). Its link goes to the reading choices at `#routes`. The six chapters use a compact `PageHead` followed by tabs. On Adaptations, [`FigureRow`](../../kit/components/FigureRow.astro) pairs the filmstrip with the introduction to the scene list. Keep the chapter targets on the list itself.

Check both reading choices with the keyboard and on a phone. Follow the link to Adaptations and verify the chapter numbers against the scene list. See [product sources](facts.md).
