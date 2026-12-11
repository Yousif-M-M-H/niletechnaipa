import { expect, test, type Page } from '@playwright/test';
import { BREAKPOINTS, PAGES, REMOVED_PATHS, SECTIONS } from './pages';

const collectConsoleErrors = (page: Page): string[] => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
};

test.describe('every page', () => {
  for (const { path, h1 } of PAGES) {
    test(`${path} loads with title, description and no console errors`, async ({ page }) => {
      const errors = collectConsoleErrors(page);
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
      await expect(page).toHaveTitle(/Niletechna/);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description?.length ?? 0).toBeGreaterThan(50);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://niletechnaipa.com${path}`,
      );
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  }

  test('unknown routes serve the 404 page', async ({ page }) => {
    const response = await page.goto('/does-not-exist/');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  });
});

test('all internal links and anchors resolve', async ({ page, request }) => {
  const checked = new Set<string>();
  for (const { path } of PAGES) {
    await page.goto(path);
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href') ?? ''));
    for (const href of hrefs) {
      if (/^(mailto:|tel:|https?:)/.test(href)) {
        expect(href, 'external links must be https, mailto or tel').not.toMatch(/^http:/);
        continue;
      }
      const url = new URL(href, `http://localhost${path}`);
      const key = url.pathname + url.hash;
      if (checked.has(key)) continue;
      checked.add(key);
      const res = await request.get(url.pathname);
      expect(res.status(), `${href} on ${path}`).toBe(200);
      if (url.hash) {
        await page.goto(url.pathname);
        await expect(page.locator(url.hash), `${href} anchor`).toHaveCount(1);
        await page.goto(path);
      }
    }
  }
  expect(checked.size).toBeGreaterThanOrEqual(SECTIONS.length);
});

test('static SEO files are published', async ({ request }) => {
  for (const file of ['/robots.txt', '/sitemap-index.xml', '/CNAME', '/favicon.ico', '/favicon.svg', '/og-image.png']) {
    const res = await request.get(file);
    expect(res.status(), file).toBe(200);
  }
  expect((await (await request.get('/CNAME')).text()).trim()).toBe('niletechnaipa.com');
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const { path } of PAGES) expect(sitemap).toContain(`https://niletechnaipa.com${path}`);
});

test.describe('one-page layout', () => {
  test('has every section, in order, with its heading', async ({ page }) => {
    await page.goto('/');
    const ids = await page.$$eval('main > section[id]', (els) => els.map((e) => e.id));
    expect(ids).toEqual(SECTIONS.map((s) => s.id));
    for (const { id, heading } of SECTIONS) {
      await expect(page.locator(`#${id}`).getByRole('heading', { level: 2 })).toHaveText(heading);
    }
  });

  test('old pages are gone', async ({ request }) => {
    for (const path of REMOVED_PATHS) {
      expect((await request.get(path)).status(), path).toBe(404);
    }
  });

  test('lists three services, with no customs recordation', async ({ page }) => {
    await page.goto('/');
    const services = page.locator('#services .service h3');
    await expect(services).toHaveText(['Trade marks', 'Patents', 'Industrial designs']);
    await expect(page.getByText(/customs/i)).toHaveCount(0);
    await expect(page.locator('[data-todo]')).toHaveCount(0);
  });

  test('document lists open on demand, including PCT filings', async ({ page }) => {
    await page.goto('/');
    const patents = page.locator('#patents');
    const pct = patents.getByRole('heading', { name: 'Based on a PCT application' });
    await expect(pct).toBeHidden();
    await patents.getByText('Documents required').click();
    await expect(pct).toBeVisible();
  });

  test('desktop nav jumps to a section and highlights it', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/#about$/);
    await expect(page.locator('#about h2')).toBeInViewport();
    await expect(nav.getByRole('link', { name: 'About' })).toHaveClass(/is-active/);
  });
});

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 360, height: 780 } });

  test('menu opens, closes with Escape, and closes after jumping to a section', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Menu' });
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    await nav.getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/#services$/);
    await expect(nav).toBeHidden();
    await expect(page.locator('#services h2')).toBeInViewport();
  });
});

test('keyboard users can skip to content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test.describe('responsive layout', () => {
  for (const bp of BREAKPOINTS) {
    for (const { path } of PAGES) {
      test(`${path} at ${bp.width}px has no horizontal scroll`, async ({ page }) => {
        await page.setViewportSize({ width: bp.width, height: bp.height });
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
        // Load lazy images so they appear in the full-page screenshot.
        await page.evaluate(() =>
          Promise.all(
            [...document.images].map((img) => {
              img.loading = 'eager';
              return img.decode().catch(() => undefined);
            }),
          ),
        );
        const slug = path === '/' ? 'home' : path.replaceAll('/', '');
        await page.screenshot({ path: `tests/screenshots/${slug}-${bp.width}.png`, fullPage: true });
      });
    }
  }
});

test('images are optimised, sized and described', async ({ page }) => {
  for (const { path } of PAGES) {
    await page.goto(path);
    const imgs = await page.$$eval('img', (els) =>
      els.map((i) => ({ alt: i.getAttribute('alt'), w: i.getAttribute('width'), h: i.getAttribute('height'), src: i.currentSrc || i.src })),
    );
    for (const img of imgs) {
      expect(img.alt, `alt on ${img.src}`).toBeTruthy();
      expect(img.w && img.h, `dimensions on ${img.src}`).toBeTruthy();
    }
  }
  await page.goto('/');
  // Hero photo: WebP, preloaded, never lazy-loaded.
  const hero = page.locator('img.hero__img');
  await expect(hero).toHaveAttribute('loading', 'eager');
  await expect(hero).toHaveAttribute('src', /\.webp$/);
  await expect(page.locator('link[rel="preload"][as="image"][type="image/webp"]')).toHaveCount(1);
  await expect(hero).not.toHaveClass(/is-loading/);
});
