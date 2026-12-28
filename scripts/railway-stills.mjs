// Render first paint, still reading and the WebGL fallback with the live camera.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import subsetFont from 'subset-font';
import { build } from 'vite';
import { locales, sourceLocale } from '../src/kit/locales.ts';
import { chapters, illustration, poster } from '../src/railway/stops.ts';
import { characters, lettering } from '../src/railway/lettering.ts';
import { faceKeys, source } from './fonts.mjs';

const size = {
  wide: [1600, 1000],
  panorama: [2240, 960],
  classic: [1360, 1100],
  tall: [430, 900],
  square: [920, 1120],
};

const chosen = process.argv.slice(2);
if (chosen.some((locale) => !locales.includes(locale))) throw new Error('Unknown locale');

const [bundle] = await build({
  configFile: false,
  logLevel: 'silent',
  build: {
    write: false,
    lib: { entry: 'src/railway/scene.ts', name: 'Torii', formats: ['iife'] },
  },
});
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL,
  args: ['--enable-gpu', '--use-angle=gl', '--ignore-gpu-blocklist'],
});

async function render(locale) {
  const suffix = locale === sourceLocale ? '' : '.' + locale;
  const copy = await import('../src/content/railway' + suffix + '.ts');
  const text = lettering(copy, locale);
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.setContent('<canvas></canvas>');
  await page.addScriptTag({ content: bundle.output[0].code });
  await mkdir(path.dirname('public' + poster(locale, 'gate', 'wide')), { recursive: true });
  if (text.font) {
    const glyphs = characters(text).filter((c) => c.codePointAt(0) > 0x2e7f).join('');
    const subset = await subsetFont(await source(faceKeys(locale)[1]), glyphs, {
      targetFormat: 'woff2', variationAxes: { wght: 500 },
    });
    await writeFile('public' + text.font, subset);
    await page.evaluate(async (data) => {
      document.fonts.add(await new FontFace('Railway Ink', 'url(data:font/woff2;base64,' + data + ')').load());
    }, subset.toString('base64'));
  }
  await page.evaluate((writing) => {
    window.scene = window.Torii.createScene(document.querySelector('canvas'), false, writing);
  }, text);
  for (const [index, id] of chapters.entries()) {
    const name = illustration(id);
    if (locale !== 'en' && poster(locale, name, 'wide') === poster('en', name, 'wide')) continue;
    for (const [crop, [width, height]] of Object.entries(size)) {
      const image = await page.evaluate(async (frame) => {
        const canvas = document.querySelector('canvas');
        const gl = canvas.getContext('webgl2');
        window.scene.render(frame);
        await new Promise((resolve) => requestAnimationFrame(resolve));
        window.scene.render(frame);
        gl.finish();
        if (gl.getError() || gl.isContextLost()) throw new Error('WebGL capture failed');
        return canvas.toDataURL('image/png').split(',')[1];
      }, {
        width, height, progress: index / chapters.length, time: 2.41,
        quality: 1, poster: true, dpr: crop === 'tall' ? 2 : 1,
        pointer: { x: 0, y: 0, pressure: 0 },
      });
      if (errors.length) throw new Error(errors.join('\n'));
      const target = 'public' + poster(locale, name, crop);
      const data = await sharp(Buffer.from(image, 'base64'))
        .resize(crop === 'tall' ? 630 : Math.round(width * 0.85))
        .webp({ quality: name === 'gate' ? 78 : 81, effort: 5 })
        .toFile(target);
      console.log(target, data.size);
    }
  }
  await page.evaluate(() => window.scene.dispose());
  await page.close();
}
try {
  for (const locale of chosen.length ? chosen : locales) await render(locale);
} finally {
  await browser.close();
}
