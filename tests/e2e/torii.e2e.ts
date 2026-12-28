import { expect, test, type Page } from '@playwright/test';
import { actAt, acts, lengthInScreens, stops } from '../../src/railway/layout';
import { chapters } from '../../src/railway/stops';

const waitForArt = (page: Page) =>
  expect(page.locator('[data-voyage][data-ready]')).toHaveCount(1, { timeout: 18_000 });

async function checkSpread(page: Page) {
  await expect(page.locator('[data-print]')).toHaveCount(18);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const index = document.getElementById('products')!;
        const r = index.getBoundingClientRect();
        if (index.inert || Math.abs(r.top) > 1 || r.height < 2 * innerHeight) return false;
        const px = (n: number) => Math.round(n * devicePixelRatio);
        const area = [...index.querySelectorAll('[data-print]')].reduce((sum, item) => {
          const b = item.getBoundingClientRect();
          return sum + (px(b.right) - px(b.left)) * (px(b.bottom) - px(b.top));
        }, 0);
        return area === px(innerWidth) * (px(r.bottom) - px(r.top));
      }),
    )
    .toBe(true);
}

test('the chosen starting point survives a visit to its local guide', async ({ page }) => {
  await page.goto('/zh-Hant/');
  await waitForArt(page);
  await page.locator('.chapter-gate .journey-link').press('Enter');
  const work = page.locator('.paths [value="work"]');
  await expect(work).toBeFocused();
  await work.press('ArrowRight');
  const person = page.locator('.paths [value="person"]');
  await expect(person).toBeChecked();
  await page.locator('#catalogue .next').press('Enter');
  await expect(page.locator('#compare .journey-link')).toBeFocused();
  await expect(page.locator('#compare [data-reading="person"]')).toBeInViewport();
  await page.locator('.track a[href="#catalogue"]').press('Enter');
  await expect(person).toBeFocused();
  await page.locator('#catalogue .journey-link[href^="/"]').click();
  await expect(page).toHaveURL(/\/zh-Hant\/engine\/universal-index\/$/);
  await page.goBack();
  await waitForArt(page);
  await expect(page.locator('#catalogue')).not.toHaveAttribute('inert');
  await expect(person).toBeChecked();
  await expect(page.locator('#catalogue [data-reading="person"]')).toBeInViewport();
});

test('the keyboard can skip to the full-bleed spread, open a title and return', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 810 });
  await page.goto('/');
  await waitForArt(page);
  await page.locator('.instruments .toward').press('Enter');
  await checkSpread(page);
  await expect(page.locator('[data-print]').first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/zh-Hant\/books\/library\/$/);
  await page.goBack();
  await waitForArt(page);
  await checkSpread(page);
  await page.keyboard.press('End');
  await expect(page.locator('footer .signature')).toBeInViewport();
  await page.locator('.return').press('Enter');
  await expect(page.locator('.chapter-gate .journey-link')).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('a rotation and a change of motion preference preserve the chosen chapter', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/zh-Hans/');
  await waitForArt(page);
  await page.locator('.stillness').click();
  await page.locator('.track a[href="#library"]').press('Enter');
  await expect(page.locator('#library .journey-link')).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.stillness')).toHaveAttribute('data-still');
  await expect(page.locator('#library')).not.toHaveAttribute('inert');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('[data-voyage]')).toHaveAttribute('data-fallback', 'static');
  await expect(page.locator('#library .journey-link')).toBeInViewport();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('#library')).not.toHaveAttribute('inert');
  await expect(page.locator('.track a[href="#library"]')).toHaveAttribute('aria-current', 'step');
});

test('stopping between scenes never strands a live reading link at partial contrast', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/fr/');
  await waitForArt(page);
  // The book cover and the lens are both part of Discover.
  for (const [position, id] of [[3.93, 'compare'], [4.62, 'wiki']] as const) {
    await page.evaluate((q) => window.scrollTo({ top: innerHeight * q, behavior: 'instant' }), position);
    const reading = page.locator('.chapter:not([inert])');
    await expect(reading).toHaveId(id);
    await expect(reading.locator('.chapter-text')).toHaveCSS('opacity', '1');
    await expect(reading.locator('.journey-link').first()).toBeInViewport();
    await expect(page.locator('.track [aria-current="step"]')).toHaveAttribute('href', '#catalogue');
  }
});

test('without WebGL a small screen can still read, browse and follow links', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null }),
  );
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/de/?motion=on');
  await expect(page.locator('[data-voyage]')).toHaveAttribute('data-fallback', 'webgl');
  await expect(page.locator('.stillness')).toBeHidden();
  await expect(page.locator('.enable-motion')).toBeHidden();
  await expect(page.locator('h1')).toBeInViewport();
  await expect(page.locator('.plate img').first()).toHaveJSProperty('complete', true);
  // A software fallback must not need another compositor tick to reveal the text.
  await expect(page.locator('#library .plate')).toHaveCSS('transition-property', 'none');
  await expect(page.locator('#return .plate img')).toHaveJSProperty('loading', 'eager');
  await expect(page.locator('[data-print="apis"] img')).toHaveJSProperty('loading', 'eager');
  await expect(page.locator('#library .chapter-text')).toHaveCSS('visibility', 'visible');
  await page.locator('.chapter-gate .journey-link').click();
  await expect(page.locator('#catalogue .paths')).toBeInViewport();
  await page.locator('.paths [value="question"]').check();
  await page.locator('#catalogue .next').click();
  await expect(page.locator('#compare [data-reading="question"]')).toBeInViewport();
  await page.locator('[data-print="anime"]').click();
  await expect(page).toHaveURL(/\/de\/anime\/$/);
});

test('reduced motion skips the 3D download and has an explicit opt-in', async ({ page }) => {
  const workers: string[] = [];
  page.on('worker', (w) => workers.push(w.url()));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zh-Hans/');
  await expect(page.locator('.stillness')).toBeHidden();
  await expect(page.locator('.chapter .plate')).toHaveCount(8);
  await expect(page.locator('.static-tools .toward')).toBeInViewport();
  expect(workers).toHaveLength(0);
  await page.locator('.enable-motion').click();
  await waitForArt(page);
  expect(new URL(page.url()).searchParams.get('motion')).toBe('on');
  await page.locator('.disable-motion').click();
  await expect(page.locator('.enable-motion')).toBeVisible();
  await page.goto('/zh-Hans/#products');
  await checkSpread(page);
});

test('a chapter and choice made before the scripts arrive survive startup', async ({ page }) => {
  let resume!: () => void;
  const held = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route('**/_astro/*.js', async (route) => {
    await held;
    await route.continue();
  });
  try {
    await page.goto('/ja/', { waitUntil: 'commit' });
    await expect(page.locator('.track a[href="#catalogue"]')).toBeInViewport({ timeout: 12000 });
    await page.locator('.chapter-gate .journey-link').click();
    await expect(page.locator('#catalogue-title')).toBeInViewport();
    await page.locator('.paths [value="question"]').check();
    await expect(page.locator('.voyage')).not.toHaveAttribute('data-live');
  } finally {
    resume();
  }
  await waitForArt(page);
  await expect(page.locator('#catalogue')).not.toHaveAttribute('inert');
  await expect(page.locator('#catalogue [data-reading="question"]')).toBeInViewport();
});

test('script-free pages link the chapters, the mural and the footer', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 390, height: 844 } });
  await page.goto('/ko/');
  expect(await page.evaluate(() => document.body.scrollWidth)).toBe(390);
  await expect(page.locator('.enable-motion')).toBeHidden();
  await page.locator('.static-tools .toward').click();
  await expect(page.locator('[data-print="books"]')).toBeInViewport();
  await expect(page.locator('[data-print="books"]')).toHaveAttribute('href', '/ko/books/library/');
  await page.locator('.return').click();
  await expect(page.locator('h1')).toBeInViewport();
  await page.close();
});

test('the English railway reaches every stop by scroll and returns from the printed index', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/?motion=on');
  await waitForArt(page);
  await expect(page.locator('.disable-motion')).toHaveAccessibleName('Still view');
  const current = page.locator('.track [aria-current=step]');
  for (const [n, stop] of chapters.entries()) {
    await page.evaluate((d) => window.scrollTo({ top: d * innerHeight, behavior: 'instant' }), stops[n]! * lengthInScreens);
    const act = actAt(n);
    await expect(current).toHaveAttribute('href', '#' + chapters[acts[act]!]);
    await expect(page.locator('.now-reading')).toHaveText(String(act + 1).padStart(2, '0') + ' / ' + acts.length);
    await expect(page.locator('.railway .chapter:not([inert])')).toHaveId(stop);
    for (const link of await page.locator('#' + stop + ' .journey-link').all()) await expect(link).toBeInViewport();
    if (stop === 'catalogue') {
      await expect(page.getByRole('radio', { name: 'A work' })).toBeChecked();
      await page.getByRole('radio', { name: 'A person' }).check();
      await expect(page.locator('#catalogue [data-reading="person"]')).toBeVisible();
    }
    if (stop === 'compare') {
      await expect(page.locator('#compare [data-reading="person"]')).toBeVisible();
      const credit = page.locator('#compare [data-reading="person"] strong').last();
      await expect(credit).toHaveText('Shen Yu');
      // Reversing through the common credit must restore the exact intersection.
      for (const screens of [2.98, 3.96, 2.98]) {
        await page.evaluate((d) => scrollTo({ top: innerHeight * d, behavior: 'instant' }), screens);
        if (screens === 3.96) {
          await expect(page.locator('#compare .thesis')).toHaveCSS('opacity', '1');
          await expect(page.locator('#compare [data-reading="person"] .binding')).toHaveCSS('opacity', '1');
        } else {
          await expect.poll(() => credit.evaluate(el => {
            const box = el.getBoundingClientRect();
            const edge = document.querySelector('.paper')!.getBoundingClientRect().top;
            return Math.abs(edge - box.top - box.height / 2);
          })).toBeLessThan(1);
          await expect(page.locator('#compare [data-reading="person"] .match')).toHaveCSS('opacity', '1');
        }
      }
    }
    if (stop === 'library')
      await expect(page.locator('#library .journey-link')).toHaveAttribute(
        'href',
        'https://docs.rezics.com/personal/library/',
      );
    if (stop === 'return') await expect(page.locator('#return [data-reading="person"]')).toBeVisible();
  }
  await page.locator('.stillness').click();
  await page.locator('.track [href="#library"]').press('Enter');
  await expect(page.locator('#library .journey-link')).toBeFocused();
  await page.locator('.track [href="#catalogue"]').press('Enter');
  await expect(page.getByRole('radio', { name: 'A person' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('radio', { name: 'A work' })).toBeChecked();
  await page.locator('.instruments .toward').press('Enter');
  await checkSpread(page);
  await expect(page.locator('[data-band="0"] [data-print]')).toHaveCount(7);
  await expect(page.locator('[data-print="realms"]')).toBeInViewport();
  await page.locator('.return').press('Enter');
  await expect(page.locator('.chapter-gate .journey-link')).toBeFocused();
});

test('shared chapter links retarget an open journey and follow browser history', async ({ page }) => {
  const home = '/en/?motion=on';
  await page.goto(home + '#catalogue');
  await waitForArt(page);
  await page.getByRole('radio', { name: 'A question' }).check();
  const chapter = page.locator('.railway .chapter:not([inert])');
  await page.goto(home + '#compare');
  await expect(chapter).toHaveId('compare');
  await expect(page.locator('#compare')).toHaveAccessibleName('Connections');
  await expect(page.locator('#compare [data-reading="question"] .credit strong')).toBeInViewport();
  await expect(page.locator('#compare [data-reading="question"] .credit strong')).toHaveText('Luchuan');
  await page.goto(home + '#return');
  await expect(chapter).toHaveId('return');
  await page.goBack();
  await expect(chapter).toHaveId('compare');
  await page.goForward();
  await expect(page.locator('#return [data-reading="question"]')).toBeInViewport();
  await page.goto(home + '#products');
  await checkSpread(page);
  await page.locator('[data-print="books"]').click();
  await expect(page).toHaveURL(/\/en\/books\/library\/$/);
  await page.goBack();
  await waitForArt(page);
  await checkSpread(page);
  await page.goto(home + '#return');
  await expect(page.locator('#return [data-reading="question"]')).toBeInViewport();
  await page.goto(home + '#threshold');
  await expect(chapter).toHaveId('threshold');
});

test('the static route retains the requested chapter when motion starts without a worker', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'Worker', { value: undefined }));
  await page.goto('/es/?motion=off#realms');
  await expect(page.locator('[data-railway]')).toHaveAttribute('data-fallback', 'static');
  await expect(page.locator('#realms-title')).toBeInViewport();
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('#realms img')).toHaveJSProperty('complete', true);
  await expect
    .poll(() => page.locator('#realms img').evaluate((el) => (el as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await waitForArt(page);
  await expect(page.locator('.track a[href="#library"]')).toHaveAttribute('aria-current', 'step');
  await page.goto('/es/#studio');
  await expect(page.locator('#studio .journey-link')).toBeInViewport();
  await expect(page.locator('#studio .annotation:visible')).toHaveCount(1);
});

test('switching languages replaces the main-thread artwork font', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'Worker', { value: undefined }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/ja/?motion=on');
  const artworkFaces = () => page.evaluate(() => [...document.fonts].filter((face) => face.family.includes('Railway Ink')).length);
  await waitForArt(page);
  expect(await artworkFaces()).toBe(1);

  for (const [locale, count] of [['ko', 1], ['fr', 0]] as const) {
    await page.locator('button[aria-controls="lang-menu"]').click();
    await page.locator(`#lang-menu [data-locale="${locale}"]`).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await waitForArt(page);
    expect(await artworkFaces()).toBe(count);
  }
});

test('Chinese quotation marks and the name they enclose share the attribution line', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zh-Hans/?motion=off#catalogue');
  for (const id of ['person', 'question']) {
    await page.locator('.paths [value="' + id + '"]').check();
    const match = page.locator('#compare .crossing:visible .match');
    await expect(match).toHaveText(id === 'person' ? '也是作家「雨燕」' : '今名「白水河」');
    const extent = await match.evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const box = range.getBoundingClientRect();
      return box.height / parseFloat(getComputedStyle(el).lineHeight);
    });
    expect(extent).toBeLessThan(1.3);
  }
});

test('the English clue carries through still reading without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 360, height: 720 } });
  await page.goto('/en/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole('link', { name: 'Enter the story' }).click();
  await expect(page.locator('#catalogue-title')).toBeInViewport();
  await page.getByRole('radio', { name: 'A question' }).check();
  await expect(page.locator('#catalogue [data-reading="question"]')).toBeVisible();
  await page.getByRole('link', { name: 'Follow the connection' }).click();
  await expect(page.locator('#compare')).toHaveAccessibleName('Connections');
  await expect(page.locator('#compare [data-reading="question"] .credit strong')).toBeInViewport();
  await expect(page.locator('#compare [data-reading="question"] .credit strong')).toHaveText('Luchuan');
  await expect(page.locator('#compare [data-reading="question"]')).toBeInViewport();
  await expect(page.locator('#return [data-reading="work"]')).toBeHidden();
  await expect(page.locator('#return [data-reading="question"]')).toBeVisible();
  await expect(page.locator('#return .discovery :visible')).toHaveCount(1);
  await page.close();
});
