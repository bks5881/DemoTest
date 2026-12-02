import { expect, test, type Page } from '@playwright/test';

/** The signed-in user stored by the Supabase client in the browser. */
async function storedUser(page: Page): Promise<{ id: string; is_anonymous: boolean } | null> {
  return page.evaluate(() => {
    const key = Object.keys(localStorage).find(
      (k) => k.startsWith('sb-') && k.endsWith('-auth-token'),
    );
    return key ? JSON.parse(localStorage.getItem(key)!).user : null;
  });
}

test('a first-time visitor gets a guest session and sees the empty trips list', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByText('No trips yet')).toBeVisible();
  const user = await storedUser(page);
  expect(user?.id).toBeTruthy();
  expect(user?.is_anonymous).toBe(true);
});

test('reloading keeps the same guest', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('No trips yet')).toBeVisible();
  const before = await storedUser(page);

  const signUps: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/auth/v1/signup')) signUps.push(request.url());
  });
  await page.reload();

  await expect(page.getByText('No trips yet')).toBeVisible();
  expect((await storedUser(page))?.id).toBe(before?.id);
  expect(signUps).toHaveLength(0);
});

test('an unreachable backend shows an error that can be retried', async ({ page }) => {
  let offline = true;
  await page.route('**/auth/v1/**', (route) => (offline ? route.abort() : route.continue()));
  await page.goto('/');

  await expect(page.getByText('Could not connect')).toBeVisible({ timeout: 20_000 });
  offline = false;
  await page.getByRole('button', { name: 'Try again' }).click();

  await expect(page.getByText('No trips yet')).toBeVisible();
});
