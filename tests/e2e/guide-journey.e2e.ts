import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

test('a print reader can find the coda, choose a citation guide and try a different ending', async ({ page }) => {
  await page.goto('/en/engine/');
  const coda = page.getByText(/One passenger gets off/);
  await expect(coda).toBeHidden();
  await page.getByRole('radio', { name: /Online serial/ }).press('ArrowRight');
  await expect(page.getByText(/stationmaster locks the gate/)).toBeVisible();
  await expect(coda).toBeVisible();
  await page.getByText('Find the extra scene').click();
  await expect(page.getByText(/finds the coda on page 217/)).toBeVisible();

  await page.getByRole('radio', { name: 'Build a bibliography' }).check();
  await expect(page.getByRole('link', { name: 'Read about Cite' })).toHaveAttribute('href', /\/knowledge\/cite(?:\.md|\/)$/);
  await expect(page.getByRole('link', { name: 'Read about Compare' })).toHaveCount(0);

  await page.getByRole('link', { name: /Write another ending/ }).click();
  const envelope = page.getByText(/An envelope with your name/);
  await expect(envelope).toBeHidden();
  await page.getByRole('radio', { name: 'Keep still' }).check();
  await expect(envelope).toBeVisible();
  await page.getByRole('radio', { name: 'Keep still' }).press('ArrowLeft');
  await expect(page.getByText(/two short whistles/)).toBeVisible();
  await expect(envelope).toBeHidden();
});
