# niletechnaipa.com

Website for Niletechna, trade mark, patent and industrial design agents in Khartoum since 1965.

Static site built with [Astro](https://astro.build), hosted on GitHub Pages at https://niletechnaipa.com.

## Work on it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm test           # builds, serves and runs the Playwright suite
```

`npm test` needs a Playwright Chromium (`npx playwright install chromium`), or set `PW_CHROME` to an existing Chrome binary.
Screenshots at 360, 768, 1024 and 1440px are written to `tests/screenshots/`.

## Where things are

| What | Where |
|---|---|
| Company facts, contact details, services | `src/data/site.ts` |
| Page | `src/pages/index.astro` (one page) and `404.astro` |
| Page sections | `src/components/sections/` (Hero, Services, About, Contact) |
| Colours, type, spacing | `src/styles/global.css` |
| Logo (vector) | `src/assets/logo.svg` |
| Favicons and social image | `public/`, regenerate with `node scripts/gen-icons.cjs` |

## Publish to GitHub Pages

1. Create an empty repository on GitHub (for example `niletechnaipa`). Do not add a README.
2. Push this folder:
   ```bash
   git remote add origin https://github.com/<your-user>/niletechnaipa.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The `Deploy to GitHub Pages` workflow then builds, tests and publishes on every push to `main`.
4. **Settings → Pages → Custom domain:** enter `niletechnaipa.com` and save (the `public/CNAME` file keeps it set).
5. At your domain registrar, add DNS records:
   - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optionally `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` pointing to `<your-user>.github.io`
6. When the DNS check passes (minutes to 24 hours), tick **Enforce HTTPS**.
7. Recommended: verify the domain under your GitHub account (**Settings → Pages → Verified domains**) to stop anyone else claiming it.
