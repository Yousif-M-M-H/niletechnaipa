# Security review

Reviewed with the `security-best-practices` (frontend JS guide) and `security-review` skills before each commit.

**Summary:** static site, no backend, no forms, no cookies, no third-party scripts, no secrets. No exploitable findings.

## Controls in place
- Content-Security-Policy meta tag (`src/layouts/Base.astro`): `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`,
  fonts and images self-hosted. Inline styles are allowed (Astro inlines the small CSS for performance); no inline scripts.
- The only script, `public/js/nav.js`, does not touch `innerHTML` or read URL input.
- Every `set:html` renders build-time constants (logo SVG, icon paths, JSON-LD from `src/data/site.ts`); no user input reaches them.
- External links use `rel="noopener noreferrer"`.
- Fonts are self-hosted (`@fontsource`), so no requests go to Google.
- `.gitignore` excludes `.env*`. No credentials anywhere in the repo.
- Deploy workflow uses least-privilege permissions (`contents: read`; `pages: write` and `id-token: write` only in the deploy job).

## Notes
- `npm audit` reports a moderate issue in `css-what` (via Astro's `svgo`). It runs only at build time on our own SVGs and
  ships nothing to visitors, so it is not exploitable here. Re-check when Astro releases an update.
- GitHub Pages cannot send HTTP security headers (HSTS, frame-ancestors). Enable "Enforce HTTPS" in the Pages settings.
