# Production Readiness: Estora

Phase 7 · 2026-11-30 · Checked on the production build (`npm run build`, Pages base path). Re-check items marked *live* in phase 8.

| Area | Check | Status | Evidence |
|---|---|---|---|
| Sitemap | `sitemap.xml` lists the 13 indexable URLs with absolute Pages URLs | ✅ | `src/app/sitemap.ts`, `out/sitemap.xml` |
| Robots | `robots.txt` allows all and points to the sitemap | ✅ | `src/app/robots.ts`. Note: on a project Pages site, crawlers read `badersalis.github.io/robots.txt` (the user site), not ours; the sitemap is still discoverable via Search Console if ever needed |
| Metadata | Unique title and description per page; title template `%s · Estora`; canonical per page | ✅ | `src/lib/seo.ts`, Lighthouse SEO 100 |
| Open Graph / Twitter | 1200×630 JPEG per page set (site + one per home) | ✅ | `public/og/` (generated), `pageMetadata` |
| Structured data | `RealEstateAgent` (labelled fictional) site-wide; `RealEstateListing` per home with offer/currency | ✅ | `layout.tsx`, `properties/[slug]/page.tsx` |
| hreflang | Not needed: English only, one locale (Launch Brief §1) | n/a | |
| 404 | Branded 404, `noindex`, served with status 404 by Pages | ✅ | `src/app/not-found.tsx`, e2e |
| Icons | SVG favicon + 180 px Apple touch icon | ✅ | `src/app/icon.svg`, `apple-icon.png` |
| Performance budgets | LCP < 2.5 s, CLS < 0.1, Perf ≥ 90 (mobile) | ✅ locally (detail page 89–92), *live* pending | `docs/qa/test-plan.md` |
| Images | AVIF/WebP at 640/828/1080/1600/2400, intrinsic sizes, blur placeholder, lazy below the fold, LCP preload | ✅ | `scripts/build-photos.mjs`, `Picture.tsx` |
| Fonts | Self-hosted, subset, `display: swap`, OFL | ✅ | `next/font/google` at build |
| Cookie consent | **Not required:** no cookies, no analytics, no trackers, no third-party requests | ✅ n/a | Privacy page, CSP `connect-src 'self'` |
| Privacy page | States that nothing is collected, no cookies, hosting logs by GitHub, photo licences | ✅ | `/privacy/` |
| Security headers | CSP via meta; `referrer` meta; no `frame-ancestors`/HSTS possible on Pages (accepted, threat model T6) | ✅ | `layout.tsx` |
| Accessibility | WCAG 2.2 AA: axe 0 serious/critical, keyboard, focus visible, reduced motion | ✅ | e2e AC-6/AC-7 |
| Disclosure | "Estora is a fictional agency. Portfolio concept designed & built by bader.salis." on every page | ✅ | e2e AC-1 |
