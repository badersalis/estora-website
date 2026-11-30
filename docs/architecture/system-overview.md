# System Overview: Estora

Phase 4 · 2026-11-30 · Inputs: Launch Brief §6–7, `docs/requirements.md`, approved design board (`docs/design/board/`, D-018), `docs/design/motion-spec.md`, decisions D-001–D-018.

## Context and users
A static marketing site for a fictional luxury agency (D-001, D-005). Visitors: HNW buyers, investors and browsers in the EU and US, on phone and laptop, reading English. There are no accounts, no back office and no server.

## Functional requirements (from the Launch Brief)
Home · Properties with filter chips (region × type, URL-synced, empty state) · 8 property detail pages (gallery + lightbox, specs, features, location, enquiry CTA) · About (story, values, markets, team as monogram cards, D-009, and FAQ) · Contact (front-end-only form, D-004) · Privacy · 404.

## Non-functional requirements
- Lighthouse mobile: Performance ≥ 90, Accessibility/Best Practices/SEO ≥ 95; LCP < 2.5 s; CLS < 0.1 (AC-8).
- WCAG 2.2 AA; axe has 0 serious/critical issues; keyboard-complete; reduced-motion fallbacks (AC-6, AC-7).
- Works with JS disabled for content: every page is pre-rendered HTML. JS only enhances filters, form, lightbox, motion.
- No cookies, no analytics, no third-party requests at runtime (fonts self-hosted).

## Proposed stack and rationale
| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) with `output: "export"`, React, TypeScript strict | Static HTML per route, file-based metadata, studio default (D-001) |
| Styling | Tailwind CSS v4 with the board tokens as CSS variables (`@theme`) | Token names match Figma and the board (figma.md token map) |
| Fonts | `next/font/google`: Instrument Serif and Instrument Sans, self-hosted at build | OFL; no runtime Google requests |
| Images | Build script (sharp) turns `assets/photos/**` into AVIF + WebP + JPEG at 640/1080/1600/2400 under `public/photos/`, plus a typed manifest with width, height and a tiny blur placeholder | `next/image` optimisation isn't available in static export; responsive `<picture>` keeps LCP low and CLS at 0 |
| Motion | CSS keyframes and transitions + one shared IntersectionObserver; View Transitions API for the page cross-fade; Lenis lazy-loaded on fine pointers only | D-013: no Motion library; ~7–8 KB total motion JS |
| Content | Typed local modules in `src/content/` (properties, advisors, markets, stats, FAQ) and a photo manifest generated from `assets/photos/README.md` | No database or CMS (D-002) |
| Tests | Vitest for logic; Playwright + @axe-core/playwright against the exported `out/` and, after deploy, the live URL | AC-1…AC-7, AC-12 |
| Hosting | GitHub Pages via Actions, `basePath=/estora-website` from env | Free; public repo (D-001) |

## Component boundaries
```
src/
  app/                      routes (all statically generated)
    layout.tsx              fonts, header, footer, skip link, JSON-LD Organization
    page.tsx                Home
    properties/page.tsx     list (server) + <PropertyFilters> (client)
    properties/[slug]/page.tsx  generateStaticParams over 8 slugs; JSON-LD RealEstateListing
    about/ contact/ privacy/ not-found.tsx
    sitemap.ts robots.ts opengraph-image (static JPEG per route set)
  components/
    layout/   Header (transparent → solid), MobileMenu (focus trap), Footer
    ui/       Button, Chip, Picture, Icon (Lucide subset as inline SVG sprite), Overline
    property/ ResidenceCard, Gallery, Lightbox, SpecGrid, EnquiryCard, MobilePriceBar
    contact/  EnquiryForm (client), validation in lib/
    motion/   Reveal, ArchReveal, HeroSettle, SmoothScroll (lazy)
  content/   properties.ts, advisors.ts, markets.ts, site.ts, photos.generated.ts
  lib/       format (price per currency/locale, area units), filters (parse/serialize/apply), validate (form), seo
scripts/     build-photos.mjs (sharp + manifest), check-assets.mjs
```
Client components are limited to: Header scroll state, MobileMenu, PropertyFilters, Gallery/Lightbox, EnquiryForm, motion helpers.

## Data flow
Build time: `assets/photos` + README → `scripts/build-photos.mjs` → `public/photos/*` + `src/content/photos.generated.ts` → Next.js renders 14 HTML routes to `out/`.
Runtime: the browser loads static HTML/CSS. Filters read and write `?region=&type=` with `history.replaceState`. Detail-page "Enquire" links to `/contact?property=<slug>`, which pre-selects the interest field client-side. Form submit validates locally and shows success. **No network request is made** (AC-4).

## Data model (TypeScript)
```ts
type Region = "europe" | "us"; type PropertyType = "villa" | "estate";
interface Property { slug; name; region; city; area; country; type; status: "Exclusive"|"New"|"Under offer"|null;
  price: number | null /* null = on request */; currency: "EUR"|"USD"; beds; baths; interior; plot; unit: "m2"|"sqft";
  yearBuilt; renovated?; featured; advisorId; summary; description: string[]; features: string[];
  location: { summary; distances: [label: string, time: string][] } }
interface Photo { src; alt; credit; url; width; height; blurDataURL; variants }
```
Ported 1:1 from the approved board (`docs/design/board/data.js`) so copy stays as approved.

## API and integrations
None at runtime. Build-time only: npm registry and Google Fonts (font download by `next/font`).

## Trust boundaries
Only one: the visitor's browser and the static files. No secrets exist; `.env.example` holds only `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL`.

## Reliability and operations
Static files on GitHub Pages. Rollback means re-running the deploy workflow on a previous commit. Smoke test: Playwright crawl of every route on the live URL.

## Cost assumptions
€0: GitHub free (public repo), Pages, open-source dependencies, OFL fonts, Unsplash License photos.

## Open risks
- GitHub login still missing (blocks repo and deploy; the build proceeds locally).
- GitHub Pages can't set HTTP headers, so the CSP is delivered by `<meta>` (no `frame-ancestors`); see the threat model.
- Image weight: 56 photos × variants; the hero must stay < 200 KB on mobile for LCP.
