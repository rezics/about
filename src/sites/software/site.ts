import site from '../../content/sites/software';
import { siteById } from '../../kit/sites';
import { kindHref } from '../../kit/content';
import { kindFields, type OnField } from '../../kit/theme';
import type { MasonryItem } from '../../kit/components/TileMasonry.astro';
import type { KindId } from '../../content/schema';
import './feedback.css';

const s = site.strings;

export const pageHref = (slug: string) => `${site.base}${slug ? `${slug}/` : ''}`;

const inner = site.pages.filter((p) => p.slug !== '');

/**
 * One teal paper per inner page, the same on the landing and in every page's ending: the kind
 * colour for 相容性, deeper and lighter teals of the photographs for the rest, alternating dark
 * and light in reading order so neighbours never share a tone (the kit's accentRamp mixes the
 * teal with the warm paper into greys). Text on each passes AA (5.9:1 or more).
 */
const pageColours: Record<string, { bg: string; on: OnField }> = {
  catalogue: { bg: '#a3c2bf', on: 'ink' },
  compatibility: { bg: kindFields.software.field, on: 'paper' },
  reviews: { bg: '#2f6468', on: 'paper' },
  updates: { bg: '#bcd2ce', on: 'ink' },
  publishing: { bg: '#8fb2b0', on: 'ink' },
  connections: { bg: '#1b3f43', on: 'paper' },
};

/** The six inner pages as tiles. */
export const pageTiles: MasonryItem[] = inner.map((p) => ({
  id: p.slug,
  name: p.label,
  line: (s.landing.pages.lines as Record<string, string>)[p.slug],
  href: pageHref(p.slug),
  ...pageColours[p.slug]!,
}));

/** A neighbouring kind as a tile in its own colour. */
export function kindTile(id: KindId, line?: string): MasonryItem {
  const k = siteById(id)!;
  return { id, name: k.name, line, href: kindHref(id), bg: kindFields[id].field, on: kindFields[id].on };
}

/** The pages after `slug` in site order (the last page leads to the next site instead). */
export function nextTiles(slug: string, count = 2): MasonryItem[] {
  const i = inner.findIndex((p) => p.slug === slug);
  return pageTiles.slice(i + 1, i + 1 + count);
}
