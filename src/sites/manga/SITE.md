# Manga

The [landing](../../pages/manga/index.astro) asks where to read after the season finale. In *The Tide Ledger*, the finale opens on chapter 12, returns to chapter 10 and skips chapter 11.

[Reading routes](ReadingRoutes.astro) uses the chapter labels from the adaptations example. Native radio buttons choose between reading the missing chapter and skipping ahead to chapter 13. The comparison link opens that chapter in the expanded [scene list](Chapters.astro). Native fragment navigation keeps the rose marker and nearby scenes in view with or without scripts.

The six chapters follow an edition, a reading position, a credit, the adaptation, a discussion and a shared reading list. The existing publish route explains sharing that list. [Next chapter](next.ts) keeps the sequence in sync with navigation.

## Pictures

The original generated paper still lifes use charcoal panels, a rose marker and a green book band. [Picture definitions](pictures.ts) include the phone hero crop and 800 px sources for narrow high-density screens. Keep the four first visible inner photographs eager.

Check both reading choices with the keyboard and on a phone. Follow the link to Adaptations and verify the chapter numbers against the scene list. See [product sources](facts.md).
