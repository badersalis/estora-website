# Inspiration Board — Estora

The freelancer's own inspirations come first in design decisions. Every item here is reviewed in `design-research` and either adopted, adapted or set aside with a reason, so the final design can be traced back to what inspired it.

**How to add inspiration**
- **Links**: paste them in the table below, or just send them in chat.
- **Files**: drop screenshots, screen recordings, GIFs, photos, mood images, PDFs or Figma exports into `docs/design/inspiration/`. Any file name works. Something like `gradient-mesh-hero.png` helps.
- **In words**: "I love the glassy cards on X", "the colours of a desert sunset", "the scroll feel of Y". Descriptions count too.
- **Named effects**: just name what you'd like to draw from, e.g. glassmorphism, mesh gradient, mesh-gradient text, textured text, grain, aurora background, gradient borders, kinetic type. See the full menu in `.claude/skills/design-research/effects-catalogue.md` (studio repo), or ask for it.
- Say **what exactly** inspires you about each item, and how much (★ to ★★★).

> Reference files are for internal inspiration only. They are not production assets: they are never shipped, published or copied as a whole. Anything used in the product is recreated or sourced with a verified licence (see `asset-sourcing`).

## 1. Freelancer inspirations

| # | Link or file | Category | What exactly inspires you | Strength (★–★★★) | Notes / where you picture it |
|---|---|---|---|---|---|
| 1 | `inspiration/01-havenhues-behance-overview.jpeg` (HavenHues Behance project, "User-Friendly Website Design" board; uploaded by the freelancer 2026-11-30) | layout and composition · colour palette · typography · photography · tone and overall vibe | **Main visual inspiration.** Navy + white palette; clean grotesk type; spacious layouts; large architectural photography; large property cards; oversized wordmark hero and footer; navy stats band; detail page with photo grid and sticky price/enquiry card; FAQ accordion; photo CTA band | ★★★ | Whole site: hero, cards, detail page, footer |
| 2 | Words (intake 2026-11-30) | animation and motion · micro-interactions | Smooth scrolling, subtle animations, refined hover effects and transitions | ★★★ | Scroll reveals, card hover, page transitions |
| 3 | Words (intake 2026-11-30) | tone and overall vibe | "Luxurious, elegant, modern"; should feel like a genuine international property agency for EU/US | ★★★ | Copy, photography choice, whitespace |

**Categories:** colour palette · gradients (linear, radial, mesh, aurora, conic, grain) · surfaces and materials (glassmorphism, liquid glass, neumorphism, claymorphism, grain) · text effects (gradient text, mesh-gradient text, textured text, outline, knockout, glow, chrome, kinetic type, scramble) · background patterns and textures (grid, dots, noise, topographic, geometric, organic blobs) · typography (typefaces, type scale, kinetic type) · animation and motion (page transitions, scroll reveals, parallax, easing, loaders) · micro-interactions (hover, press, toggles, cursor effects) · layout and composition (bento grid, asymmetry, whitespace) · surfaces and depth (glassmorphism, shadows, borders, 3D) · illustration and iconography · photography and imagery · data visualisation · sound and haptics · tone and overall vibe · anything else.

**Things you dislike or want to avoid:**
- Generic templates; anything that feels like a property marketplace or a complex real-estate app.
- Unnecessary complexity or functionality.
- (Studio) Copying HavenHues as a whole: its wordmark-over-photo hero and giant footer wordmark are its signature, so we adapt the principle, not the composition. Also avoid resembling the Framer "Estoraa" template.

## 2. Analysis (filled in by `design-research`)

| # | Element pulled out | Why it works | How we adapt it to this product (not copy) | Fits brand and audience? | Build effort (S/M/L) | Performance / accessibility risk and fallback | Decision |
|---|---|---|---|---|---|---|---|
| 1a | Navy + white palette with high-contrast navy bands | Calm, trustworthy, premium; lets photography carry colour | Own navy value + warm off-white + one restrained accent (proposed in phase 2) | Yes | S | Check AA contrast on navy | Adapted |
| 1b | Oversized wordmark (hero/footer) | Instant brand presence | Use Estora's own wordmark at scale in a different composition (e.g. footer only, or an editorial split hero) | Yes | S | None | Adapted |
| 1c | Large property cards with status tag, price, location, specs | Scannable, image-led | Larger, fewer cards; editorial spacing; refined hover | Yes | M | Image weight; lazy load | Adopted |
| 1d | Search bar under the hero | Marketplace pattern | Out of scope (no search); replace with filter chips on /properties | Partly | — | — | Park: marketplace feel, out of scope |
| 1e | Detail page: photo grid + sticky price/enquiry card + spec icons | Clear, conversion-focused | Gallery + sticky enquiry card; specs; location summary without a live map | Yes | M | Sticky behaviour on mobile becomes a bottom bar | Adapted |
| 1f | Map + 360° virtual tour | Rich detail | Out of scope v1 | — | — | — | Park: out of scope |
| 1g | Stats band (figures) | Credibility | Fictional figures, clearly part of the fictional brand | Yes | S | None | Adopted |
| 1h | FAQ accordion | Answers buyer objections | Optional on About/Contact | Yes | S | Accessible disclosure pattern | Adopted: About FAQ (native details/summary) |

*Preliminary analysis by the Delivery Lead at intake; `design-research` finalises it in phase 2.*

## 3. Studio-found references
References the Delivery Lead finds to complete or challenge the freelancer's set (galleries, Mobbin, competitors, motion sites). Same columns as section 2, plus URL and date accessed.

| # | URL | Date accessed | Element | Why it works | Proposed use | Decision |
|---|---|---|---|---|---|---|
| S1 | Awwwards real-estate SOTDs (Hubtown, Vaulk, AIR, MERSI, Springs), listing pages only | 2026-11-30 | Editorial pacing, full-bleed photography, restrained UI | Lets the homes carry the page | Large spacing, few cards per row, quiet chrome | Adapted (no layout copied) |
| S2 | Competitor scan, 8 brands (docs/research/competitor-analysis.md) | 2026-11-30 | Labelled specs, local units, gallery counter, advisor on listing, status tags, short enquiry form | Buyer expectations in EU/US luxury | Spec grid, m²/sq ft, "1 / 8" counter, advisor monogram, ≤4 tags, optional pre-filled message | Adopted |

## 4. Delight backlog
Signature effects and interactions that could make the product stand out. Ranked so the must-haves get built first.

| Effect | Source (# or S#) | Where it appears | Priority (Must / Should / Nice) | Effort | Reduced-motion / fallback | Status |
|---|---|---|---|---|---|---|
| Arch Reveal: `clip-path: inset(… round …)` with `cqw` radii, opening from a narrow bottom-centre arch to the full frame (900 ms, 2 segments) while the image settles 1.08 → 1 (1000 ms); IntersectionObserver, once | VD, #2 | Home agency teaser, About feature image, market tiles (80 ms stagger) | Must | S–M (CSS + ~0.6 KB shared JS) | Full image, no clip, no scale (also without JS and in capture mode) | Feasible: GO, prototyped (`prototypes/arch-reveal.html`) |
| Hero Settle: image scale 1.06 → 1 (1400 ms, transform only, opacity 1 from the first frame), headline lines rise through a mask (80 ms stagger), CTA fades last | VD, #2 | Home hero | Must | S (pure CSS, 0 KB JS) | Static hero, text visible immediately | Feasible: GO, prototyped; must not delay LCP (checked in phase 7) |
| Residence Card Hover: image scale 1.04 (640 ms), brass hairline underline draws (320 ms), round "→" slides in (320 ms); `:focus-visible` mirrors hover | VD, #1, #2 | Featured rail, Portfolio, "You may also like" | Must | S (pure CSS) | Underline and arrow change instantly, no scale; touch: arrow always visible | Feasible: GO, prototyped |
| Section reveals: opacity + 24 px rise (640 ms), siblings stagger 80 ms (max 4 steps), never inside the first viewport | VD, #2 | All pages below the fold | Must | S (shared observer) | Rendered in place (opacity, 1 ms) | Feasible: GO |
| Smooth scroll (Lenis, MIT, ~4–5 KB gzip, lazy after idle, fine pointers only) | #2 | Global | Should | S | Not loaded under reduced motion or on touch; destroyed if the setting changes at runtime | Feasible: GO with conditions (anchors, focus, lightbox stop, route reset) |
| Header transparent → solid: sentinel IntersectionObserver, navy fill `::before` opacity (320 ms) | VD | Home and detail heroes; other pages start solid | Should | S (~0.3 KB) | Instant switch | Feasible: GO |
| Page cross-fade: View Transitions, 180 ms out + 180 ms in (240 ms total) | VD, #2 | All internal navigation | Should | S–M (≤ 1 KB) | Unsupported browser or reduced motion: instant navigation | Feasible: GO |
| Cursor-following "View" label (desktop fine pointer only) | VD, #2 | Detail gallery images | Nice | S (~0.6 KB) | Not rendered on touch or reduced motion; static "View" chip on focus | Deferred until the Musts are within budget |
| Filter result cross-fade (View Transition around the chip change) | #2 | `/properties` | Nice | S | Instant | Optional, phase 6 if time allows |

## 5. Traceability: inspiration → final design
Filled in by `visual-direction` and `ui-ux-design`, and checked at design QA.

| Inspiration # | Adopted as (token, component, effect) | Where in the product | Implemented and verified? |
|---|---|---|---|
| 1a | Navy 950–300 + porcelain + brass tokens; navy bands (figures, CTA, footer) | All pages | Board ✅ (AA checked, D-015); Figma frames 3-2…8-2 |
| 1b | Giant outlined wordmark in the footer only; hero stays photographic | Footer, every page | Board ✅ |
| 1c | Residence card (4:5 image, tag, serif name, price, labelled specs, hover) | Home featured, Properties, related homes | Board ✅; Figma 3-2, 5-2 |
| 1d | Parked: filter chips instead of a search bar | Properties | Board ✅ |
| 1e | Gallery + sticky enquiry card; mobile bottom price bar | Detail | Board ✅; Figma 4-2 |
| 1g | Figures band (2009 · €4.2bn · 8 markets · 620+), fictional | Home, About | Board ✅ |
| 1h | FAQ disclosure | About | Board ✅ |
| #2 | Arch Reveal, Hero Settle, card hover, reveals, header scrim → solid, Lenis, cross-fade | Global | Board ✅ (CSS); Lenis + View Transitions in phase 6; reduced-motion fallbacks ✅ |
| #3 | Instrument Serif/Sans, editorial copy, spacious grid, luxury photography | Global | Board ✅ |
| S2 | Spec grid, local units, gallery counter, advisor monogram, short form | Detail, Contact | Board ✅ |
