# Visual novels

Compare versions of *The Tide Ledger*. The [release filter](ReleaseFilter.astro) on the landing and releases pages uses [one matching rule](releases.ts). Every selected condition applies to one row. A translated title alone cannot satisfy the language filter.

The example starts with full coverage in Traditional Chinese on PC. The second fan patch matches and needs the original PC release 1.02. Switching to console finds the publisher edition. Mobile has no match. With scripts disabled the table still shows every version and explains the initial result.

Translations follows the source version and team. Characters and Spoilers keep late revelations out of the introductory guide. Wiki shows a reproducible scene reference. Communities compares the reading order of two clubs.

## Versions and choices

The [crossing at sunset](../../kit/plates/visual-novels.svg) leads to the release filter at `#versions`. Keep the three platform results just below the `FigureRow` showing two translations. Inner pages open with a compact [`PageHead`](../../kit/components/PageHead.astro) followed by chapter tabs. On [Spoilers](../../pages/visual-novels/spoilers.astro), the sealed letter illustrates how to stop a hint before it reveals an ending.

Check full, partial and empty results with the keyboard and at phone width. Return to the landing and inspect the table with motion off. See [product sources](facts.md).
