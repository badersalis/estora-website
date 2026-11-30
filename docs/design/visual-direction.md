# Visual Direction — Estora

Phase 2 · 2026-11-30 · Inputs: Launch Brief §5, `docs/brand/brand-inputs.md`, `docs/design/inspiration-board.md` (HavenHues #1, intake words #2–#3), competitor scan (`docs/research/competitor-analysis.md`).

## 1. Brand frame
- **Positioning (fictional):** a boutique international agency for exceptional homes in Europe's and America's most desirable places. Curated rather than exhaustive, discreet, personal.
- **Attributes:** luxurious · elegant · modern (freelancer), plus **calm** and **assured**.
- **Audience:** HNW buyers and investors, EU + US, reading in English on phone and laptop.
- **What the design must do:** let photography carry the emotion; typography carries the luxury; navy carries the trust; whitespace carries the confidence.

## 2. Territories considered
| Territory | Idea | Brings in | Verdict |
|---|---|---|---|
| **A. Quiet Arch** (recommended) | Navy + porcelain white; editorial high-contrast serif for display, clean grotesk for UI; an **arch** motif (doorways of Mediterranean villas, classic loggias) used for the monogram, image masks and a scroll reveal | #1 palette, spacious layout, big imagery, navy bands, large cards; #2 smooth, subtle motion; #3 luxury vibe | **Recommended.** Distinct from HavenHues (all-grotesk, giant wordmark) while keeping what the freelancer loves |
| B. Pure Grotesk | All-sans, tight tracking, huge wordmark, HavenHues-like | #1 almost literally | Rejected: too close to the inspiration, risks reading as a copy |
| C. Night Navy | Dark-first site with gold accents | #1 navy | Parked: heavier, less "white" than the brief asks; gold on navy reads cliché |

## 3. Logo and identity (Territory A)
- **Wordmark:** `ESTORA` set in Instrument Serif (Regular), uppercase, tracking +0.22em, optically kerned. Custom touch: the crossbar of the **A** is lowered and the **O** is slightly narrowed to echo an arch, refined as vectors in Figma (outlined text with manual edits). Clear space = height of the E on all sides; minimum width 88 px.
- **Monogram:** a slim arch outline (1.5 px stroke at 32 px) containing a serif **E**. Used for the favicon, app icon, social avatar and loading mark.
- **Lockups:** horizontal (monogram + wordmark), wordmark only, monogram only. Colour versions: navy on porcelain, white on navy, and the accent (brass) used for hairlines only, never for the full logo.
- **Descriptor (optional):** `INTERNATIONAL HOMES` in the overline style beneath the wordmark on the cover and footer only.

## 4. Colour (roles first)
| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `color.navy.950` | `#0A1424` | Ink: primary text, darkest bands, footer | 18.1:1 on white |
| `color.navy.900` | `#0F1D33` | Navy bands, buttons (primary), header solid | 16.0:1 on white |
| `color.navy.800` | `#1A2B47` | Hover on navy, cards on navy | 13.1:1 on white |
| `color.navy.600` | `#3A4D6E` | Secondary text on light | 8.3:1 on white |
| `color.navy.300` | `#A9B4C7` | Muted text **on navy** | 8.4:1 on navy.950 |
| `color.porcelain` | `#F5F3EE` | Page background (warm white) | navy.950 on it 16.8:1 |
| `color.white` | `#FFFFFF` | Cards, surfaces, text on navy | |
| `color.stone.200` | `#E4DFD5` | Hairlines, dividers, input borders on light | decorative (non-text); inputs also get a 1 px navy.600 border on focus |
| `color.stone.500` | `#6E685D` | Captions, meta on light | 5.0:1 on porcelain ✔ AA |
| `color.brass.400` | `#C2A878` | Accent: hairlines, small overline labels **on navy only**, active filter dot, focus ring on navy | 8.6:1 on navy.950 ✔; **not for text on light** (2.2:1) |
| `color.brass.600` | `#7A5F30` | Accent text on light (sparingly: overlines, links hover) | 5.4:1 on porcelain ✔ AA (D-015; #8A6F3E measured 4.28:1) |
| `color.feedback.error` | `#B3261E` | Form errors | 6.0:1 on white |
| `color.feedback.success` | `#2E6B4F` | Success panel icon/text | 6.3:1 on white |
| `color.scrim` | `linear-gradient(180deg, rgba(10,20,36,0) 35%, rgba(10,20,36,.72) 100%)` | Text over photography (hero, cards with overlay, CTA) | Text sits on the ≥ .55 portion; checked per image at design QA |

Ratio: ~70% porcelain/white, ~25% navy, ≤ 5% brass. No gradients except scrims; the luxury comes from restraint.

## 5. Typography (free, open licences, self-hosted)
- **Display:** *Instrument Serif* (Regular + Italic, SIL OFL 1.1, Google Fonts). Headlines, property names, prices on detail, the wordmark.
- **Text and UI:** *Instrument Sans* (Regular/Medium/SemiBold, SIL OFL 1.1, Google Fonts; same foundry as Instrument Serif. Replaced Inter Tight, which Figma does not offer, D-010). Body, navigation, labels, specs, buttons. Tabular figures (`tnum`) for prices and specs.

| Token | Desktop | Mobile | Font / weight | Tracking | Use |
|---|---|---|---|---|---|
| `type.display.xl` | 120/0.95 | 56/1.0 | Serif 400 | −0.02em | Hero headline |
| `type.display.l` | 80/1.0 | 44/1.05 | Serif 400 | −0.015em | Section openers, detail page name |
| `type.h1` | 56/1.05 | 36/1.1 | Serif 400 | −0.01em | Page titles |
| `type.h2` | 40/1.1 | 30/1.15 | Serif 400 | −0.01em | Section titles |
| `type.h3` | 28/1.2 | 24/1.25 | Serif 400 | 0 | Card titles (large), sub-sections |
| `type.h4` | 20/1.3 | 18/1.35 | Sans 500 | −0.005em | Small headings, card titles (compact) |
| `type.body.l` | 18/1.6 | 17/1.6 | Sans 400 | 0 | Intros, descriptions |
| `type.body` | 16/1.6 | 16/1.6 | Sans 400 | 0 | Body |
| `type.small` | 14/1.5 | 14/1.5 | Sans 400 | 0.005em | Meta, captions |
| `type.overline` | 12/1.4 | 12/1.4 | Sans 500, uppercase | 0.16em | Labels, eyebrow text |
| `type.price` | 24/1.2 | 20/1.2 | Sans 500, `tnum` | 0 | Prices on cards |
| `type.button` | 15/1 | 15/1 | Sans 500 | 0.02em | Buttons, chips |

Italic serif is used for a single emphasised word per headline at most (e.g. "Exceptional homes, *thoughtfully* placed.").

## 6. Space, grid, shape, depth
- **Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Section padding: 160 desktop / 112 tablet / 80 mobile.
- **Grid:** 12 columns, container 1360 px max, gutters 24 (mobile 16), outer margins 64 / 40 / 20.
- **Radius:** `radius.none` 0 for photography and cards (architectural, crisp), `radius.sm` 2 for inputs, `radius.pill` 999 for chips and the small round "→" button, and **`radius.arch`** (top-left and top-right = 50% of width) for arch masks.
- **Borders:** 1 px `stone.200` on light, 1 px `rgba(255,255,255,.14)` on navy.
- **Depth:** almost flat. One shadow token `shadow.float` = `0 24px 48px -24px rgba(10,20,36,.28)` for the sticky enquiry card, mobile bar and lightbox controls.

## 7. Imagery and iconography
- **Photography:** real, warm natural light, golden hour or blue hour; architecture-forward compositions; calm, uncluttered interiors; no people with identifiable faces; consistent warm grade (slightly lifted blacks, subtle warmth) applied in the image pipeline is **not** done. Use images as sourced, with selection doing the work.
- **Ratios:** hero 16:9 (desktop) / 4:5 (mobile); property card 4:5 (portrait, elegant) on Portfolio and 3:2 on Featured rail; gallery main 3:2; arch tiles 3:4.
- **Icons:** *Lucide* (ISC licence), 1.5 px stroke, 20 px default, navy.600; used only for specs (bed, bath, ruler, trees/plot, calendar), arrows, close, menu, check. Always paired with text.

## 8. Motion principles
- **Character:** slow in, settle softly, never bounce. Motion confirms and reveals; it never decorates for its own sake.
- **Tokens:** `motion.ease.out` = `cubic-bezier(0.16, 1, 0.3, 1)`; `motion.ease.inOut` = `cubic-bezier(0.65, 0, 0.35, 1)`; durations `fast` 180 ms, `base` 320 ms, `slow` 640 ms, `slower` 1000 ms, `hero` 1400 ms.
- **What moves:** hero entrance, section reveals (opacity + 24 px rise), image unmasking, card hover (image scale 1.04 + arrow slide), header state change, chip selection, page cross-fade, lightbox.
- **What never moves:** body text after it has appeared, prices, form fields (except error shake: **none**), navigation positions. No parallax on text. No autoplay video. No scroll-jacking beyond Lenis smoothing (native scroll positions preserved).
- **Reduced motion:** Lenis disabled; reveals render in place (opacity only, 1 ms); arch reveal shows the full image; hero static; hover keeps the colour/underline change, drops scale.

## 9. Signature interactions (delight backlog Musts)
1. **Arch Reveal**: as a featured image scrolls into view, a clip-path opens from a narrow arch at the bottom centre to the full rectangle (`slow` → `slower`, ease.out), while the image settles from scale 1.08 to 1. Used on: Home agency teaser, About, markets tiles (once). *Reduced motion:* full image, no clip.
2. **Hero Settle**: on load, the hero photo settles from scale 1.06 to 1 over `hero`; the headline rises line by line through a mask (80 ms stagger); the CTA row fades last. *Reduced motion:* static hero, text visible immediately. Must not delay LCP (image renders at full opacity from the first frame; only transform animates).
3. **Residence Card Hover**: image scale 1.04 (`slow`), a hairline brass underline draws under the name (`base`), and a round "→" button slides in from the right. Touch devices: no hover, the arrow is always visible. Keyboard focus mirrors hover.

Should: smooth scroll (Lenis), header transparent → solid, page cross-fade (View Transitions API with fallback to none). Nice: subtle cursor-following "View" label on gallery images (desktop only).

## 10. How each inspiration appears (traceability preview)
| Inspiration | Adopted as | Where |
|---|---|---|
| #1 navy + white palette | `navy.*`, `porcelain`, `white` tokens; navy bands | Credibility band, footer, CTA band, header on scroll |
| #1 large property cards | `ResidenceCard` (4:5, large, airy, status tag, price, specs) | Featured, Portfolio, "You may also like" |
| #1 clean type, spacious layout | Instrument Sans UI + generous spacing scale, 160 px sections | Everywhere |
| #1 big architectural photography | Full-bleed hero, gallery, CTA band | Home, detail |
| #1 stats band | Credibility band (4 fictional figures) | Home, About |
| #1 detail page sticky price card | Sticky enquiry card / mobile bottom bar | Detail |
| #1 oversized wordmark | **Adapted**: the oversized `ESTORA` wordmark appears once, in the footer, set in the serif with the arch monogram (different typeface, composition and colour logic) | Footer |
| #1 photo CTA band | CTA band with navy scrim | Home, detail bottom |
| #2 smooth scrolling, subtle animation, refined hovers | Lenis, motion tokens, signature interactions 1–3 | Global |
| #3 luxurious, elegant, modern | Serif display + restraint + arch motif | Identity, layout |
| #1 search bar, map, 360° tour | **Parked** (out of scope, marketplace feel) | — |

## 11. Figma handoff notes
- Variables collections: `color` (Light mode only), `space`, `radius`, `type` (string/number variables for sizes), `motion` (number: durations), named exactly as the tokens above (`color/navy/950` ↔ `--color-navy-950` ↔ Tailwind `navy-950`).
- Text styles mirror `type.*`; effect style `shadow/float`.
- Frames: desktop 1440, tablet 834 (key screens only), mobile 390.
