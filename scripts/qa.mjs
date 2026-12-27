// Inspect the built pages locally. Playwright e2e covers Pages redirects.
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { preview } from 'vite';
import { fallbackLocale, locales } from '../src/kit/locales.ts';
import { freePort } from './free-port.mjs';

const paths = process.argv.slice(2);
if (!paths.length) paths.push('/en/', '/zh-Hant/', '/en/books/');
const screens = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'still', width: 390, height: 844, reducedMotion: 'reduce' },
];
const port = await freePort();
const server = await preview({
  configFile: false,
  appType: 'mpa',
  preview: { host: '127.0.0.1', port, strictPort: true },
});
const base = 'http://127.0.0.1:' + port;
let browser;
try {
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  for (const path of paths) {
    const url = new URL(path, base);
    if (url.origin !== base) throw new Error('Use local paths such as /en/books/');
    if (!locales.includes(url.pathname.split('/')[1])) url.pathname = '/' + fallbackLocale + url.pathname;
    const output = '.shots/' + url.pathname.slice(1).replace(/\/$/, '').replaceAll('/', '-');
    await mkdir(output, { recursive: true });
    const report = {};
    for (const { name, width, height, reducedMotion } of screens) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      const response = await page.goto(url.href);
      if (!response.ok()) errors.push('HTTP ' + response.status());
      await page.evaluate(() => document.fonts.ready);
      if (await page.locator('[data-voyage]').count()) {
        await page.locator('[data-ready][data-voyage], [data-voyage][data-fallback]').waitFor({ state: 'attached' });
      }
      if (name === 'still') {
        await page.evaluate(() =>
          Promise.all(
            Array.from(document.images, (image) => {
              image.loading = 'eager';
              return image.decode();
            }),
          ),
        );
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      await page.screenshot({ path: output + '/' + name + '.png', fullPage: name === 'still' });
      const { violations } = await new AxeBuilder({ page }).analyze();
      const issues = violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map((n) => n.target) }));
      report[name] = { errors, overflow, issues };
      if (errors.length || overflow > 0 || issues.some((v) => ['serious', 'critical'].includes(v.impact)))
        process.exitCode = 1;
      console.log(
        output,
        name,
        errors.length,
        'errors,',
        overflow,
        'px overflow,',
        issues.length,
        'accessibility findings',
      );
      await context.close();
    }
    await writeFile(output + '/report.json', JSON.stringify(report, null, 2) + '\n');
  }
} finally {
  await browser?.close();
  await server.close();
}
