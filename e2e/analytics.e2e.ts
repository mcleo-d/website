import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { builtPages } from './pages';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const MEETUP_GROUP = 'https://www.meetup.com/london-js/';

const blogPost = builtPages().find((url) => /^\/blog\/(?!type\/)[^/]+\/$/.test(url));

function recordCountRequests(page: Page): string[] {
  const requests: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.hostname.endsWith('.goatcounter.com') || url.pathname === '/js/count.js') {
      requests.push(request.url());
    }
  });
  return requests;
}

test('nothing is counted on localhost', async ({ page }) => {
  expect(blogPost, 'a built blog post').toBeTruthy();
  const requests = recordCountRequests(page);

  await page.goto('/');
  await page.goto(blogPost as string);
  await page.waitForLoadState('networkidle');

  expect(requests).toEqual([]);
});

test('visiting three pages sets no cookies and stores nothing', async ({ page, context }) => {
  for (const url of ['/', blogPost as string, '/privacy/']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
  }

  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => window.localStorage.length)).toBe(0);
});

test('every link to the Meetup.com group is counted as a click', async ({ page }) => {
  await page.goto('/');

  const links = page.locator(`a[href="${MEETUP_GROUP}"]`);
  const counted = page.locator(
    `a[href="${MEETUP_GROUP}"][data-goatcounter-click="meetup-register"]`
  );
  expect(await links.count()).toBeGreaterThan(0);
  expect(await counted.count()).toBe(await links.count());
  await expect(counted.first()).toHaveAttribute('data-goatcounter-title', /\S/);
});

test('the footer Privacy link leads to a page that passes axe', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer').getByRole('link', { name: 'Privacy' }).click();
  await expect(page).toHaveURL(/\/privacy\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Privacy' })).toBeVisible();

  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(results.violations.map((violation) => violation.id)).toEqual([]);
});
