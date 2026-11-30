# Test Plan: Estora

Phase 7 · 2026-11-30 · Branch `feat/site-v1` (PR #1) · Inputs: Launch Brief §6 (AC-1…AC-12), `docs/requirements.md`, `docs/security/threat-model.md`.

## Scope
The static export: Home, Properties, 8 property pages, About, Contact, Privacy and 404, plus sitemap, robots, icons and Open Graph images. There's no backend, no auth and no data storage (D-002), so RLS, API and auth testing don't apply.

## Environments and test data
- **Local export** served by `scripts/serve.mjs`, which mimics GitHub Pages (index.html per folder, 404.html with status 404, gzip, optional base path). The suites run twice: at `/`, and under the Pages base path `/estora-website/` (`NEXT_PUBLIC_BASE_PATH`, `BASE_PATH`, `BASE_URL`).
- **Live URL** (phase 8): `BASE_URL=https://badersalis.github.io/estora-website/ npm run e2e`.
- Data is the fictional content in `src/content/` only. No real personal data anywhere: the form test uses "Alexandra Moreau / alexandra@example.com".
- Browsers: Playwright Chromium, desktop (1440×900) and mobile (Pixel 7) projects.

## Acceptance criteria coverage
| AC | How it's verified | Status (local, 2026-11-30) |
|---|---|---|
| AC-1 routes and links | e2e: 13 routes return 200, with one h1, a title, the disclosure and no console errors; crawl of internal links; unknown path → 404 page | ✅ |
| AC-2 filters and empty state | e2e: chips, URL sync, filtered URL applied on load, stale link → empty state → *Clear filters* (D-022) | ✅ |
| AC-3 detail pages | e2e on 2 EU + 2 US homes (incl. "Price on request"): gallery, currency, specs, features, location, enquiry pre-selects the home; lightbox keyboard behaviour and focus return | ✅ |
| AC-4 form | e2e: inline errors, error summary and focus; success state, focus moves to it; **no non-GET request and none of the entered data in any request**; CSP `form-action 'none'` | ✅ |
| AC-5 responsive | e2e: no horizontal scroll at 360/768/1024/1440/1920 on 5 pages; mobile menu dialog. Visual pass against the board at 1440 and 390 | ✅ |
| AC-6 accessibility | axe-core (wcag2a/aa, 21a/aa, 22aa) on 6 pages × 2 projects: **0 serious/critical**; alt text; skip link; Lighthouse Accessibility 100 on 5 pages | ✅ |
| AC-7 reduced motion | e2e with `reducedMotion: reduce`: all reveals visible, Lenis not started; CSS turns off animations and view transitions | ✅ |
| AC-8 Lighthouse | Local mobile runs below. **The binding run is on the live URL in phase 8** | ✅ locally, live pending |
| AC-9 SEO | Unique title/description/canonical per page (`pageMetadata`), OG + Twitter image per page, sitemap.xml (13 URLs), robots.txt, `RealEstateAgent` + `RealEstateListing` JSON-LD; Lighthouse SEO 100 | ✅ |
| AC-10 content | Footer disclosure asserted on every route; reserved phone numbers and `.example` email; asset register unchanged since D-017 | ✅ |
| AC-11 design match | Visual comparison with the board at 1440/390; deviations listed in D-024 | ✅ (D-024) |
| AC-12 CI and deploy | CI workflow runs lint, typecheck, unit, build and e2e. **Not run yet: GitHub billing lock (D-021)** | ⛔ blocked |

## Unit tests (Vitest, `tests/unit/`)
18 tests: price and area formatting per currency; filter parse/serialise/apply; stale-filter detection; `?property=` whitelist; form validation and first name; content integrity (8 homes, 4 + 4, currency per region, advisors, ≥ 5 photos each); photo manifest (alt, credit, widths); JSON-LD escaping (it caught a real bug: the `<` escape was a no-op, fixed); nav active state.

## End-to-end tests (Playwright, `tests/e2e/site.spec.ts`)
40 tests × 2 projects = **80**, all passing at `/` and under `/estora-website/`.

## Security checks
- `npm audit` (all deps and `--omit=dev`): **0 vulnerabilities**.
- `dangerouslySetInnerHTML` only for constants: the head script and JSON-LD built from content, escaped (T1).
- CSP meta on every page (`default-src 'self'`, `form-action 'none'`, `object-src 'none'`); no third-party request at runtime (fonts self-hosted by next/font; the only external URLs in the bundle are schema.org, the Unsplash credit links and a core-js licence string).
- Query params are only matched against known enums and slugs, never rendered (T1).
- No secrets exist; `.env.example` is still untracked pending the freelancer's look (D-020).

## Performance checks (Lighthouse 12, mobile, devtools throttling, local Pages-like server with gzip)
| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 93 | 100 | 100 | 100 | 2.37 s | 0 | 199 ms |
| Properties | 93 | 100 | 100 | 100 | 2.00 s | 0 | 235 ms |
| Villa Lucerna (detail) | 89–92 | 100 | 100 | 100 | 2.03 s | 0 | 270–350 ms |
| About | 96 | 100 | 100 | 100 | 2.18 s | 0 | 145 ms |
| Contact | 94 | 100 | 100 | 100 | 1.77 s | 0 | 252 ms |

Fixes made during the pass: an 828 px image width; preload of the LCP image (AVIF srcset) from `<head>`; no reveal and eager images on first-row cards; server-rendered cards so the photo manifest doesn't ship to the browser. Lighthouse's *simulated* throttling reported LCP 4–6 s while the observed LCP was 0.2–0.9 s: the simulation charges the whole JS chain to the hero image. Devtools throttling is used as the reference.

**Motion budget:** Lenis chunk 6.2 KB gzip (lazy, fine pointers only), reveal and header logic < 1 KB, no animation library (D-013). Total JS on `/` is about 176 KB gzip, mostly React and the Next runtime. CSS is 10 KB gzip.

## Exit criteria
All of AC-1…AC-11 met locally; no open critical or high findings; AC-8 confirmed on the live URL; AC-12 needs CI to run.

## Results and defects
| # | Finding | Severity | Status |
|---|---|---|---|
| 1 | JSON-LD `<` escape was a no-op (backslash lost) | Medium | Fixed, unit test added |
| 2 | Next 16 prefetch payloads 404 on static hosts | Medium | Fixed with post-build step (D-023) |
| 3 | Home header switched from fixed to sticky on scroll and moved the hero 68 px (from the board) | Medium (CLS) | Fixed (D-024) |
| 4 | Contact page two columns at 390 px (inline style beat the media query) | Medium | Fixed |
| 5 | First-row cards hidden by reveal and lazy-loaded; LCP 4.15 s on Properties | Medium | Fixed |
| 6 | Photo manifest and copy shipped to the browser on /properties | Low | Fixed |
| 7 | Detail-page TBT 270–350 ms under 4× CPU throttle (hydration of a long page) | Low | Open: watch on live run |
| 8 | Lighthouse "legacy JavaScript" ~13 KB (Next polyfills) | Low | Accepted |
