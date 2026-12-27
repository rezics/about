import { expect, test } from '@playwright/test';

test.use({ locale: 'en', javaScriptEnabled: false, viewport: { width: 360, height: 800 } });

test('changing the link language keeps the same edition and save request', async ({ page }) => {
  await page.goto('/developers/');
  const example = page.getByRole('group', { name: 'Link language' });
  const sample = example.locator('pre:visible code');
  const edition = await example.locator('.key code').innerText();
  await expect(sample).toContainText(`/en/subjects/${edition}?slot=save`);
  await example.getByRole('radio', { name: 'English' }).press('ArrowRight');
  await expect(example.getByRole('radio', { name: 'French' })).toBeChecked();
  await expect(sample).toHaveText(
    `<a href="https://rezics.com/fr/subjects/${edition}?slot=save" lang="fr" target="_blank" rel="noopener noreferrer"> Enregistrer dans REZICS </a>`,
  );
  await expect(example.getByRole('link')).toHaveCount(0);
});

test('a successful beta test on B leaves the stable build untested', async ({ page }) => {
  await page.goto('/software/');
  const example = page.getByRole('group', { name: 'Environment' });
  const releases = example.getByRole('listitem');
  await expect(releases.filter({ hasText: '4.0' })).toContainText('2026-08-29');
  await example.getByRole('radio', { name: 'System A · 64-bit' }).press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(example.getByRole('radio', { name: 'System B · 64-bit' })).toBeChecked();
  await expect(releases).toHaveText([
    /4\.1\s*Beta.*Compatible.*2026-10-09/s,
    /4\.0\s*Stable.*Unknown/s,
    /3\.2\s*Stable.*Compatible.*2026-03-20/s,
  ]);
  await expect(releases.filter({ hasText: '4.0' }).locator('time')).toHaveCount(0);

  await page.getByRole('link', { name: 'Read the test records' }).click();
  const log = page.getByRole('listitem').filter({ has: page.getByRole('heading', { name: 'System B · 64-bit' }) });
  await expect(log.getByRole('term').filter({ hasText: '4.0' }).locator('+ dd')).toHaveText('Unknown');
});

test('the model check opens the Subjects guide, apart from the transcript guide', async ({ page }) => {
  await page.goto('/skills/');
  await page.getByRole('link', { name: 'rezics-subjects' }).press('Enter');
  await expect(page.locator(':target').getByRole('link', { name: 'rezics-subjects' })).toHaveAttribute(
    'href', /\/agents\/skills\/rezics-subjects\/SKILL\.md$/,
  );
  await expect(page.locator(':target')).toBeInViewport();
});

test.describe('desktop navigation with motion', () => {
  test.use({ javaScriptEnabled: true, viewport: { width: 1366, height: 900 } });

  test('the MCP guide tile brings the matching directory row into view', async ({ page }) => {
    await page.goto('/mcp/');
    await page.getByRole('link', { name: /Read the Conversations guide/ }).click();
    await expect(page.locator(':target')).toBeInViewport({ ratio: 1 });
    await expect(page.locator(':target').getByRole('link')).toHaveText('rezics-conversations');
  });
});
