# Motion Spec: Estora

Phase 2–3 · 2026-11-30 · Owner: creative-technologist · Inputs: `visual-direction.md` §8–9, `requirements.md` F3/F4, Launch Brief AC-7/AC-8.
Prototype: `docs/design/prototypes/arch-reveal.html` (throwaway; Hero Settle, Arch Reveal, section reveal, Residence Card Hover).

**Character:** slow in, settle softly, never bounce. Motion confirms and reveals; it never decorates. Nothing loops, nothing moves for more than 5 s (so WCAG 2.2.2 needs no pause control), nothing flashes (WCAG 2.3.1).

**Headline decision:** every Must is built in **CSS**. JS only adds or removes classes: one IntersectionObserver plus a few listeners. **Motion (motion.dev) is not needed for v1.** The Launch Brief allows it, but `motion/react` would add roughly 15–35 KB gzip for effects CSS does natively. Record this in the decision log (proposed D-0xx). Lenis is the only motion dependency.

---

## 1. Tokens

These names match `visual-direction.md` §8. Rows marked *proposed* are additions for the Delivery Lead to approve and add to the Figma `motion` collection.

| Token | CSS variable | Value | Use |
|---|---|---|---|
| `motion.ease.out` | `--motion-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default for every enter, reveal and hover |
| `motion.ease.inOut` | `--motion-ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Header background, lightbox open/close |
| `motion.ease.archGrow` *proposed* | `--motion-ease-arch-grow` | `cubic-bezier(0.33, 0, 0.2, 1)` | First segment of the arch clip only |
| `motion.duration.fast` | `--motion-duration-fast` | 180 ms | Chips, page cross-fade, colour changes |
| `motion.duration.base` | `--motion-duration-base` | 320 ms | Underline draw, arrow slide, header, lightbox |
| `motion.duration.slow` | `--motion-duration-slow` | 640 ms | Section reveal, card image scale, CTA fade |
| `motion.duration.reveal` *proposed* | `--motion-duration-reveal` | 900 ms | Arch clip opening |
| `motion.duration.slower` | `--motion-duration-slower` | 1000 ms | Arch image settle, headline line rise |
| `motion.duration.hero` | `--motion-duration-hero` | 1400 ms | Hero image settle |
| `motion.stagger` *proposed* | `--motion-stagger` | 80 ms | Headline lines, tiles, cards (cap: 4 steps = 240 ms) |
| `motion.distance.rise` *proposed* | `--motion-distance-rise` | 24 px | Section reveal translateY |
| `motion.distance.arrow` *proposed* | `--motion-distance-arrow` | 12 px | Card arrow slide-in |
| `motion.scale.hero` *proposed* | `--motion-scale-hero` | 1.06 | Hero start scale |
| `motion.scale.arch` *proposed* | `--motion-scale-arch` | 1.08 | Arch image start scale |
| `motion.scale.card` *proposed* | `--motion-scale-card` | 1.04 | Card image hover scale |
| `motion.arch.closedWidth` *proposed* | `--arch-closed-w` | 24cqw (≤ 640 px: 36cqw) | Width of the closed arch |
| `motion.arch.closedTop` *proposed* | `--arch-closed-top` | 46% | Top inset of the closed arch |

These all live in `src/styles/motion.css`, which I own. Tailwind can reference the variables (`ease-[var(--motion-ease-out)]`), but components should use the `fx-*` classes rather than hand-typed values.

---

## 2. Feasibility and verdicts

The JS figures below are estimates. I measure the real gzip numbers in phase 7.

| # | Item | Approach | Motion JS (gzip) | Perf risk | Mobile | Reduced motion | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | **Arch Reveal** (Must) | CSS `clip-path: inset(… round …)` keyframes on a wrapper, plus `transform: scale` on the image. Triggered by the shared `reveal.ts` IntersectionObserver adding `.is-revealed` | ~0.6 KB (shared) | **CLS:** none (clip and transform only). **LCP:** none (never on the hero). **Main thread:** Chrome still repaints clip-path during the animation; one image per tile for 900 ms is cheap, but 4 tiles at once while Lenis scrolls is the case to measure | Same effect, wider closed arch (36cqw) so the shape reads at 390 px | Full image, no clip, no scale | **GO** |
| 2 | **Hero Settle** (Must) | Pure CSS `@keyframes` starting at first style. Image: `transform` only, opacity 1 from frame 1. Headline: authored lines, each `overflow: clip` with an inner span rising `translateY(105%) → 0`. No JS SplitText | 0 KB | **LCP:** safe. The image paints at full opacity on the first frame and the transform does not delay the LCP timestamp. **Risk:** if the image arrives late, part of the settle has already played; acceptable. Headline text must never be the LCP element (the full-bleed image is much larger) | Same; 4:5 crop; lines may wrap inside their mask and still rise as a block | Static: no scale, text visible immediately | **GO** |
| 3 | **Residence Card Hover** (Must) | Pure CSS transitions on `:hover` and `:focus-visible` under `(hover: hover) and (pointer: fine)`. Underline is a `::after` with `scaleX` | 0 KB | Composited only (transform/opacity). INP unaffected | `(hover: none)`: arrow always visible, no scale, underline on `:active` | Underline and arrow change instantly (1 ms); no scale, no slide | **GO** |
| 4 | Section reveal (opacity + 24 px rise) | Same observer as #1; CSS keyframes | shared | CLS none (transform). Never applied inside the first viewport, so no LCP candidate is ever hidden | Same | Opacity only, 1 ms, i.e. rendered in place | **GO** |
| 5 | **Smooth scroll, Lenis** (Should) | `lenis` (MIT), loaded with dynamic `import()` after `requestIdleCallback`, desktop pointers only, never under reduced motion | ~4–5 KB (verify at build) | Keeps a rAF loop running while active; small. Risks: anchor links, focus scrolling, `scroll-padding`, the lightbox scroll lock. Native scroll positions are kept; keyboard and touch stay native (`syncTouch: false`) | Off on touch (native momentum is better) | Not loaded; if the setting changes at runtime, `lenis.destroy()` | **GO with conditions** (§4.6) |
| 6 | Header transparent → solid (Should) | IntersectionObserver on a 1 px sentinel at the hero's bottom toggles `data-header="solid"`. The navy fill is a `::before` animating `opacity` (composited); text stays white because the solid header is navy.900. CSS `animation-timeline: scroll()` was rejected because Firefox support isn't reliable enough to be the only path | ~0.3 KB | None | Same | Instant switch (1 ms) | **GO** |
| 7 | Page cross-fade, View Transitions (Should) | Same-document View Transitions around App Router navigation. Preferred: React `<ViewTransition>` / Next `experimental.viewTransition` **if stable in the installed version at build**; otherwise a ~1 KB link wrapper that calls `document.startViewTransition` and resolves after the route renders. Supported in Chrome 111+, Safari 18+, Firefox 144+; elsewhere navigation is instant | ≤ 1 KB | Each navigation briefly freezes interaction to a snapshot (≤ 240 ms). Lenis must be reset to top on route change | Same | `::view-transition-*` animations set to none | **GO** (fallback: none) |
| 8 | Chip selection, lightbox | CSS transitions; lightbox on `<dialog>` with `@starting-style` (Chrome 117+, Safari 17.5+, Firefox 129+) | 0 KB | None | Same | Instant | **GO** |
| 9 | Cursor-following "View" label (Nice) | One fixed element, `pointermove` → rAF → `translate3d`; only `(hover: hover) and (pointer: fine)` | ~0.6 KB | Pointer handler must stay passive and rAF-batched to protect INP | Not rendered | Not rendered; a static "View" chip on focus/hover instead | **Deferred**, build after the Musts if the budget holds |
| 10 | Filter result cross-fade (Nice) | `startViewTransition` around the chip state update, with `view-transition-name` on the 8 cards | ~0.2 KB | Low | Same | Instant | **Optional**, phase 6 if time allows |
| – | Motion (motion.dev) | Not used | saves ~15–35 KB | – | – | – | **Not adopted v1** |

**Budget:** core fx (head script + reveal + header + reduced-motion hook + capture) ≈ 1.5 KB, Lenis ≈ 4–5 KB, view-transition helper ≈ 1 KB, cursor label ≈ 0.6 KB. **Total ≈ 7–8 KB gzip, well under the 15 KB target.** None of it is in the critical path except the ~0.3 KB inline head script.

### Why `inset() round` + `cqw` for the arch
| Option | Verdict |
|---|---|
| **`clip-path: inset(t r b l round R R 0 0)` with `cqw` radii** | **Chosen.** Interpolable in Chrome, Safari and Firefox (same basic-shape function at every keyframe). Responsive with no JS geometry. `cqw` makes the radius exactly half the closed width, so it's a true semicircle at every size and aspect ratio. The image's own box is the `inline-size` container. If anything is unsupported, the declaration is dropped and the full image shows (a safe failure) |
| `inset()` with `%` radii | Rejected: percentages resolve per axis, which gives an elliptical arch that changes with aspect ratio. Their reference box (box or inset rectangle) has also not been consistent across engines |
| `path()` | Rejected: px coordinates only, not responsive without JS rewriting the path on resize |
| `shape()` | Rejected for 2026: not shipped in every target engine, so it can't be the only path |
| SVG `<clipPath>` / mask | Rejected: animating `d` from CSS is Chromium-only; SMIL or JS would be needed; heavier markup per tile |

The keyframes have two segments, tuned in the prototype. With a single ease-out segment, the arch shape was visible for only about 100 ms before the shoulders squared off. Segment 1 grows a semicircular arch (`archGrow` ease); segment 2 squares the shoulders and fills the frame (`ease.out`).

---

## 3. Global rules (apply to every element below)

- **Gating.** An inline `<head>` script (`head-script.ts`, ~0.3 KB, CSP-safe hash) adds `html.fx` before first paint. Closed or hidden start states exist only under `html.fx` and `@media (prefers-reduced-motion: no-preference)` and `:not(.is-revealed)`. Without JS, under reduced motion, or in capture mode, all content is visible. **Failsafe:** if the fx runtime hasn't set `window.__fxReady` within 3 s, the head script removes `html.fx`.
- **Trigger for reveals:** IntersectionObserver `rootMargin: 0px 0px -12% 0px`, `threshold: 0.15`, **once** (unobserve after the first hit). Anything already in the viewport at load reveals immediately. **No reveal inside the first viewport of any page** (it protects LCP and avoids a hidden first screen).
- **Runtime reduced-motion changes:** handled by CSS media queries instantly. `useReducedMotion` listens to `matchMedia(...).change` to destroy or restart Lenis and the cursor label.
- **Only `transform`, `opacity` and `clip-path` animate.** No layout properties, no `filter`, no `background-position` loops.
- **Focus:** a 2 px navy.950 outline with 4 px offset (brass.400 on navy) sits above every effect, and `overflow: clip` never applies to the focusable element itself.
- **Interruptibility:** hovers are CSS transitions, so they reverse from their current value. Once-only reveals (arch, section, hero) are CSS animations that run to the end. Scrolling away does not reverse them.

---

## 4. Element specs

### 4.1 Hero Settle (Must · VD §9.2 · inspiration #2)
| Element | Trigger | From → to | Duration | Delay / stagger | Easing |
|---|---|---|---|---|---|
| Hero image | First style (page load), CSS only | `transform: scale(1.06)` → `none`; **opacity 1 throughout** | `hero` 1400 ms | 0 | `ease.out` |
| Headline line *n* (authored lines, e.g. "Exceptional homes," / "*thoughtfully* placed.") | Page load | inner span `translateY(105%)` → `0` inside an `overflow: clip` line box | `slower` 1000 ms | 200 ms + *n* × 80 ms | `ease.out` |
| Overline | Page load | none (static) | – | – | – |
| CTA row | Page load | `opacity 0 → 1` | `slow` 640 ms | 700 ms | `ease.out` |

- **Interruptible:** no (one-shot, ≤ 1.4 s).
- **Reduced motion:** everything static and visible at first paint.
- **Touch:** identical.
- **Figma:** two variants of a `Hero` component, `Start` (image layer 106% centred inside a clip-content frame; each headline line frame clips its text, offset +100% Y; CTA opacity 0) and `End`. `Start` → **After delay 1 ms** → `End`, **Smart Animate**, custom bezier `0.16, 1, 0.3, 1`, 1400 ms. Figma can't stagger inside one Smart Animate. Either chain `Start → Line1 (After delay 200 ms) → Line2 (After delay 80 ms) → End`, or accept the lines rising together in the prototype and note it.

### 4.2 Arch Reveal (Must · VD §9.1 · inspiration #2)
Used on: Home agency teaser image, About feature image(s), market tiles (Home/About). Never on the hero, gallery or cards.

| Element | Trigger | From → to | Duration | Delay / stagger | Easing |
|---|---|---|---|---|---|
| `.arch__clip` (wrapper) | Enters viewport, once | `inset(46% calc((100% − 24cqw)/2) 0 … round 12cqw 12cqw 0 0)` → at 55%: `inset(8% … round 42cqw 42cqw 0 0)` (84cqw wide) → `inset(0 round 0)` | `reveal` 900 ms | tiles: `--fx-delay` = index × 80 ms (max 240 ms) | seg 1 `archGrow`, seg 2 `ease.out` |
| `.arch__media` (image) | Same | `scale(1.08)` → `none` | `slower` 1000 ms | same as clip | `ease.out` |
| Adjacent copy | Enters viewport | section reveal (4.4) | `slow` | overline 0, title +80, body +160 ms | `ease.out` |

- **Interruptible:** no (runs to the end once started; scrolling away doesn't reverse it).
- **Reduced motion / no JS / capture:** full rectangle image at scale 1, no clip.
- **Touch / mobile:** same; closed width 36cqw at ≤ 640 px.
- **Markup contract:** `.arch` (sets `aspect-ratio`, `container-type: inline-size`, `overflow: hidden`) > `.arch__clip` > `.arch__media` > `<img>` (a `next/image` export with width/height, `loading="lazy"`). The box is sized before the image loads, so CLS is 0.
- **Figma:** component `ArchReveal` with variants `Closed` (clip-content frame 24% of tile width, bottom-centre, top-left/top-right radius = width ÷ 2, image inside scaled 108% and positioned to stay aligned with the tile) → `Grown` (84% width, radius = width ÷ 2, 92% height) → `Open` (full tile, radius 0, image 100%). Interactions: `Closed` → **After delay 1 ms** → `Grown` (Smart Animate, 495 ms, custom bezier `0.33, 0, 0.2, 1`) → **After delay 0 ms** → `Open` (Smart Animate, 405 ms, `0.16, 1, 0.3, 1`). Figma has no scroll-into-view trigger. After delay starts when the frame loads, so in the prototype place one arch instance near the top of a scrolled frame, or present the effect on a dedicated "Motion" page and link to the HTML prototype.

### 4.3 Residence Card Hover (Must · VD §9.3 · inspiration #1 large cards, #2 refined hovers)
| Element | Trigger | From → to | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Card image | `:hover`, `:focus-visible` (pointer: fine) | `scale(1)` → `scale(1.04)` inside the `overflow: hidden` frame | `slow` 640 ms | 0 | `ease.out` |
| Name underline (`::after`, 1 px, brass.600 on light, brass.400 on navy) | same | `scaleX(0)` → `scaleX(1)`, origin left | `base` 320 ms | 0 | `ease.out` |
| Round "→" button (48 px) | same | `translateX(12px)`, opacity 0 → `none`, opacity 1 | `base` 320 ms | 60 ms | `ease.out` |

- **Interruptible:** yes. Transitions reverse from their current value on leave or blur.
- **Reduced motion:** underline and arrow appear instantly (1 ms); no scale, no slide.
- **Touch (`hover: none`):** arrow always visible at rest; no scale; underline shows on `:active`. The whole card is one link (`<a>` wraps the card; the arrow is `aria-hidden`).
- **Keyboard:** `:focus-visible` mirrors hover exactly, plus the focus outline (offset 6 px, outside the image).
- **Figma:** `ResidenceCard` variants `Default` / `Hover`. **While hovering** → `Hover`, **Smart Animate**, 320 ms, custom bezier `0.16, 1, 0.3, 1`. In `Hover`: image layer 104% (centred), underline line width 0 → name width, arrow x −12 and opacity 0 → 100%. (Figma uses one duration per transition; 320 ms is a fair stand-in for the 640 ms image scale.) Add a `Focus` variant that is identical plus the focus ring, for the states board.

### 4.4 Section reveal (VD §8 · F3)
| Trigger | From → to | Duration | Stagger | Easing |
|---|---|---|---|---|
| Enters viewport, once | `opacity 0, translateY(24px)` → `1, none` | `slow` 640 ms (F3: 500–700 ms ✔) | siblings 80 ms, max 4 steps; card grids reveal per row, not per card | `ease.out` |

- Applies to section overlines, titles, intro paragraphs, card rows, credibility figures (the figure appears whole; no count-up, because prices and numbers never move).
- **Reduced motion:** opacity only, 1 ms (in place).
- **Figma:** **After delay** + **Dissolve/Smart Animate** 640 ms on a `Revealed` variant, or omit in the prototype (static frames are acceptable).

### 4.5 Header transparent → solid (Should)
| Trigger | From → to | Duration | Easing |
|---|---|---|---|
| Hero-bottom sentinel leaves the viewport (Home and detail pages with a photo hero) | `::before` navy.900 fill opacity 0 → 1; bottom hairline opacity 0 → 1 | `base` 320 ms | `ease.inOut` |

- Pages without a dark photo hero (Properties, About intro, Contact, Privacy, 404) start solid. Header position never moves (VD: navigation positions never move).
- **Reduced motion:** 1 ms. **Touch:** same.
- **Figma:** `Header` variants `Transparent` / `Solid`; on Home set the header to **Fix position when scrolling**. There's no scroll trigger, so show `Solid` on inner frames, and on Home wire an **On click** of a "scroll" hotspot if a demo is wanted.

### 4.6 Smooth scroll, Lenis (Should)
- **Settings:** `lerp: 0.1`, `wheelMultiplier: 1`, `syncTouch: false`, `anchors: true` (offset = header height), `autoRaf: true`, `prevent` for `[data-lenis-prevent]` (lightbox, mobile menu).
- **Load:** dynamic `import('lenis')` after `requestIdleCallback` (2 s timeout fallback), only if `(pointer: fine)` and not reduced motion and not `?capture`.
- **Conditions:** `lenis.stop()` while the lightbox or menu is open. Reset to top with `immediate: true` on route change. `scroll-padding-top` = header height for focus and anchors. Keyboard, find-in-page and focus scrolling must still work (QA check). Include the `html.lenis` CSS rules.
- **Reduced motion:** never loaded; destroyed if the setting turns on at runtime. **Touch:** native.
- **Figma:** not representable. Note "smooth scroll (code only)" on the Motion page.

### 4.7 Page cross-fade, View Transitions (Should)
| Trigger | From → to | Duration | Easing |
|---|---|---|---|
| Internal navigation | `::view-transition-old(root)` opacity 1 → 0; `::view-transition-new(root)` opacity 0 → 1 | old `fast` 180 ms; new `fast` 180 ms after a 60 ms delay (total 240 ms, F3 ≤ 300 ms ✔) | `ease.out` |

- **Unsupported browsers:** instant navigation. **Reduced motion:** `animation: none` on all `::view-transition-*`. The header gets `view-transition-name: site-header` so it doesn't cross-fade.
- **Figma:** **Navigate to**, **Dissolve**, 240 ms, `ease.out` (custom bezier) on every nav link and CTA in the Home → Properties → Detail → Contact flow.

### 4.8 Chips, lightbox, buttons
- **Filter chip:** background and text colour `fast` 180 ms; active brass dot `scale(0) → 1`, `base`. Figma: chip variants, **On click** → Smart Animate 180 ms.
- **Buttons:** background colour `fast`; press `scale(0.98)` `fast`. No motion on prices, specs or form fields; no error shake.
- **Lightbox (`<dialog>`):** open `opacity 0 → 1` + image `scale(0.98) → 1`, `base`, `ease.inOut`, via `@starting-style`; close reverses. Slide change cross-fades `fast`. Reduced motion: instant. Figma: **Open overlay**, Dissolve 320 ms.

### 4.9 Cursor "View" label (Nice, deferred)
Desktop fine pointers only. A 64 px porcelain disc with "View" follows the pointer over gallery images (`translate3d`, eased with a lerp factor of 0.2 per frame; rAF stops when idle). It scales in (`base`) on enter and out on leave. Decorative (`aria-hidden`). The gallery button keeps its accessible name, and focus shows a static "View" chip. Not rendered on touch, under reduced motion, or in capture mode. Figma: **Mouse enter** → variant with the label (Smart Animate 320 ms).

---

## 5. Performance budget

| Metric | Budget | How it's measured (phase 7) |
|---|---|---|
| Motion JS beyond React | ≤ 15 KB gzip total (expected ≈ 7–8 KB); each piece in its own lazy chunk; 0 KB of motion JS in first-load except the ≤ 0.5 KB inline head script | `next build` output + `gzip -c chunk.js \| wc -c` per fx chunk; list in the QA report |
| `motion.css` | ≤ 3 KB gzip | build CSS size |
| LCP (mobile, live) | < 2.5 s; **LCP element = hero `<img>`**; render delay not increased by the settle | Lighthouse mobile ×3 (median) + Performance panel "LCP by phase"; assert in Playwright that the hero image has `opacity: 1` at first paint |
| CLS | < 0.1 (target 0.00 from motion) | Lighthouse + `PerformanceObserver('layout-shift')` during a scripted scroll through the Home page |
| INP | < 200 ms on card hover/tap, chip click, nav click | Lighthouse timespan / Web Vitals in a Playwright run on 4× CPU throttle |
| Frame rate | ≥ 55 fps average, no sustained run below 45 fps, during an arch reveal of 4 tiles while scrolling (Lenis on), and during hero settle | rAF frame-interval sampler (as in the prototype) under 4× CPU throttle at 390 and 1440 px, **headed** Chromium (headless is not vsync-locked, see §8), plus one real mid-range Android if available; report average, p95 frame time, worst frame |
| Long tasks from fx | 0 tasks > 50 ms attributable to fx code | Performance trace |
| Reduced motion | `document.getAnimations().length === 0` after load and after a full scroll; Lenis absent (`!document.documentElement.classList.contains('lenis')`) | Playwright `emulateMedia({ reducedMotion: 'reduce' })` (AC-7) |
| No-JS | all images and text visible | Playwright with `javaScriptEnabled: false`, screenshots |

---

## 6. Acceptance checks for QA

1. **Hero:** at first paint, hero `<img>` computed `opacity` is `1` and it is the LCP element (Lighthouse "Largest Contentful Paint element").
2. **Arch:** before scrolling, a below-fold `.arch__clip` computes a `clip-path` starting `inset(`; after scrolling into view and 1.2 s, it computes `inset(0px round 0px)` or equivalent, and it doesn't re-close when scrolled out and back.
3. **Reduced motion (AC-7):** with `reducedMotion: 'reduce'`, every `.arch__clip` computes `clip-path: none`, there are no running animations, Lenis is not loaded, and View Transition pseudo-elements have `animation: none`. Toggling the emulation at runtime takes effect without a reload.
4. **Card:** hovering and Tab focus both produce underline `scaleX(1)` and arrow opacity 1; on a touch profile (`hasTouch`, `hover: none`) the arrow is visible at rest.
5. **No-JS:** every image and heading is visible; no element is stuck at opacity 0 or clipped.
6. **Failsafe:** blocking the fx chunk (route abort) leaves no hidden content after 3 s.
7. **Capture:** `?capture=1` shows the final state with zero running animations (`getAnimations().every(a => a.playState === 'finished')`), and Lenis is not loaded.
8. **Budgets in §5** are reported with real numbers. If something couldn't be measured, the report says so.

---

## 7. `?capture=1` deterministic mode (Phase 10 contract)

Read once by the inline head script; no randomness exists in the motion system (no seeds needed: every value is a token).

| Query | Behaviour |
|---|---|
| `?capture=1` | `html.fx-capture`: every CSS animation and transition gets duration and delay 0 with fill `both`, so it **jumps to its end state**. All `.arch` and `.reveal` elements get `.is-revealed` immediately. Lenis, the cursor label and View Transitions are disabled. The header follows the real scroll position (sentinel), so captures can show either state |
| `?capture=1&hover=<n>` | Also forces Residence Card *n* (1-based, DOM order) into its hover state (`.force-hover`) for stills |
| `?capture=1&header=solid` | Forces the solid header |
| `?capture=timeline` | `html.fx-timeline`: everything is triggered, then **paused at t = 0**. `window.__fx.seek(ms)` sets `currentTime` on every `document.getAnimations()` entry. Frame-by-frame rendering: for frame *k* at 60 fps, call `__fx.seek(k * 1000 / 60)`, wait 2 rAFs, screenshot |
| `window.__fx.revealAll()` | Triggers every reveal (useful before scrolling captures) |

The capture tools (`product-demo-capture`, `motion-content-design`) render frame by frame. **Any video made this way is a deterministic re-render, not a real-time recording, and the showcase copy must say so** if it's presented as live behaviour. Hero loop for Behance: `?capture=timeline` on Home, seek 0 → 1400 ms (hero) and 0 → 1000 ms per arch tile after scrolling. Prototype frames are labelled "prototype" and never presented as the shipped site.

---

## 8. Prototype evidence (phase 2)

- File: `docs/design/prototypes/arch-reveal.html`. Self-contained (no network), with a reduced-motion simulation toggle plus instructions for real OS/DevTools emulation, an indicative rAF fps counter, and `?capture=1`, `&hover=n` and `?capture=timeline` + `__fx.seek()`.
- Checked in headless Chromium 159 (Playwright build) through a dependency-free CDP script:
  - The closed state computes `inset(46% calc(50% - 34.8px) 0px round 34.8px 34.8px 0px 0px)` on a 290 px tile, so the radius equals half the closed width (a true semicircle).
  - The hero image has opacity `1` at load.
  - Under emulated reduced motion, `clip-path` is `none` and `getAnimations().length` is `0`.
  - Seeked frames confirmed the two-segment arch tuning.
- The fps sampler under 4× CPU throttle reported 130–135 rAF/s average in two runs. Worst frame was 9 / 31 ms in run 1 and 49 / 63 ms in run 2 (1440 / 390), so the worst frame is noisy. **This is not a valid fps result:** headless Chromium is not vsync-locked, and the prototype uses gradients, not decoded photos. The real frame-rate measurement is a phase 7 task (headed browser, real images, ideally a real phone).
- Not yet verified: Safari and Firefox (the clip-path interpolation is spec-standard and supported, but untested here), and a real device.

---

## 9. Implementation map (phase 6, branch `feat/fx-motion-system`)

Files I own:

| File | Contents |
|---|---|
| `src/styles/motion.css` | Tokens (§1), `fx-*` keyframes, gating selectors, reduced-motion rules, capture rules, View Transition pseudo-element rules, `html.lenis` rules, card/arch/reveal/hero classes |
| `src/lib/fx/head-script.ts` | Exports the inline script string (adds `fx`, `fx-capture`, `fx-timeline`; 3 s failsafe) and its CSP hash; rendered by the root layout |
| `src/lib/fx/reveal.ts` | Single shared IntersectionObserver, `observeReveal(el)`, once-only; `revealAll()` |
| `src/lib/fx/capture.ts` | Parses `?capture`, `hover`, `header`; exposes `window.__fx` (`seek`, `revealAll`); sets `__fxReady` |
| `src/lib/fx/useReducedMotion.ts` | `matchMedia` hook with a `change` listener (SSR-safe, defaults to reduced on the server) |
| `src/lib/fx/tokens.ts` | Typed mirror of the motion tokens for the few JS consumers (Lenis offset, View Transition durations) |
| `src/components/fx/FxRuntime.tsx` | `'use client'`; mounted once in the root layout; boots reveal and capture, lazy-loads `SmoothScroll` |
| `src/components/fx/SmoothScroll.tsx` | `'use client'`, loaded via `next/dynamic({ ssr: false })` after idle; Lenis lifecycle, route-change reset, stop/start API (`useLenis()`) |
| `src/components/fx/ArchReveal.tsx` | `<ArchReveal ratio="4/5" delayIndex={0}>{children /* next/image */}</ArchReveal>`; server-renderable markup with a client ref for `observeReveal` |
| `src/components/fx/Reveal.tsx` | `<Reveal as="div" delayIndex={n}>`: wrapper for section reveals |
| `src/components/fx/HeroSettle.tsx` | `<HeroSettle image={<Image priority …/>} lines={["Exceptional homes,", <><em>thoughtfully</em> placed.</>]} cta={…} />`; pure CSS, server component |
| `src/components/fx/HeaderStateSentinel.tsx` | `'use client'`; 1 px sentinel that toggles `data-header` on `<html>`; the header (full-stack-engineer) styles itself from that attribute |
| `src/components/fx/ViewTransitions.tsx` | View Transition provider/link helper (React `<ViewTransition>` if stable, else `startViewTransition` wrapper) |
| `src/components/fx/CursorLabel.tsx` | (Nice, deferred) |

Mount points for the full-stack-engineer, who owns the layouts and `ResidenceCard`:
- Root layout: render `<script dangerouslySetInnerHTML={{ __html: fxHeadScript }} />` in `<head>`, `<FxRuntime />` at the end of `<body>`, and import `motion.css`.
- `ResidenceCard`: add the classes `fx-card`, `fx-card__img`, `fx-card__name`, `fx-card__go` to the existing markup. The hover lives entirely in `motion.css`, so no fx component is needed.
- Header: read `html[data-header="solid"]`; add `view-transition-name: site-header` via the `fx-header` class.
- Lightbox and mobile menu: add `data-lenis-prevent` and call `useLenis().stop()` / `.start()`.

Dependency to add in phase 6: `lenis` (MIT). Check the licence and version on npm and GitHub at build time, and record both in the decision log. Nothing paid.
