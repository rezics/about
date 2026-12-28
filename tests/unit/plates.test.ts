import { Resvg } from '@resvg/resvg-js';
import { expect, test } from 'vitest';
import { plateFor } from '../../src/kit/plates';
import { sites } from '../../src/kit/sites';

const artwork = import.meta.glob<string>('../../src/kit/{plates,figures}/*.svg', {
  eager: true, query: '?raw', import: 'default',
});

test('each illustrated opening has a source for the cover and the chapter crop', () => {
  const openings = [...sites.map(site => site.base), '/books/library/', '/404.html'];
  const ids = new Set<string>();
  for (const path of openings) {
    const plate = plateFor(path);
    if (!plate) throw new Error(`No cover registered for ${path}`);
    expect(plate.url, path).toBeTruthy();
    expect(artwork[`../../src/kit/plates/${plate.id}.svg`], path).toBeTruthy();
    expect(plate.focus, path).toBeGreaterThan(0);
    expect(plate.focus, path).toBeLessThan(1600);
    expect(plate.focus < 800, path).toBe(Boolean(plate.right));
    ids.add(plate.id);
  }
  expect(ids.size).toBe(openings.length);
});

test.each(Object.entries(artwork))('%s is a self-contained print with resolvable references', (path, svg) => {
  const drawing = new Resvg(svg, { font: { loadSystemFonts: false } });
  expect([drawing.width, drawing.height]).toEqual(path.includes('/plates/') ? [1600, 960] : [600, 420]);
  expect(svg).not.toMatch(/<(?:text|image|script|foreignObject)\b|href="(?!#)|url\((?!#)/);
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]!);
  expect(new Set(ids).size).toBe(ids.length);
  for (const [, id] of svg.matchAll(/(?:href="#|url\(#)([^")]+)/g)) expect(ids, path).toContain(id);
});
