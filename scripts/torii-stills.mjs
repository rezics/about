// Render the chapter illustrations offline for first paint, disabled WebGL and lost contexts.
// A review build only needs the checked-in stills. No dev server is needed for capture.
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { build } from 'vite';
import { chapters as itinerary, illustration } from '../src/railway/stops.ts';

const size = {
  wide: [1600, 1000],
  panorama: [2240, 960],
  classic: [1360, 1100],
  tall: [430, 900],
  square: [920, 1120],
};
const railway = process.argv.includes('--railway');
const chapters = railway
  ? Object.fromEntries(itinerary.map((id, i) => [illustration(id), i / itinerary.length]))
  : { gate: 0, book: 0.411, star: 0.743 };
if (railway) chapters['sources-place'] = chapters.sources;
const directory = railway ? 'public/images/home/railway' : 'public/images/home/stills';
if (!railway) {
  const mark = 'public/favicon.svg';
  await sharp(mark).resize(32).png().toFile('public/favicon-32.png');
  await sharp(mark)
    .resize(132)
    .extend({ top: 24, left: 24, right: 24, bottom: 24, background: '#eef4f5' })
    .flatten({ background: '#eef4f5' })
    .png()
    .toFile('public/apple-touch-icon.png');
}
const [bundle] = await build({
  configFile: false,
  logLevel: 'silent',
  build: {
    write: false,
    lib: { entry: railway ? 'src/railway/scene.ts' : 'src/torii/scene.ts', name: 'Torii', formats: ['iife'] },
  },
});
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL,
  args: ['--enable-gpu', '--use-angle=gl', '--ignore-gpu-blocklist'],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.setContent('<canvas></canvas>');
  await page.addScriptTag({ content: bundle.output[0].code });
  await page.evaluate(() => {
    window.scene = window.Torii.createScene(document.querySelector('canvas'));
  });
  await mkdir(directory, { recursive: true });
  for (const [chapter, progress] of Object.entries(chapters)) {
    for (const [crop, [width, height]] of Object.entries(size)) {
      const source = await page.evaluate(
        async ({ frame, quality }) => {
          const canvas = document.querySelector('canvas');
          const gl = canvas.getContext('webgl2');
          window.scene.render(frame);
          await new Promise((resolve) => requestAnimationFrame(resolve));
          window.scene.render(frame);
          gl.finish();
          if (gl.getError() || gl.isContextLost()) throw new Error('WebGL capture failed');
          return canvas.toDataURL(quality ? 'image/webp' : 'image/png', quality).split(',')[1];
        },
        {
          // The railway posters are reduced once from a lossless capture below.
          quality: railway ? 0 : chapter === 'book' ? 0.76 : 0.81,
          frame: {
            width,
            height,
            progress,
            place: chapter === 'sources-place' ? true : undefined,
            time: 2.41,
            quality: 1,
            dpr: crop === 'tall' ? 2 : 1,
            pointer: { x: 0, y: 0, pressure: 0 },
          },
        },
      );
      if (errors.length) throw new Error(errors.join('\n'));
      const name = chapter + '-' + crop;
      const raw = Buffer.from(source, 'base64');
      const target = crop === 'tall' ? 630 : Math.round(width * 0.85);
      const data = railway
        ? await sharp(raw)
            .resize(target)
            .webp({ quality: chapter === 'gate' ? 78 : 81, effort: 5 })
            .toBuffer()
        : raw;
      console.log(name, data.byteLength);
      await writeFile(directory + '/' + name + '.webp', data);
    }
  }
  await page.evaluate(() => window.scene.dispose());
} finally {
  await browser.close();
}
