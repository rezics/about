#!/usr/bin/env node
// After `astro build`: insert phrase breaks into CJK headings (scripts/phrase.mjs), slice the CJK font by actual use (scripts/fonts.mjs) and render one Open
// Graph image per built page into dist/og/<slug>.png (the path BaseLayout puts in og:image).
// Both read the build output, so new pages need no registration.
//   node scripts/postbuild.mjs [dist]
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { Resvg } from '@resvg/resvg-js';
import subsetFont from 'subset-font';
import { cjk, faceKeys, pages, source } from './fonts.mjs';
import { phraseHtml } from './phrase.mjs';
import { guidePlate, guideRenderer } from './cards.mjs';
import { poster } from '../src/railway/stops.ts';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.resolve(process.argv[2] ?? path.join(root, 'dist'));
// Locales built under dist/<locale>/ (scripts/build.mjs); none means one zh-Hant build at dist/.
const locales = process.argv.slice(3);

const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const meta = (html, key) => decode(html.match(new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]*content="([^"]*)"`, 'i'))?.[1] ?? '');

function h(type, style, children) {
  return { type, props: { style, children } };
}

// The homepage shares its first frame, mark and two-line heading with the site.
function coverCard(lines, latin) {
  const size = latin ? (Math.max(...lines.map((line) => line.length)) > 14 ? 70 : 78) : 56;
  return h('div', {
    width: 1200, height: 630, display: 'flex', flexDirection: 'column',
    justifyContent: 'center', alignItems: 'center', color: '#102440',
    fontFamily: latin ? 'Cormorant Garamond' : 'Noto Serif', fontWeight: latin ? 500 : 600,
  }, [
    h('div', { fontSize: size, letterSpacing: latin ? -3.7 : 0, lineHeight: latin ? .92 : 1.22 }, lines[0]),
    h('div', { fontStyle: latin ? 'italic' : 'normal', fontSize: size * 1.07, letterSpacing: latin ? -3.8 : 0, lineHeight: latin ? 1 : 1.22 }, lines[1]),
    h('div', { marginTop: 24, fontFamily: 'Archivo', fontWeight: 900, fontSize: 14, letterSpacing: 4 }, 'REZICS'),
  ]);
}

async function og(dir = dist, locale = 'zh-Hant') {
  const latin = !/^(zh|ja|ko)/.test(locale);
  const { railway } = await import('../src/content/railway' + (locale === 'zh-Hant' ? '' : '.' + locale) + '.ts');
  const list = pages(dir).map(([route, file]) => {
    const html = fs.readFileSync(file, 'utf8');
    const image = meta(html, 'og:image');
    const full = meta(html, 'og:title');
    // `頁面｜REZICS` → 頁面; the home title (`REZICS｜…`) stays whole.
    const title = full.replace(/(｜| \| )REZICS$/, '');
    const plate = !image || route === '/' ? null : guidePlate(html, route);
    return { route, out: image ? new URL(image).pathname : null, title, plate };
  });
  const text = list.map((p) => p.title).join('') + railway.title.join('') + 'REZICS…';
  const [serif600, archivo900] = await Promise.all([
    subsetFont(await source(faceKeys(locale)[1]), text, { targetFormat: 'truetype', variationAxes: { wght: 600 } }),
    subsetFont(await source('archivo'), 'REZICS…', { targetFormat: 'truetype', variationAxes: { wght: 900, wdth: 100 } }),
  ]);
  const fonts = [
    { name: 'Noto Serif', data: serif600, weight: 600, style: 'normal' },
    { name: 'Archivo', data: archivo900, weight: 900, style: 'normal' },
  ];
  const titleFonts = !latin ? [] : await Promise.all(['normal','italic'].map(async style => ({
    name:'Cormorant Garamond', weight:500, style,
    data: await subsetFont(fs.readFileSync(path.join(root,'public/fonts','cormorant-garamond-latin-500-'+style+'.woff2')),
      style === 'normal' ? text : railway.title.join(' '), {targetFormat:'truetype'}),
  })));
  const allFonts = [...fonts, ...titleFonts];
  const guide = guideRenderer(locale, allFonts, titleFonts[0] ?? fonts[0]);
  let n = 0;
  for (const p of list) {
    if (!p.out) continue;
    let png;
    if (p.plate) {
      png = await guide(p.title, p.plate);
    } else {
      const svg = await satori(coverCard(railway.title, latin), { width: 1200, height: 630, fonts: allFonts });
      const artwork = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
      png = await sharp(path.join(root, 'public', poster(locale, 'gate', 'wide')))
        .resize(1200, 630).composite([{ input: artwork }]).png().toBuffer();
    }
    const file = path.join(dist, p.out);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, png);
    n++;
  }
  console.log(`OG: ${n} images for ${locale}`);
}

// Phrase breaks first: they add no glyphs, and the font slicing reads the final HTML.
for (const locale of locales.length ? locales : [null]) {
  const dir = locale ? path.join(dist, locale) : dist;
  for (const [, file] of pages(dir)) fs.writeFileSync(file, phraseHtml(fs.readFileSync(file, 'utf8'), locale ?? 'zh-Hant'));
  await cjk(dir, locale ? { locale, base: `/${locale}` } : undefined);
  await og(dir, locale ?? 'zh-Hant');
}
