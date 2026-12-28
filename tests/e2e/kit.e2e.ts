import { expect, test, type Page } from '@playwright/test';

async function stripState(page: Page) {
  return page.locator('.sitebar__tabs').evaluate((tabs) => {
    const root = tabs.getBoundingClientRect();
    const current = tabs.querySelector('[aria-current="page"]')!;
    const rect = current.getBoundingClientRect();
    const overflow = tabs.scrollWidth > tabs.clientWidth + 1;
    const partial = [...tabs.children].filter(item => {
      if (item.hasAttribute('data-clipped')) return false;
      const r = item.getBoundingClientRect();
      return r.left < root.left + 15 || r.right > root.right - 15;
    });
    return { centered: !overflow || Math.abs(rect.left + rect.width / 2 - root.left - root.width / 2) < 2,
      currentVisible: !current.parentElement!.hasAttribute('data-clipped'), partial: partial.length };
  });
}

for (const width of [390, 768, 1024]) {
  test(`site bars at ${width}: complete centred current tabs and complete neighbours`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/anime/credits/', '/apis/specs/', '/books/publish/', '/developers/wiki-toolkit/', '/games/store/', '/manga/publish/', '/mcp/maintainers/', '/skills/publish/', '/software/connections/', '/visual-novels/zones/']) {
      await page.goto(route);
      await expect.poll(() => stripState(page), { message: route }).toEqual({ centered: true, currentVisible: true, partial: 0 });
    }
  });
}

test('keyboard leaves the strip on the active tab; resizing, navigation and history reinitialise it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/games/store/');
  const last = page.locator('.sitebar__tab').last();
  await last.focus();
  await expect(last.locator('..')).not.toHaveAttribute('data-clipped');
  await page.keyboard.press('Tab');
  await expect.poll(() => stripState(page)).toEqual({ centered: true, currentVisible: true, partial: 0 });
  await page.setViewportSize({ width: 768, height: 1024 });
  await expect.poll(() => stripState(page)).toEqual({ centered: true, currentVisible: true, partial: 0 });
  await last.focus();
  await last.press('Enter');
  await expect(page).toHaveURL(/\/games\/creators\/$/);
  await expect.poll(() => stripState(page)).toEqual({ centered: true, currentVisible: true, partial: 0 });
  await page.goBack();
  await expect(page).toHaveURL(/\/games\/store\/$/);
  await expect.poll(() => stripState(page)).toEqual({ centered: true, currentVisible: true, partial: 0 });
});

// The window spans the whole desktop background. Project the focal point into the
// visible crop to check how much clear space remains around the subject.
function coverLayout(cover: Element) {
  const art = cover.querySelector('.cover__window')!.getBoundingClientRect();
  const print = cover.querySelector('.cover__window svg')!.getBoundingClientRect();
  const focus = parseFloat(getComputedStyle(cover).getPropertyValue('--focus-x')) / 100;
  const x = print.left + focus * print.width;
  const range = document.createRange();
  range.selectNodeContents(cover.querySelector('.cover__copy')!);
  const copy = range.getBoundingClientRect();
  const header = document.querySelector('[data-header]')!.getBoundingClientRect();
  const frame = cover.getBoundingClientRect();
  // Reserve a quarter of the print around its focal point. On stacked covers the
  // top of the window fades to paper and can extend behind the foot of the copy.
  const radius = print.width / 8;
  return {
    fits: copy.left >= frame.left - 1 && copy.right <= frame.right + 1 && copy.bottom <= frame.bottom + 1,
    clearsHeader: copy.top >= header.bottom,
    subjectVisible: radius > 0 && art.height > 0 && x - radius >= art.left && x + radius <= art.right,
    separate: innerWidth <= 768
      ? copy.bottom <= art.top + art.height / 10
      : copy.right < x - radius || copy.left > x + radius,
  };
}

// Resize each page across the change in layout. Exercise each side of the illustration,
// a chapter with its own cover, CJK text and longer Latin titles.
for (const route of ['/books/library/', '/apis/', '/games/', '/en/visual-novels/', '/en/engine/trust/']) {
  test(`${route} keeps the headline and action clear of the subject`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    const opening = page.locator('body[data-cover] .cover[data-plate]');
    await expect(opening.locator('.cover__window svg')).toBeVisible();
    await expect(opening.locator('.cover__act a').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [360, 768, 801, 1024, 1199]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => opening.evaluate(coverLayout), { message: `${route} at ${width}` }).toEqual({
        fits: true, clearsHeader: true, subjectVisible: true, separate: true,
      });
    }
  });
}

test('the cover action reaches a readable chapter below the sticky navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/books/');
  await page.locator('.cover__act a[href="#comparison"]').click();
  const heading = page.locator('#comparison:target');
  await expect(heading).toBeInViewport({ ratio: 1 });
  await expect.poll(() => heading.evaluate(el => {
    const tabs = document.querySelector('[data-sitebar]')!;
    return tabs.getBoundingClientRect().bottom <= el.getBoundingClientRect().top;
  })).toBe(true);
});

test('chapter seals and spot illustrations load without covering the text', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/anime/credits/');
  for (const [image, text] of [['.phead__art', '.phead__copy'], ['.prow__pic', '.prow__text']] as const) {
    const art = page.locator(image).first();
    const img = art.locator('img');
    await expect(img).toBeVisible();
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el => (el as HTMLImageElement).decode());
    for (const width of [360, 767, 768, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => art.evaluate((frame, selector) => {
        const a = frame.getBoundingClientRect();
        const b = frame.closest('section')!.querySelector(selector)!.getBoundingClientRect();
        return a.width > 0 && a.height > 0 && (a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
      }, text), { message: `${image} at ${width}` }).toBe(true);
    }
  }
});

test('a built text link has no gap inside its generated no-break tail', async ({ page }) => {
  await page.goto('/games/');
  await page.evaluate(() => document.fonts.ready);
  const gap = await page.locator('.prow__link .link-draw').evaluate(link => {
    const tail = link.querySelector('.nw')!;
    const text = tail.previousSibling!;
    const range = document.createRange();
    range.selectNodeContents(text);
    return tail.getBoundingClientRect().left - range.getBoundingClientRect().right;
  });
  expect(Math.abs(gap)).toBeLessThan(1);
});

for (const javaScriptEnabled of [true, false]) {
  test(`phone close bar stays visible while the sheet scrolls, script=${javaScriptEnabled}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto('/engine/');
    await page.locator('[data-menu-open]').click();
    const menu = page.locator('[data-menu]');
    await menu.evaluate(el => el.scrollTop = el.scrollHeight);
    await expect(page.locator('.sheet__top')).toBeInViewport();
    expect((await page.locator('.sheet__top').boundingBox())!.y).toBe(0);
    await page.locator('[data-menu-close]').click();
    await expect(menu).toBeHidden();
    await expect(page.locator('[data-menu-open]')).toBeFocused();
    await context.close();
  });
  test(`phrase-broken CJK renders at the reported crash widths, script=${javaScriptEnabled}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled });
    const page = await context.newPage();
    for (const [route, width] of [['/apis/', 1024], ['/skills/evidence/', 1024], ['/skills/', 768], ['/books/publish/', 390]] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.locator('p:has(wbr)').evaluateAll(items => items.every(el => getComputedStyle(el).textWrapStyle === 'auto'))).toBe(true);
    }
    await context.close();
  });
}
