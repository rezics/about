import { expect, test, type Page } from '@playwright/test';
import { actAt, acts, lengthInScreens, secondLine, stops } from '../../src/railway/layout';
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

test('the keyboard advances each line and returns to the star chart from its guide', async ({ page }) => {
  await page.goto('/zh-Hant/');
  await waitForArt(page);
  await page.locator('.stillness').click();
  await page.locator('.departure').press('Enter');
  const next = page.locator('#catalogue .next');
  await expect(next).toBeFocused();
  await next.press('Enter');
  await expect.poll(() => page.evaluate(() => scrollY / innerHeight)).toBeCloseTo(secondLine * lengthInScreens, 2);
  await expect(next).toBeFocused();
  await next.press('Enter');
  const books = page.locator('.constellation a').first();
  await expect(books).toBeFocused();
  await page.keyboard.press('Tab');
  const manga = page.locator('.constellation [href="/zh-Hant/manga/"]');
  await expect(manga).toBeFocused();
  await manga.press('Enter');
  await expect(page).toHaveURL(/\/zh-Hant\/manga\/$/);
  await page.goBack();
  await waitForArt(page);
  await expect(page.locator('#compare')).not.toHaveAttribute('inert');
  await expect(manga).toBeInViewport();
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
  // The chart and the lens are both part of Discover.
  for (const [position, id] of [
    [3.43, 'compare'],
    [4.48, 'wiki'],
  ] as const) {
    await page.evaluate((q) => window.scrollTo({ top: innerHeight * q, behavior: 'instant' }), position);
    const reading = page.locator('.chapter:not([inert])');
    await expect(reading).toHaveId(id);
    await expect(reading.locator('.chapter-text')).toHaveCSS('opacity', '1');
    await expect(reading.locator('a').first()).toBeInViewport();
    await expect(page.locator('.track [aria-current="step"]')).toHaveAttribute('href', '#compare');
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
  await expect(page.locator('#catalogue-title')).toBeInViewport();
  await page.locator('#catalogue .next').click();
  await expect(page.locator('#compare-title')).toBeInViewport();
  await page.locator('.constellation [href="/de/anime/"]').click();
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

test('a chapter chosen before the scripts arrive survives startup', async ({ page }) => {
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
    await expect(page.locator('.track a[href="#compare"]')).toBeInViewport({ timeout: 12000 });
    await page.locator('.chapter-gate .journey-link').click();
    await expect(page.locator('#catalogue-title')).toBeInViewport();
    await page.locator('#catalogue .next').click();
    await expect(page.locator('#compare-title')).toBeInViewport();
    await expect(page.locator('.voyage')).not.toHaveAttribute('data-live');
  } finally {
    resume();
  }
  await waitForArt(page);
  await expect(page.locator('#compare')).not.toHaveAttribute('inert');
  await expect(page.locator('.constellation a').last()).toBeInViewport();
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
    await page.evaluate(
      (d) => window.scrollTo({ top: d * innerHeight, behavior: 'instant' }),
      stops[n]! * lengthInScreens,
    );
    const act = actAt(n);
    await expect(current).toHaveAttribute('href', '#' + chapters[acts[act]!]);
    await expect(page.locator('.railway .chapter:not([inert])')).toHaveId(stop);
    for (const link of await page.locator('#' + stop + ' .chapter-text a').all()) await expect(link).toBeInViewport();
    if (stop === 'library') {
      await expect(page.locator('#library .journey-link')).toHaveAttribute('href', '/en/books/library/');
    }
  }
  await page.locator('.stillness').click();
  await page.locator('.track [href="#library"]').press('Enter');
  await expect(page.locator('#library .journey-link')).toBeFocused();
  await page.locator('.track [href="#compare"]').press('Enter');
  await expect(page.locator('.constellation').getByRole('link', { name: 'Books', exact: true })).toBeFocused();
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
  await expect(page.locator('#catalogue .next')).toBeInViewport();
  const chapter = page.locator('.railway .chapter:not([inert])');
  await page.goto(home + '#compare');
  await expect(chapter).toHaveId('compare');
  await expect(page.locator('#compare')).toHaveAccessibleName('Where to next?');
  await expect(page.locator('.constellation a')).toHaveCount(5);
  await page.goto(home + '#return');
  await expect(chapter).toHaveId('return');
  await page.goBack();
  await expect(chapter).toHaveId('compare');
  await page.goForward();
  await expect(page.locator('#return-title')).toBeInViewport();
  await page.goto(home + '#products');
  await checkSpread(page);
  await page.locator('[data-print="books"]').click();
  await expect(page).toHaveURL(/\/en\/books\/library\/$/);
  await page.goBack();
  await waitForArt(page);
  await checkSpread(page);
  await page.goto(home + '#return');
  await expect(page.locator('#return-title')).toBeInViewport();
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
  await expect(page.locator('.track a[href="#realms"]')).toHaveAttribute('aria-current', 'step');
  await page.goto('/es/#studio');
  await expect(page.locator('#studio .journey-link')).toBeInViewport();
  await expect(page.locator('#studio-title')).toBeInViewport();
});

test('switching languages replaces the main-thread artwork font', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'Worker', { value: undefined }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/ja/?motion=on');
  const artworkFaces = () =>
    page.evaluate(() => [...document.fonts].filter((face) => face.family.includes('Railway Ink')).length);
  await waitForArt(page);
  expect(await artworkFaces()).toBe(1);

  for (const [locale, count] of [
    ['ko', 1],
    ['fr', 0],
  ] as const) {
    await page.locator('button[aria-controls="lang-menu"]').click();
    await page.locator(`#lang-menu [data-locale="${locale}"]`).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await waitForArt(page);
    expect(await artworkFaces()).toBe(count);
  }
});

test('the still railway and its five destinations work without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 568 } });
  await page.goto('/en/');
  await page.locator('.departure').click();
  const lines = page.locator('#catalogue-title > span');
  await expect(lines).toHaveText(['Turn the last page', 'The story goes on']);
  for (const line of await lines.all()) await expect(line).toBeInViewport();
  await page.locator('.next').click();
  const stars = page.locator('.constellation a');
  await expect(stars).toHaveCount(5);
  for (const link of await stars.all()) {
    await expect(link).toBeInViewport({ ratio: 0.98 });
    await link.click({ trial: true });
  }
  await stars.last().click();
  await expect(page).toHaveURL(/\/en\/visual-novels\/$/);
  await page.close();
});

test('Back during a guide script download restores a working chart', async ({ page }) => {
  await page.goto('/en/?motion=on#compare');
  await waitForArt(page);
  // A guide that finishes loading during the return trip must not consume
  // the incoming page's initialization. Hold both requests to fix their order.
  const script = Promise.withResolvers<void>();
  const home = Promise.withResolvers<void>();
  const pending = Promise.withResolvers<void>();
  await page.route('**/_astro/ReleaseTable.*.js', async (route) => {
    pending.resolve();
    await script.promise;
    await route.continue();
  });
  await page.route('**/en/?motion=on', async (route) => {
    await home.promise;
    await route.continue();
  });
  try {
    await page.locator('.constellation [href="/en/games/"]').click();
    await page.waitForURL('**/en/games/');
    await pending.promise;
    const prepared = page.waitForRequest((r) => r.url().endsWith('/en/?motion=on'));
    await page.evaluate(() => history.back());
    await prepared;
    const loaded = page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          document.addEventListener('astro:page-load', () => resolve(), { once: true });
        }),
    );
    script.resolve();
    await loaded;
  } finally {
    script.resolve();
    home.resolve();
  }
  await waitForArt(page);
  await expect(page.locator('#compare')).not.toHaveAttribute('inert');
  await page.locator('.track [href="#library"]').press('Enter');
  await expect(page.locator('#library .destination')).toBeFocused();
});

test('music is opt-in, shared with the footer and stops on leaving the homepage', async ({ page }) => {
  let requests = 0;
  page.on('request', req => { if (req.url().endsWith('/audio/night-railway.mp3')) requests++; });
  await page.goto('/en/?motion=off');
  const control = page.locator('.railway .score');
  const footer = page.locator('.colophon .score');
  await expect(control).toBeVisible();
  expect(requests).toBe(0);
  await control.press('Enter');
  await expect(footer).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => page.locator('audio').evaluate(audio => (audio as HTMLAudioElement).currentTime)).toBeGreaterThan(0);
  await footer.click();
  await expect(control).toHaveAttribute('aria-pressed', 'false');
  await footer.press('Space');
  await expect(control).toHaveAttribute('aria-pressed', 'true');
  const player = await page.locator('audio').elementHandle();
  await page.locator('.colophon a[href="/en/products/"]').click();
  await expect(page).toHaveURL(/\/en\/products\/$/);
  await expect(page.locator('audio')).toHaveCount(0);
  expect(await player!.evaluate(el => (el as HTMLAudioElement).paused)).toBe(true);
});
