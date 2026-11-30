# Figma & Design Board: Estora

Status: **ready for the design checkpoint** (2026-11-30). Path: free HTML design board, imported into Figma (D-011, D-012).

## Links
| What | Where |
|---|---|
| Figma file | https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr |
| Design board (source of truth for review) | `docs/design/board/index.html`. Serve the repo root with `python -m http.server 4400 --bind 127.0.0.1` from `D:\estora-website`, then open http://127.0.0.1:4400/docs/design/board/ |
| Motion spec + prototype | `docs/design/motion-spec.md`, `docs/design/prototypes/arch-reveal.html` |
| Tokens and rationale | `docs/design/visual-direction.md` (tokens implemented in `docs/design/board/styles.css` `:root`) |
| Brand files | `docs/brand/*.svg` (wordmark, monogram, lockup, app icon: navy and white) |

## Frames imported into Figma (generate_figma_design, 2026-11-30)
Captured from the board at `?capture=1` (deterministic: reveals finished, no motion). Raw layers, not components or variables (Starter limits, D-011).

| Screen | Viewport | Node |
|---|---|---|
| Home | 1440 | [3-2](https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr?node-id=3-2) |
| Property detail (Villa Serena) | 1440 | [4-2](https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr?node-id=4-2) |
| Properties | 1440 | [5-2](https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr?node-id=5-2) |
| Contact (pre-filled from Villa Serena) | 1440 | [6-2](https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr?node-id=6-2) |
| About | 1440 | [7-2](https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr?node-id=7-2) |
| Home | 390 | [8-2](https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr?node-id=8-2) |

Not imported. Remaining states (errors, success, empty, lightbox, 404, privacy, other mobile screens) live on the board. Reason: the MCP read/write allowance is spent, so the file can't be inspected or organised. More captures can be added with the Figma capture toolbar on any board page (the capture script is board-only and is never shipped). The frames were captured before the design-QA fixes below (header scrim, brass-600, semantics), so they show the old brass and no header gradient. They're layout references; the board is current.

Known limitation: the file can't be read back over MCP (tool-call limit). Page structure and frame names are unverified, and an earlier failed call may have renamed "Page 1" to "00 Cover".

## Token map: design → code
Names match between Figma (documented, D-012), board CSS and the future Tailwind theme.

| Token | Value | CSS variable (board) | Tailwind (phase 6) |
|---|---|---|---|
| navy-950 / 900 / 800 / 600 / 300 | #0A1424 / #0F1D33 / #1A2B47 / #3A4D6E / #A9B4C7 | `--palette-navy-*` | `colors.navy.*` |
| porcelain · white | #F5F3EE · #FFFFFF | `--palette-porcelain`, `--color-bg-page` | `colors.porcelain`, `white` |
| stone-200 / 500 | #E4DFD5 / #6E685D | `--palette-stone-*`, `--color-border-default` | `colors.stone.*` |
| brass-400 (accent on navy) | #C2A878 | `--color-text-accent-inverse` | `colors.brass.400` |
| brass-600 (accent text on light) | **#7A5F30** (was #8A6F3E, D-015) | `--color-text-accent` | `colors.brass.600` |
| error · success | #B3261E · #2E6B4F | `--palette-red-700`, `--palette-green-700` | `colors.error`, `colors.success` |
| Display / UI type | Instrument Serif / Instrument Sans | `--font-display`, `--font-sans` | `fontFamily.display/sans` |
| Type scale | display-xl 120 · display-l 80 · h1 56 · h2 40 · h3 28 · h4 20 · body-l 18 · body 16 · small 14 · overline 12 | `.display-xl` … `.overline` | `fontSize.*` (clamp) |
| Easing / durations | cubic-bezier(.16,1,.3,1) · 180/320/640/1000/1400 ms | `--ease-out`, `--motion-*` | `transitionTimingFunction`, `transitionDuration` |
| Radii | 0 for cards and buttons; arch 999px 999px 0 0 | `.arch` | `borderRadius.arch` |

## Screen and state coverage (board)
| Flow (requirements epic) | Desktop | Mobile | States |
|---|---|---|---|
| A Home | ✅ | ✅ | header transparent → solid, reveals |
| B Properties | ✅ | ✅ | filters (URL-synced, aria-pressed, live count), empty (stale link) |
| C Detail ×8 | ✅ | ✅ (bottom price bar) | price on request, lightbox, related homes |
| D About | ✅ | ✅ | FAQ disclosure |
| E Contact | ✅ | ✅ | default, pre-filled from a property, inline errors + summary, pending, success (states "nothing was sent") |
| F Global | ✅ | ✅ | 404, privacy, mobile menu (focus trap), skip link, footer disclosure |

## Design QA (2026-11-30)
| Check | Result | Evidence |
|---|---|---|
| axe-core 4 (WCAG 2.2 A/AA + best practice), 10 page-states × 1440 & 390 | ✅ after fixes. One intermittent `target-size` hit on random pages (nav links, mid-reveal snapshot), not reproducible on rerun; re-check on the real build in phase 7 | scratchpad axe run |
| Brass text contrast | ❌ → ✅ #8A6F3E was 4.28:1 on porcelain, now #7A5F30 at 5.4:1 (D-015) | contrast calc |
| White nav over hero photo | ✅ navy gradient scrim behind the transparent header (axe can't measure text over images; checked visually) | screenshot |
| Heading order | ✅ fixed: hidden h2 on Properties list, footer h3 → h2 | axe rerun |
| Spec list semantics | ✅ fixed: nested `<dl>` inside `<dl>` → outer `<div>` | axe rerun |
| Mobile price bar landmark | ✅ `<aside aria-label="Price and enquiry">` | axe rerun |
| Page errors (console) | ✅ none on any board page | screenshot runs |
| Horizontal overflow at 1440 / 390 | ✅ none | scrollWidth check |
| Reduced motion | ✅ `prefers-reduced-motion` block disables reveals, arch, settle, smooth scroll | styles.css, motion-spec |
| Fictional content | ✅ disclosure in footer, reserved phone numbers (555-01xx, 7946 0xxx), `estora.example`, monogram advisors (D-009) | board |
| Photos | ✅ 56 Unsplash images registered (`asset-register.csv`); Villa Lucerna, Les Pins Blancs, Casa Duna, Red Mountain re-sourced (D-017). ⚠️ Dune Road Estate cover still the weakest | asset register |
| Figma match | ⚠️ 6 frames imported; no native components/variables (Starter limits) | table above |
