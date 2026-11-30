# Pipeline Status — Estora

Maintained by `project-autopilot`. Resume any time with "resume autopilot".

## Links
- Figma file: https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr (6 captured frames, D-016) · Design board: docs/design/board/index.html
- Repository: https://github.com/badersalis/estora-website (to be created in phase 5, public)
- Live site (GitHub Pages): https://badersalis.github.io/estora-website/ (after phase 8)
- Supabase project: none (D-002)
- Deliverables: docs/deliverables/README.md
- Showcase drafts: docs/content/ (Behance only, local, gitignored)

## GO
- Approved on: 2026-11-30 · Scope: Launch Brief in docs/project-brief.md · Checkpoints: **after design** (D-006)

## Pre-flight
| Date | GitHub | Figma | Supabase | Ollama | Node |
|---|---|---|---|---|---|
| 2026-11-30 | ❌ invalid `GH_TOKEN` (401), no login. Fix: remove the env var, `gh auth login --scopes repo,workflow`. Blocks phases 5 and 8 | ✅ awesome bss | ✅ (not used, D-002) | ❌ not running (not used, D-002) | ✅ v24.11.1 |
| 2026-11-30 (re-run) | ❌ still the same invalid `GH_TOKEN` (401). Same fix. Blocks phases 5 and 8 | ✅ (not re-checked) | n/a (D-002) | ✅ running (not used, D-002) | ✅ v24.11.1, npm 11.6.2 |
| 2026-11-30 (fix) | ✅ `gh` logged in as badersalis (keyring, fine-grained PAT, expires 2026-12-30). Stale `GH_TOKEN` user env var still set: unset it per command until the freelancer removes it | — | — | — | — |

## Phases
| # | Phase | Status | Evidence | Updated |
|---|---|---|---|---|
| 0 | Intake + GO | done | docs/project-brief.md; GO 2026-11-30 (D-008) | 2026-11-30 |
| 1 | Requirements | done | docs/requirements.md (6 epics, stories + AC aligned with Launch Brief AC-1…12); docs/research/competitor-analysis.md (8 brands) | 2026-11-30 |
| 2 | Design direction | done | docs/design/visual-direction.md; inspiration board triaged (§2–5); motion-spec + arch-reveal prototype; 56 photos + asset-register.csv (4 sets upgraded, D-017); logo SVGs in docs/brand/ | 2026-11-30 |
| 3 | UX + Figma (then **CHECKPOINT: design review**) | done; **approved 2026-11-30 (D-018)** | docs/design/figma.md (Figma URL, 6 frames, token map, design QA ✅ incl. axe at 1440/390); board docs/design/board/ (7 pages, desktop + mobile, all states) | 2026-11-30 |
| 4 | Architecture (light: static site) | done | docs/architecture/system-overview.md; docs/security/threat-model.md (T1–T8); D-019 | 2026-11-30 |
| 5 | Repo (no backend, D-002) | blocked: GitHub login (invalid `GH_TOKEN`, 401). Stopped here per Launch Brief §10 | | 2026-11-30 |
| 6 | Build | pending | | |
| 7 | QA + security | pending | | |
| 8 | Deploy | pending | | |
| 9 | Deliverables | pending | | |
| 10 | Showcase (Behance only, D-007) | pending | | |
| 11 | Retrospective | pending | | |

## Blockers & decisions needed
- (resolved: design checkpoint approved, D-018)
- **GitHub login (blocks phase 5 onward):** remove the `GH_TOKEN` user environment variable, restart the terminal, run `gh auth login --scopes repo,workflow`, then say "resume autopilot".
- (resolved: design board, D-012)
