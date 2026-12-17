import { expect, test } from '@playwright/test';

test('loads the production entry and its assets again after reloading', async ({ page, baseURL }) => {
  if (!baseURL) throw new Error('The deployment test requires a base URL');
  const errors: string[] = [];
  const loaded: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.ok()) loaded.push(response.url());
  });

  expect((await page.goto('./'))?.ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'PROJECT COFFEE EMPIRE' })).toBeVisible();
  await expect(page.getByText('公開基盤の確認ページ')).toBeVisible();
  expect((await page.reload())?.ok()).toBe(true);
  await expect(page.getByText('公開基盤の確認ページ')).toBeVisible();
  for (const extension of ['.js', '.css']) {
    expect(loaded.some((url) => url.startsWith(`${baseURL}assets/`) && url.endsWith(extension))).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('returns a 404 outside the static entry instead of masking a bad link', async ({ request }) => {
  expect((await request.get('./missing-page/')).status()).toBe(404);
});
