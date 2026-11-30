# Pipeline Status — Estora

Maintained by `project-autopilot`. Resume any time with "resume autopilot".

## Links
- Figma file: https://www.figma.com/design/s6ZgxHv51THpcPhClA8msr (6 captured frames, D-016) · Design board: docs/design/board/index.html
- Repository: https://github.com/badersalis/estora-website (public, created 2026-11-30)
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
| 5 | Repo (no backend, D-002) | done (CI runs blocked by GitHub billing lock, D-021) | repo created + pushed (e165ca5), topics + homepage set, ci.yml + deploy-pages.yml (gated by PAGES_ENABLED), photo pipeline; local lint/typecheck/test/build ✅ | 2026-11-30 |
| 6 | Build | done locally (CI can't run: billing lock, D-021) | feat/site-v1: 14 HTML routes + sitemap/robots/icons/OG images; lint ✅, typecheck ✅, Vitest 18/18 ✅, build ✅; Playwright 80/80 ✅ (desktop + mobile, incl. axe on 6 pages) at `/` and under the Pages base path `/estora-website/`; D-022–D-024 | 2026-11-30 |
| 7 | QA + security | done locally (live Lighthouse in phase 8; AC-12 blocked by D-021) | docs/qa/test-plan.md (AC-1…AC-11 ✅, 6 defects fixed); docs/production-readiness.md; Lighthouse mobile: Perf 89–96, A11y/BP/SEO 100, LCP 1.8–2.4 s, CLS 0; npm audit 0; axe 0 serious/critical | 2026-11-30 |
| 8 | Deploy | **blocked**: GitHub Actions won't start jobs while the account is locked for billing (D-021). Needs: clear the lock, merge PR #1 with green CI, set repo variable `PAGES_ENABLED=true`, enable Pages (source: Actions) | | 2026-11-30 |
| 9 | Deliverables | pending (needs the live URL from phase 8) | | |
| 10 | Showcase (Behance only, D-007) | pending (captures come from the live app) | | |
| 11 | Retrospective | pending | | |

## Blockers & decisions needed
- (resolved: design checkpoint approved, D-018)
- (resolved: GitHub login, keyring as badersalis. Still remove the stale `GH_TOKEN` user env var)
- **GitHub account locked for billing (blocks CI, PR merges and the Pages deploy):** clear it at github.com/settings/billing, then say "resume autopilot" (D-021).
- **`.env.example`**: untracked; review and commit it yourself (D-020).
- (resolved: design board, D-012)
