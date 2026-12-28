import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { locales, sourceLocale } from '../../src/kit/locales';
import { pageHref, sites } from '../../src/kit/sites';

const dist = new URL('../../dist/', import.meta.url);
const built = locales.filter(locale => existsSync(new URL(`${locale}/index.html`, dist)));
const html = (route: string, locale = sourceLocale) =>
  readFileSync(new URL(locale + route + (route.endsWith('/') ? 'index.html' : ''), dist), 'utf8');
const attrs = (tag: string) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));

const text = (html = '') => html.replace(/<[^>]*>/g, '').trim();

const guides = sites.flatMap(site => {
  const tabs = site.pages.map(page => pageHref(site, page));
  return tabs.map(route => ({
    route, plate: route === '/books/library/' ? 'library' : site.id,
    cover: route === site.base || route === '/books/library/', tabs,
  }));
});
guides.push({ route: '/404.html', plate: 'missing', cover: true, tabs: [] });

function checkIllustration(container: string, width: number, height: number) {
  const image = attrs(container.match(/<img\b[^>]*>/)?.[0] ?? '');
  expect(image).toMatchObject({ width: String(width), height: String(height), alt: '' });
  const src = image.src ?? '';
  expect(src).toMatch(/^\/[^?]+\.svg(?:\?.*)?$/);
  expect(existsSync(new URL(src.slice(1), dist)), src).toBe(true);
  return image;
}

describe.skipIf(!built.length)('illustrated guides', () => {
  test.each(guides)('$route opens on its own print and links to its chapters', ({ route, plate, cover, tabs }) => {
    for (const locale of built) {
      const page = html(route, locale);
      const body = attrs(page.match(/<body\b[^>]*>/)?.[0] ?? '');
      expect(body['data-plate'], locale).toBe(plate);
      expect('data-cover' in body, locale).toBe(cover);

      const main = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
      const openings = main.match(/<section\b[^>]*class="(?:cover|phead)(?: [^"]*)?"[^>]*>[\s\S]*?<\/section>/g) ?? [];
      expect(openings, locale).toHaveLength(1);
      const opening = openings[0]!;
      expect(text(opening.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0]), locale).toBeTruthy();
      if (cover) {
        expect(attrs(opening.split('>')[0]!)['data-plate']).toBe(plate);
        const copy = opening.split('class="cover__copy"')[1] ?? '';
        expect(text(copy.match(/class="cover__lede"[^>]*>([\s\S]*?)<\/p>/)?.[1]), locale).toBeTruthy();
        const print = opening.match(/<div\b[^>]*class="cover__window"[\s\S]*?<\/svg>/)?.[0] ?? '';
        expect(print).toContain('aria-hidden="true"');
        expect(print).toMatch(/<svg\b[^>]*viewBox="0 0 1600 960"/);
        expect(print).toContain('data-plane="near"');
        expect(print).toContain('data-plane="far"');
        const actions = copy.match(/class="cover__act"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? '';
        const primary = actions.match(/<a\b[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';
        expect(text(primary), locale).toBeTruthy();
        const href = attrs(primary).href ?? '';
        if (plate === 'missing') expect(href).toBe(`/${locale}/`);
        else {
          expect(href).toMatch(/^#[\w-]+$/);
          expect(main.slice(main.indexOf(opening) + opening.length)).toContain(`id="${href.slice(1)}"`);
        }
      } else {
        const image = checkIllustration(opening.split('class="phead__art"')[1] ?? '', 1600, 960);
        expect(image.loading).not.toBe('lazy');
      }

      const bars = main.match(/<nav\b[^>]*data-sitebar\b[^>]*>[\s\S]*?<\/nav>/g) ?? [];
      if (tabs.length > 1) {
        expect(bars, locale).toHaveLength(1);
        expect(main.indexOf(bars[0]!)).toBeGreaterThan(main.indexOf(opening));
        const links = [...bars[0]!.matchAll(/<a\b[^>]*class="sitebar__tab"[^>]*>/g)].map(m => attrs(m[0]));
        expect(links.map(a => a.href)).toEqual(tabs.map(path => `/${locale}${path}`));
        expect(links.filter(a => a['aria-current'] === 'page').map(a => a.href)).toEqual([`/${locale}${route}`]);
      } else {
        expect(main).not.toContain('class="sitebar__tabs"');
      }
      for (const [row] of main.matchAll(/<section\b[^>]*class="prow\s[^"]*"[^>]*>[\s\S]*?<\/section>/g)) {
        const image = checkIllustration(row.split('class="prow__pic"')[1] ?? '', 600, 420);
        expect(image.loading).toBe('lazy');
      }
    }
  });
});

describe.skipIf(!built.includes(sourceLocale))('shared module family', () => {
  test.each(['universal-index', 'community', 'zones', 'create', 'trust'])('%s has one ring with the current module unlinked', current => {
    const page = html(`/engine/${current}/`);
    const ring = page.match(/<nav\b[^>]*class="ring\b[^"]*"[\s\S]*?<\/nav>/)![0];
    expect(ring).toContain('你在這裡');
    expect(ring).toContain('href="/zh-Hant/engine/"');
    expect(ring.match(/aria-current="page"/g)).toHaveLength(1);
    expect(ring).not.toContain(`href="/zh-Hant/engine/${current}/"`);
    for (const other of ['universal-index', 'community', 'zones', 'create', 'trust'].filter(id => id !== current)) expect(ring).toContain(`href="/zh-Hant/engine/${other}/"`);
  });
  test('footer retains the privacy sentence without the type colophon', () => {
    const footer = html('/engine/').match(/<footer[\s\S]*?<\/footer>/)![0];
    expect(footer).toContain('本站不做流量分析');
    expect(footer).not.toMatch(/Noto|Manrope/);
  });
});
