// The global navigation: disclosure panels by pointer and keyboard, Escape, the phone sheet.
import { expect, test } from '@playwright/test';

test.describe('desktop panels', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('a hover opens the directory and a click keeps it open until closed', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('[data-panel-button="panel-products"]');
    const panel = page.locator('#panel-products');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.hover();
    await expect(panel).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(panel.locator('a[href="/zh-Hant/books/"]')).toBeVisible();
    // A click on a tab the pointer opened keeps the panel open.
    await button.click();
    await expect(panel).toBeVisible();
    await page.mouse.move(700, 880);
    await expect(panel).toBeVisible();
    await panel.locator('.panel__close').click();
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
  });

  test('clicking before the hover delay keeps the panel open across the header gutter', async ({ page }) => {
    await page.goto('/en/?motion=off');
    const button = page.locator('[data-panel-button="panel-products"]');
    const panel = page.locator('#panel-products');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await expect(panel).toBeVisible();
    // Move after hover intent has fired, then wait out the full dismissal grace period.
    await page.waitForTimeout(160);
    await page.mouse.move(40, 35);
    await page.waitForTimeout(340);
    await expect(panel).toBeVisible();
  });

  test('the directory link stays in view with all the product tiles on a small laptop', async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 600 });
    await page.goto('/en/?motion=off');
    const opener = page.locator('[data-panel-button="panel-products"]');
    await opener.press('Enter');
    await expect(page.locator('#panel-products [data-cover="apis"]')).toBeInViewport({ratio: 1});
    await page.locator('#panel-products .panel__all').click();
    await expect(page.locator('#panel-products')).toBeHidden();
    await expect(page).toHaveURL(/\/en\/products\/$/);
    await expect(page.locator('h1')).toHaveText('All products');
  });

  test('the artwork runs from the header to both bottom corners without leaving a dimmed page underneath', async ({ page }) => {
    await page.goto('/en/?motion=off');
    await page.locator('[data-panel-button="panel-products"]').hover();
    const panel = page.locator('#panel-products');
    await expect(panel).toBeVisible();
    const box = await panel.boundingBox();
    const header = await page.locator('[data-header]').boundingBox();
    expect(box).toEqual({ x: 0, y: header!.height, width: 1440, height: 900 - header!.height });
    const prints = panel.locator('[data-cover]');
    await expect(prints).toHaveCount(26);
    await expect.poll(() => prints.evaluateAll(items => items.every(el => {
      const img = el.querySelector('img');
      return img ? img.naturalWidth > 0 : getComputedStyle(el.closest('ul')!).backgroundImage.includes('stream.svg');
    }))).toBe(true);
    await panel.locator('[data-cover="reader"]').hover();
    await expect(panel.locator('.panel__caption')).toContainText('edition');
    await panel.locator('[data-cover="reader"]').click();
    await expect(page.locator('#reader:target')).toBeInViewport();
    await page.locator('[data-panel-button="panel-products"]').press('Enter');
    await page.locator('#panel-products [data-cover="notes"]').click();
    await expect(panel).toBeHidden();
    await expect(page.locator('#notes:target')).toBeInViewport({ ratio: 1 });
  });

  test('moving from 產品 to 引擎 switches panels; Escape closes and returns focus', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-panel-button="panel-products"]').hover();
    await expect(page.locator('#panel-products')).toBeVisible();
    await page.locator('[data-panel-button="panel-engine"]').hover();
    await expect(page.locator('#panel-engine')).toBeVisible();
    await expect(page.locator('#panel-products')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('#panel-engine')).toBeHidden();
  });

  test('keyboard: Enter opens, Tab enters the panel, Escape closes and focuses the tab', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('[data-panel-button="panel-engine"]');
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#panel-engine')).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => !!document.activeElement?.closest('#panel-engine'));
    expect(inside).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#panel-engine')).toBeHidden();
    await expect(button).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.locator('#panel-engine')).toBeVisible();
  });

  test('the current section is marked', async ({ page }) => {
    await page.goto('/roadmap/');
    await expect(page.locator('.tab[href="/zh-Hant/roadmap/"]')).toHaveAttribute('aria-current', 'page');
    await page.goto('/books/');
    await expect(page.locator('[data-panel-button="panel-products"]')).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('[data-sitebar] a[aria-current="page"]').first()).toBeVisible();
  });

  test('without script the panels still open', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto('/');
    await page.locator('[data-panel-button="panel-products"]').click();
    await expect(page.locator('#panel-products')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#panel-products')).toBeHidden();
    await context.close();
  });
});

test.describe('phone sheet', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('選單 opens a modal sheet with the full directory; Escape closes it', async ({ page }) => {
    await page.goto('/');
    const open = page.locator('[data-menu-open]');
    await expect(open).toBeVisible();
    await open.click();
    const sheet = page.locator('#menu');
    await expect(sheet).toBeVisible();
    await expect(sheet.locator('.sheet__main[href="https://rezics.com/zh-Hant/"]')).toBeInViewport();
    await expect(sheet.locator('.directory--products a')).toHaveCount(26);
    const trapped = await page.evaluate(() => (document.querySelector('#menu') as HTMLDialogElement).matches(':modal'));
    expect(trapped).toBe(true);
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(open).toBeFocused();
  });
});
