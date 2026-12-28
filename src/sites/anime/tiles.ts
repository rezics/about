// Tiles of the anime site (SITE.md "Theme"): the site's own pages take shades and tints of the
// accent from the kit's ramp (each with AA text), neighbouring kinds take their own colour.
import type { MasonryItem } from '../../kit/components/TileMasonry.astro';
import { accentRamp } from '../../kit/color';
import { kindById, kindHref } from '../../kit/content';
import { guideEntry } from '../../kit/navigation';
import { kindFields } from '../../kit/theme';
import type { KindId } from '../../content/schema';
import site from '../../content/sites/anime';

const ramp = accentRamp(kindFields.anime.field);
/** Ramp stops: 0 the accent, 1 and 3 light tints, 2 and 4 deep shades, 5 a mid tint. */
export const tone = (i: number) => ramp[i % ramp.length]!;

const lines = new Map(site.strings.landing.pages.lines.map((l) => [l.slug, l.line]));

/** A tile for one of the site's own pages, in ramp stop `stop`. */
export function pageTile(slug: string, stop: number): MasonryItem {
  const page = site.pages.find((p) => p.slug === slug);
  if (!page) throw new Error(`anime: no page '${slug}'`);
  const { bg, on } = tone(stop);
  return { id: slug, name: page.label, line: lines.get(slug), href: `${site.base}${slug}/`, bg, on };
}

const neighbourLines = new Map(site.strings.landing.neighbours.tiles.map((t) => [t.to, t.label]));

/**
 * A tile for a neighbouring kind, in its own colour. Its line says what the kind is to anime (the
 * landing's neighbour labels), not the kind's summary, which the header's panel already shows.
 */
export function kindTile(id: KindId, line?: string): MasonryItem {
  const k = guideEntry(kindById(id));
  return { id, name: k.name, line: line ?? neighbourLines.get(id) ?? k.summary, href: kindHref(id), bg: kindFields[id].field, on: kindFields[id].on };
}
