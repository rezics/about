// Render the same opening frame offline for first paint, disabled WebGL and lost contexts.
// A review build only needs the checked-in stills. No dev server is needed for capture.
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { build } from 'vite';
import { torii } from '../src/content/torii.ts';

const size = { wide: [1536, 960], tall: [760, 1450], square: [1024, 1260] };
const directory = 'public/images/home/stills';
const mark = 'public/images/home/rezics.svg';
await sharp(mark).resize(32).png().toFile('public/images/home/icon.png');
await sharp(mark).resize(132)
  .extend({ top: 24, left: 24, right: 24, bottom: 24, background: '#eef4f5' })
  .flatten({ background: '#eef4f5' }).png().toFile('public/images/home/touch.png');
const [bundle] = await build({
  configFile: false, logLevel: 'silent',
  build: { write: false, lib: { entry: 'src/torii/scene.ts', name: 'Torii', formats: ['iife'] } },
});
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL,
  args: ['--enable-gpu', '--ignore-gpu-blocklist'],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.setContent('<canvas></canvas>');
  await page.addScriptTag({ content: bundle.output[0].code });
  await page.evaluate(() => {
    window.scene = window.Torii.createScene(document.querySelector('canvas'));
  });
  await mkdir(directory, { recursive: true });
  for (const material of Object.keys(torii.finishes)) {
    for (const light of Object.keys(torii.lights)) {
      for (const [crop, [width, height]] of Object.entries(size)) {
        const source = await page.evaluate(async frame => {
          const canvas = document.querySelector('canvas');
          const gl = canvas.getContext('webgl2');
          window.scene.render(frame);
          await new Promise(resolve => requestAnimationFrame(resolve));
          window.scene.render(frame);
          gl.finish();
          if (gl.getError() || gl.isContextLost()) throw new Error('WebGL capture failed');
          return canvas.toDataURL('image/webp', .82).split(',')[1];
        }, { width, height, light, material, progress: 0, time: 0, quality: 1, dpr: 1, reduced: true });
        if (errors.length) throw new Error(errors.join('\n'));
        const name = material + '-' + light + '-' + crop;
        const data = Buffer.from(source, 'base64');
        console.log(name, data.byteLength);
        await writeFile(directory + '/' + name + '.webp', data);
      }
    }
  }
} finally {
  await browser.close();
}
