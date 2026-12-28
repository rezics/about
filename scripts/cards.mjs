// The same full-width print and centered crop as Cover. The build renders each
// illustration once, then reuses its pixels across chapters and languages.
import { readFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { loadDefaultJapaneseParser } from 'budoux';
import { Blob, Face, Font } from 'harfbuzzjs';
import satori from 'satori';
import sharp from 'sharp';

const backgrounds = new Map();
const raw = { width: 1200, height: 630, channels: 4 };
const mark = 'data:image/svg+xml;base64,' + readFileSync(new URL('../public/favicon.svg', import.meta.url)).toString('base64');
const japanese = loadDefaultJapaneseParser();

function background(id) {
  if (!backgrounds.has(id)) {
    const svg = readFileSync(new URL(`../src/kit/plates/${id}.svg`, import.meta.url));
    const image = new Resvg(svg, { fitTo: { mode: 'width', value: raw.width }, font: { loadSystemFonts: false } }).render();
    const stride = raw.width * raw.channels;
    const top = (image.height - raw.height) / 2;
    backgrounds.set(id, image.pixels.subarray(top * stride, (top + raw.height) * stride));
  }
  return backgrounds.get(id);
}

export function guidePlate(html, route) {
  const body = html.match(/<body\b[^>]*>/)?.[0] ?? '';
  const id = body.match(/data-plate="([a-z0-9-]+)"/)?.[1];
  const color = body.match(/--print-ink:\s*(#[0-9a-f]{6})/i)?.[1];
  const focus = body.match(/--focus-x:\s*([\d.]+)%/)?.[1];
  if (!id || !color || !focus) throw new Error(`${route}: missing the guide's illustration or colour tokens`);
  return { id, color, right: Number(focus) < 50 };
}

function titleWords(title, locale, measure) {
  if (!/^(zh|ja)/.test(locale)) return title.split(/(?<=[\s-])(?=\S)/);
  const segmenter = new Intl.Segmenter(locale, { granularity: 'word' });
  // Keep Japanese particles with their phrase. Use word boundaries for
  // long compounds and Chinese, where a Latin name must stay together.
  const chunks = locale === 'ja' ? japanese.parse(title) : [title];
  return chunks.flatMap(chunk => {
    if (locale === 'ja' && measure(chunk) <= 8) return [chunk];
    const starts = [...segmenter.segment(chunk)].filter(s => s.isWordLike).map(s => s.index);
    starts[0] = 0;
    return starts.map((start, i) => chunk.slice(start, starts[i + 1]));
  });
}

// For each font size, find the breaks with the least squared spare space.
// This balances the title without truncating a word or shrinking every card.
export function fitTitle(title, locale, measure) {
  const east = /^(zh|ja|ko)/.test(locale);
  const words = titleWords(title, locale, measure).map(text => {
    return { text, width: measure(text), end: measure(text.trimEnd()) };
  });
  const lineHeight = east ? 1.3 : 1.02;
  for (let size = east ? 82 : 90; size > 0; size--) {
    const rows = [{ cost: 0, lines: [] }];
    for (let i = 0; i < words.length && rows[i]; i++) {
      let width = 0, line = '';
      for (let j = i; j < words.length; j++) {
        const spare = 468 / size - width - words[j].end;
        if (spare < 0) break;
        width += words[j].width;
        line += words[j].text;
        const cost = rows[i].cost + spare ** 2;
        if (!rows[j + 1] || rows[j + 1].cost > cost)
          rows[j + 1] = { cost, lines: [...rows[i].lines, line.trim()] };
      }
    }
    const lines = rows[words.length]?.lines;
    if (lines && lines.length * size * lineHeight <= 338) return { lines, size, lineHeight };
  }
  throw new Error(`Cannot fit guide title: ${title}`);
}

const div = (style, children) => ({ type: 'div', props: { style, children } });

export function guideRenderer(locale, fonts, face) {
  const font = new Font(new Face(new Blob(face.data)));
  const tracking = /^(zh|ja|ko)/.test(locale) ? 0 : -.025;
  const measure = text => [...text].reduce((width, c) =>
    width + font.glyphHAdvance(font.nominalGlyph(c.codePointAt(0))) / font.face.upem + tracking, 0);
  return async (title, { id, color, right }) => {
    const { size, lineHeight, lines } = fitTitle(title, locale, measure);
    const text = div({ width: 504, height: 470, paddingLeft: 8, display: 'flex', flexDirection: 'column', justifyContent: 'center', color }, [
      div({ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 34 }, [
        { type: 'img', props: { width: 46, height: 46, src: mark } },
        div({ fontFamily: 'Archivo', fontWeight: 900, fontSize: 24, letterSpacing: 5 }, 'REZICS'),
      ]),
      ...lines.map(line => div({
        fontFamily: face.name, fontWeight: face.weight, fontSize: size,
        lineHeight, letterSpacing: size * tracking, whiteSpace: 'nowrap',
      }, line)),
    ]);
    const svg = await satori(text, { width: 504, height: 470, fonts });
    const picture = new Resvg(svg, { font: { loadSystemFonts: false } });
    const box = picture.innerBBox();
    if (!box || box.x < 0 || box.y < 0 || box.x + box.width > 504 || box.y + box.height > 470)
      throw new Error(`${locale}/${id}: social card overflow for “${title}”`);
    return sharp(background(id), { raw })
      .composite([{ input: picture.render().asPng(), left: right ? 644 : 66, top: 80 }])
      .removeAlpha().png().toBuffer();
  };
}
