# Estora — Project Brief

> **Status:** Launch Brief written 2026-11-30, **GO approved 2026-11-30** (D-008). Intake by the Delivery Lead from the freelancer's answers of 2026-11-30.

---

# LAUNCH BRIEF

## 1. Summary
Estora is a **fictional luxury real estate agency** selling premium homes in Europe and the United States. This project is a **self-initiated portfolio showcase**: a polished, high-end, static marketing website that presents a curated portfolio of luxury properties, builds trust in the agency and invites buyers and investors to get in touch. It's a brand website, **not a marketplace or a web app**. Its purpose for the freelancer is a Behance case study that shows product design, a brand identity and front-end engineering of a high standard.

- **Type:** self-initiated showcase, fictional business, no real client. Public portfolio showcase is allowed.
- **Audience and market:** English-speaking buyers and investors in **Europe and the United States only**. English only. Not aimed at Côte d'Ivoire or francophone markets.
- **Primary users:** (1) high-net-worth buyers looking for a primary or second home; (2) property investors comparing premium assets; (3) people interested in premium homes who are browsing for inspiration (a future lead).
- **Job to be done:** "Show me exceptional homes in places I care about, convince me this agency is credible, and make it effortless to start a conversation."

## 2. Must-have features (v1)
1. **Homepage**: a premium hero (full-bleed architectural photography and a confident headline), clear value messaging, featured properties, an agency teaser, a credibility band (figures and markets) and a closing CTA.
2. **Property listings / gallery** (`/properties`): large, elegant property cards (image, name, location, price, beds/baths/area) with simple **client-side filter chips** (All · Europe · United States · Villa · Penthouse · Estate).
3. **Property details** (`/properties/[slug]`, one static page per property): an image gallery, description, price, key specs, features/amenities, location summary and an "Enquire about this property" CTA that leads to the form with the property pre-selected.
4. **About** (`/about`): the agency story, values, approach, markets covered and a fictional team.
5. **Contact** (`/contact` plus a compact block on other pages): a simple enquiry form (name, email, phone optional, interest/property, message) with validation and a success state, plus fictional contact details and offices.

**Supporting pages (needed for quality, not features):** Privacy note (`/privacy`), a 404 page, plus sitemap, robots and Open Graph images.

## 3. Out of scope for v1
Accounts and login, dashboards, a database or CMS, search with a backend, mortgage calculators, saved favourites, interactive maps, 360° or virtual tours, agent chat, multi-language support, currency conversion, a blog, analytics or tracking, cookies, real form delivery (email or CRM), AI features, a custom domain. Any of these later is a change request.

## 4. Content rules
- **Everything is fictional demo content**: agency, team, properties, prices, figures, addresses and contact details.
- **8 properties** in relevant markets, priced in local currency. **Europe (EUR):** Marbella (Spain), Lake Como (Italy), Saint-Jean-Cap-Ferrat (France), Comporta (Portugal). **United States (USD):** Malibu (CA), The Hamptons (NY), Aspen (CO), Miami Beach (FL). Exact cities are confirmed in phase 1. Location is given at neighbourhood level only, never as a real street address.
- **Contact details use reserved or non-routable values** (US `555-01xx` numbers, `example` domain emails or similar), so the site never points to a real person or a real business.
- **Disclosure:** the footer says *"Estora is a fictional agency. Portfolio concept designed & built by bader.salis."* The contact form's success message says no message was sent. This keeps fictional listings and prices from being mistaken for real offers.
- Voice: refined, assured, warm. International luxury register in British/US-neutral English, with no clichés and no superlatives that can't be backed up.

## 5. Look and feel
- **Main inspiration:** the freelancer's HavenHues Behance design (`docs/design/inspiration/01-havenhues-behance-overview.jpeg`). We take its principles and don't copy it. See `docs/design/inspiration-board.md`.
- **Vibe:** luxurious, elegant, modern. **Light site with deep navy sections** (navy + white palette).
- Clean typography, generous whitespace, large architectural and luxury photography, large elegant property cards, smooth scrolling, subtle scroll reveals, refined hover effects and transitions. Fully responsive (mobile, tablet, desktop).
- **New brand identity:** a wordmark/logo, a monogram for the favicon and app icon, the colour palette, typography and photography direction. No existing brand assets (`docs/brand/brand-inputs.md`).
- Avoid: generic templates, the marketplace feel, clutter, heavy effects that hurt performance, and anything resembling the Framer "Estoraa" template.

## 6. Acceptance criteria (v1, testable)
| # | Criterion | How it's verified |
|---|---|---|
| AC-1 | Home, Properties, 8 property detail pages, About, Contact, Privacy and 404 are built and reachable from the navigation and footer | Playwright crawl on the live URL: every route returns 200, no broken internal links |
| AC-2 | Filter chips on `/properties` filter the cards correctly; an empty result shows an empty state with a reset action | Playwright test |
| AC-3 | Each detail page shows the gallery, price in the right currency, beds/baths/area, description, features, location and an enquiry CTA that pre-selects the property on the contact form | Playwright test on 2 EU + 2 US properties |
| AC-4 | The contact form validates required fields and email format with accessible inline errors, shows a success state, and **sends no data anywhere** (no network request on submit) | Playwright plus a network assertion |
| AC-5 | Responsive with no horizontal scroll or overlap at 360, 768, 1024, 1440 and 1920 px | Playwright screenshots, reviewed against Figma |
| AC-6 | Accessibility: WCAG 2.2 AA contrast, keyboard navigation with visible focus, alt text on all content images, semantic landmarks; axe reports 0 serious/critical issues | axe-core in Playwright |
| AC-7 | Motion respects `prefers-reduced-motion` (smooth scroll and reveals turned off) | Playwright emulation |
| AC-8 | Lighthouse (mobile, live URL): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; LCP < 2.5 s, CLS < 0.1 | Lighthouse report saved in `docs/qa/` |
| AC-9 | SEO basics: unique title and description per page, Open Graph image, `sitemap.xml`, `robots.txt`, canonical URLs, `RealEstateListing`/`Organization` structured data | Production build check |
| AC-10 | English only, all content fictional, disclosure line in the footer, every image and font in `docs/design/asset-register.csv` with a verified free licence | Content and asset review |
| AC-11 | The built UI matches the approved Figma frames (tokens, components, layouts) and the adopted inspiration items are traceable | Design QA, board section 5 |
| AC-12 | Lint, typecheck, unit tests and build pass in CI; deployed to GitHub Pages; live smoke test passes | CI logs plus a live Playwright run |

## 7. Stack and integrations
| Layer | Choice | Notes |
|---|---|---|
| Design | **Figma**: new file "Estora — Luxury Real Estate Website" in the *awesome bss's team* workspace | Cover, foundations (variables), components, wireframes, desktop + mobile hi-fi with states, prototype, Behance showcase frames |
| Frontend | **Next.js (App Router) static export**, TypeScript, Tailwind CSS | Property data in typed local files (`src/content/properties.ts`) |
| Motion | CSS first; **Motion** (MIT) for reveals and transitions; **Lenis** (MIT) for smooth scroll | Reduced-motion fallbacks, lazy-loaded |
| Images | Free-licensed photography (Unsplash Licence, checked per image), pre-optimised to AVIF/WebP at build | Logged in the asset register; no reference files shipped |
| Fonts | Free/open licence only (e.g. SIL OFL from Google Fonts), self-hosted | Paid fonts are a hard gate |
| Backend | **None.** No Supabase (D-002) | |
| AI | **None.** No local Llama (D-002). The standard AI deployment note does not apply | If AI is added later, it's a change request: live AI only in local dev, with pre-generated output on the static site, and a hosted model is a paid change |
| Repo | **`badersalis/estora-website`, public** | `main` + `feat/*` branches, PRs, CI |
| Hosting | **GitHub Pages** via Actions → `https://badersalis.github.io/estora-website/` | `NEXT_PUBLIC_BASE_PATH=/estora-website` |
| Quality | ESLint, `tsc --noEmit`, Vitest, Playwright + axe, Lighthouse | Also run against the live URL |

## 8. Checkpoints, showcase, credit
- **Checkpoint: after design.** The autopilot runs phases 1–3 (requirements, design direction, UX and Figma), then **stops and presents the design checkpoint** (below). No code, repo or deploy until the freelancer approves the design.
- **Showcase:** **Behance only** (the freelancer handles LinkedIn and Instagram personally). Full package as drafts: cover, bento grid, screen collage with app icon, ≥ 1 image, ≥ 1 video, case study copy. Kept local and gitignored.
- **Restrictions:** no real client information or personal data. Everything is labelled fictional/concept.
- **Credit line:** "Designed & built by bader.salis" · Product Design · UI/UX · Full-stack Engineering · Figma, Next.js.
- **CTA:** the freelancer's contact email (kept in the local freelancer profile, not in this public repo), used in the Behance case study only, **not** on the Estora site.

### Design checkpoint: what you'll review before any code
1. Brand identity: the Estora wordmark, monogram, palette (navy + white with an accent), type pairing and photography direction.
2. Foundations in Figma: colour, type, spacing, radius and elevation variables (named to match the code tokens).
3. Components: navigation, buttons, property card (with hover), filter chips, gallery, spec list, form fields (default/focus/error), footer.
4. Hi-fi screens, **desktop + mobile**: Home, Properties, Property detail, About, Contact, 404.
5. States: filter empty state, form errors, form success, image loading.
6. Motion spec and delight backlog: hero entrance, scroll reveals, card hover, page transitions, smooth scroll, plus the reduced-motion behaviour.
7. Inspiration traceability: what was adopted or adapted from HavenHues, and what was deliberately not copied.
8. The 8 fictional properties: names, locations, prices and the selected photography.
9. The Figma prototype link (clickable Home → Properties → Detail → Contact flow).

You reply **"approve design"** (or give changes). The autopilot then continues with phases 4–11.

## 9. What GO authorizes (concrete for Estora)
On **GO**, without asking again:
1. Run phases 1–3: write `docs/requirements.md`, run design research and visual direction, fill the inspiration board and the delight backlog.
2. **Create the Figma file** "Estora — Luxury Real Estate Website" in *awesome bss's team* and build the identity, foundations, components, screens, prototype and showcase frames in it.
3. Search and download **free-licensed** photography (Unsplash) and **open-licence fonts**, logging each one in the asset register.
4. **Stop at the design checkpoint.** After "approve design":
5. `git init` in `D:\estora-website`, **create the public GitHub repo `badersalis/estora-website`**, push, work on `feat/*` branches, open PRs and merge them when CI is green.
6. Install free, open-source npm dependencies (Next.js, Tailwind, Motion, Lenis, Vitest, Playwright, axe-core, sharp and similar).
7. **Enable GitHub Pages** (source: GitHub Actions) and deploy; run the smoke, e2e, accessibility and Lighthouse checks against the live URL.
8. Write the deliverables bundle (`docs/deliverables/`), and the **Behance case study package as local drafts** (`docs/content/`, gitignored), including device-mockup renders and a walkthrough video.
9. Update the pipeline status, the decision log and the assumptions file throughout, and run the retrospective.

**Hard gates that still apply (the autopilot stops and asks):** anything paid (paid fonts, stock, plugins, plans, a custom domain); **publishing** the Behance project or posting anywhere; adding scope (maps, CMS, a database, AI, real form delivery = change request); deleting any repo, file set or resource; creating or handling credentials (the GitHub login is yours to fix); accepting a high or critical risk. **Not authorized:** creating or using a Supabase project or the local Llama model.

## 10. Pre-flight (2026-11-30)
| Check | Result | Needed for | Fix outstanding |
|---|---|---|---|
| Node.js / npm | ✅ v24.11.1 / 11.6.2 | Build | none |
| Figma MCP | ✅ "awesome bss", admin on 2 starter teams | Phases 2–3, 10 | none |
| GitHub `gh` | ❌ `GH_TOKEN` env var is invalid (401) and no saved login | **Phase 5 (repo) and phase 8 (deploy)**, after the design checkpoint | Remove `GH_TOKEN` from the Windows user environment, restart the terminal, run `gh auth login --scopes repo,workflow` |
| Supabase MCP | ✅ responds (1 active, 1 paused project) | Not used (D-002) | none |
| Ollama | ❌ installed, not running | Not used (D-002) | none needed |
| Playwright | ⚠️ not installed | Phase 7 | Installed into the project during the build |

The GitHub ❌ doesn't block anything before the design checkpoint. If it isn't fixed when the design is approved, the autopilot stops at phase 5.

---

# PROJECT BRIEF (detail)

## Overview
- Project name: Estora
- Client/company: none (fictional agency, self-initiated showcase)
- Industry: luxury residential real estate
- Geography: Europe and United States; English only
- Stage: concept / portfolio piece

## Problem and users
- Problem: a premium agency needs a modern, elegant site that showcases luxury properties, builds credibility and attracts buyers and investors.
- Primary user: HNW buyers (EU/US), investors, and people browsing premium homes.
- Current alternatives (for context, not research): template-driven agency sites and listing portals. Estora is meant to feel curated rather than marketplace-like.
- Evidence available: none; fictional brief. Personas and claims are labelled assumptions.

## Business goals (for the freelancer)
- Desired outcome: a Behance case study that wins product design and front-end work.
- Success: a polished live site, a complete Behance draft package, all acceptance criteria met.

## Brand inputs
- None provided. The identity is created in phase 2. See `docs/brand/brand-inputs.md`.

## Risk and constraints
- Sensitive data: none. The form transmits nothing.
- Regulated activity: none. Real estate marketing claims are fictional and disclosed.
- Hosting: GitHub Pages (static, public repo).

## Evidence status
See `docs/assumptions-and-unknowns.md`.
