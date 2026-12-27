import { expect, test } from '@playwright/test';

test('both tables of contents identify the same chapter without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
  await page.goto('/en/books/#comparison');
  const serial = page.getByRole('list', { name: 'Online serial' });
  const print = page.getByRole('list', { name: 'Paperback' });
  const letter = serial.getByRole('radio', { name: 'The Letter Online serial 02 Paperback 03' });
  const crossing = serial.getByRole('radio', { name: 'Crossing Online serial 03 Paperback 02' });
  await expect(letter).toBeChecked();
  const printLetter = print.locator('label').filter({ hasText: 'The Letter' });
  const highlight = await printLetter.evaluate(el => getComputedStyle(el).backgroundColor);
  await letter.press('ArrowDown');
  await expect(crossing).toBeChecked();
  await expect(print.locator('label').filter({ hasText: 'Crossing' })).toHaveCSS('background-color', highlight);
  await expect(printLetter).not.toHaveCSS('background-color', highlight);
  await printLetter.click();
  await expect(letter).toBeChecked();
  await page.close();
});

test('each cue leads to the evidence available for that performance', async ({ page }) => {
  await page.goto('/en/anime/');
  await page.getByRole('link', { name: 'Check the credits' }).click();
  const cues = page.getByRole('list', { name: /The Tide Ledger.*Episode 8/ }).getByRole('listitem');
  const departure = cues.filter({ hasText: '02:14' });
  const returnTrip = cues.filter({ hasText: '18:32' });
  await expect(departure).toContainText('Composition only');
  await expect(departure.getByRole('link')).toHaveAttribute('href', '/en/anime/discussion/');
  await expect(returnTrip).toContainText('Quay Trio');
  await returnTrip.getByRole('link').click();
  await expect(page.locator('#album')).toBeInViewport();
});

for (const chapter of [11, 13]) {
  test(`the selected reading route opens the matching scene in chapter ${chapter}`, async ({ browser, baseURL }) => {
    const phone = chapter === 11;
    const page = await browser.newPage({
      baseURL, javaScriptEnabled: !phone, viewport: { width: phone ? 390 : 1440, height: 844 },
    });
    await page.goto('/en/anime/adaptations/');
    await page.getByRole('link', { name: 'Choose a reading route' }).click();
    await expect(page.locator('#routes')).toBeInViewport();
    if (!phone) await page.getByRole('radio', { name: 'Read the missing story' }).press('ArrowRight');
    const start = page.getByRole('listitem').filter({ has: page.getByText('Start here', { exact: true }).filter({ visible: true }) });
    await expect(start).toContainText(`Chapter ${chapter}`);
    await page.getByRole('link', { name: 'Compare the scenes' }).press('Enter');
    await expect(page).toHaveURL(new RegExp(`/en/manga/adaptations/#chapter-${chapter}$`));
    await expect(start).toBeInViewport({ ratio: 1 });
    await expect(start).toContainText(phone ? 'trip inland' : 'beyond the season');
    await page.close();
  });
}

test('adaptations point to Books and keep personal libraries distinct', async ({ page }) => {
  for (const path of ['anime', 'anime/adaptations', 'manga', 'manga/creators', 'games', 'visual-novels']) {
    await page.goto(`/en/${path}/`);
    const main = page.getByRole('main');
    await expect(main.locator('a[href="/en/books/"]')).toHaveAccessibleName(/^Books\b/);
    if (path === 'games') await expect(main.locator('a[href="/en/games/library/"]')).toHaveAccessibleName(/^Library\b/);
  }
});
