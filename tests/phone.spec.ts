import { expect, test } from '@playwright/test';

const MAIN_PHONE = '+249912302763';
const REMOVED_PHONE = '+249183787839';

test('only the main phone number is published', async ({ page }) => {
  await page.goto('/');
  const telLinks = await page.$$eval('a[href^="tel:"]', (as) => as.map((a) => a.getAttribute('href')));
  expect(telLinks.length).toBeGreaterThan(0);
  for (const href of telLinks) expect(href).toBe(`tel:${MAIN_PHONE}`);

  const html = await page.content();
  expect(html).not.toContain(REMOVED_PHONE);
  expect(html).not.toContain('183 787 839');

  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
  expect(ld.telephone).toBe(MAIN_PHONE);
});
