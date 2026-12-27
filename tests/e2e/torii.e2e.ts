import { expect, test, type Page } from '@playwright/test';

async function checkAtlas(page: Page) {
  const tiles = page.locator('[data-print]');
  await expect(tiles).toHaveCount(9);
  await expect.poll(() => page.evaluate(() => {
    const index = document.querySelector<HTMLElement>('.atlas')!;
    const r = index.getBoundingClientRect();
    const fillsViewport = Math.abs(r.top) < 1 && Math.abs(r.bottom - innerHeight) < 1;
    const links = [...index.querySelectorAll('[data-print]')];
    // Fractional grid tracks round to shared pixel boundaries when painted.
    const px = (n: number) => Math.round(n * devicePixelRatio);
    const area = links.reduce((sum, item) => {
      const b = item.getBoundingClientRect();
      return sum + (px(b.right) - px(b.left)) * (px(b.bottom) - px(b.top));
    }, 0);
    return !index.inert && fillsViewport && area === px(innerHeight) * px(innerWidth);
  })).toBe(true);
}

test('the keyboard can enter the full-screen index and return to the lake', async ({ page }) => {
  await page.setViewportSize({ width: 920, height: 660 });
  await page.goto('/');
  await expect(page.locator('[data-ready], [data-fallback]')).toHaveCount(1, { timeout: 15_000 });
  await page.locator('.toward').press('Enter');
  await checkAtlas(page);
  await expect(page.locator('[data-print]').first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/zh-Hant\/books\/$/);
  await page.goBack();
  await expect(page.locator('[data-ready], [data-fallback]')).toHaveCount(1, { timeout: 15_000 });
  await checkAtlas(page);
  await page.locator('.return').press('Enter');
  await expect(page.locator('.journey-link')).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('pause, finish and framing follow a switch and a screen rotation', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/zh-Hans/?material=glass&light=dusk');
  await expect(page.locator('[data-ready]')).toHaveCount(1, { timeout: 15_000 });
  const pause = page.locator('.stillness');
  await pause.click();
  await page.locator('[data-material-select]').selectOption('porcelain');
  await expect(page.locator('.voyage')).toHaveAttribute('data-material', 'porcelain');
  expect(new URL(page.url()).searchParams.get('material')).toBe('porcelain');
  expect(new URL(page.url()).searchParams.get('light')).toBe('dusk');
  await expect(pause).toHaveAttribute('data-still');
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await checkAtlas(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await checkAtlas(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await checkAtlas(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await checkAtlas(page);
});

test('a small screen without WebGL can still change material and browse', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null }));
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/de/?light=night&material=glass');
  await expect(page.locator('[data-fallback]')).toHaveCount(1);
  await expect(page.locator('.scene')).toHaveCSS('background-image', /glass-night-tall\.webp/);
  await page.locator('[data-material-select]').selectOption('particles');
  await expect(page.locator('.scene')).toHaveCSS('background-image', /particles-night-tall\.webp/);
  await expect(page.locator('.stillness')).toBeHidden();
  await expect(page.locator('h1')).toBeInViewport();
  const title = await page.locator('h1').boundingBox();
  const header = await page.locator('[data-header]').boundingBox();
  expect(title!.y).toBeGreaterThanOrEqual(header!.height);
  await page.locator('.toward').click();
  await checkAtlas(page);
});

test('reduced motion uses two natural screen heights and linked prints', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zh-Hans/?material=raden');
  await expect(page.locator('.stillness')).toBeHidden();
  await expect(page.locator('[data-material-select]')).toHaveValue('raden');
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(1688);
  await page.locator('.toward').click();
  await checkAtlas(page);
  await page.locator('[data-print="anime"]').click();
  await expect(page).toHaveURL(/\/zh-Hans\/anime\/$/);
});
