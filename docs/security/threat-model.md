# Threat Model: Estora (light, proportionate)

Phase 4 · 2026-11-30. Static marketing site, no backend, no personal data stored or sent.

## Scope and authorization
The Estora static site and its build/deploy pipeline (GitHub Actions → Pages). No active security testing of third-party systems. The review is design-level plus automated checks (npm audit, secret scan, headers/CSP review).

## Assets and data classification
| Asset | Class | Note |
|---|---|---|
| Site content and brand | Public | Fictional, disclosed (D-005) |
| Form input typed by visitors | Personal (transient) | Lives only in the browser tab; never sent or stored (D-004) |
| Repo and Actions workflow | Integrity-critical | Whoever can push to `main` controls the site |
| GitHub credentials | Secret | Held by the freelancer; never in the repo |

## Actors and trust boundaries
Visitors (anonymous) · the freelancer (maintainer) · supply chain (npm packages, GitHub Actions) · malicious third parties (phishing look-alikes, framing). Boundary: browser ↔ static files; CI ↔ npm/Actions marketplace.

## Entry points and dependencies
URL query params (`?region`, `?type`, `?property`) · the contact form · npm dependencies · Actions in the workflow.

## Threats and abuse cases
| # | Threat | Likelihood / impact | Mitigation | Verified by |
|---|---|---|---|---|
| T1 | DOM XSS via query params rendered into the page | Low / Medium | Params are only matched against known enums or slugs; unknown values are ignored; React escapes output; no `dangerouslySetInnerHTML` except JSON-LD built from constants | Unit tests on `parseFilters`/`parseProperty`; grep check |
| T2 | Visitors believe listings, prices or offices are real (misleading) | Medium / Medium | Footer disclosure, privacy page, success message says nothing was sent, reserved phone numbers and `example` domains (D-005, D-009) | Content review, e2e asserts the disclosure |
| T3 | Form appears to collect data, or data leaks to a third party | Low / Medium | No `action`, `preventDefault`, no fetch; no third-party scripts | Playwright network assertion on submit (AC-4) |
| T4 | Supply-chain compromise via npm or Actions | Low / High | Lockfile committed, `npm ci`, `npm audit --omit=dev` in CI, Actions pinned to major versions from GitHub/official orgs only, minimal `permissions` in the workflow | CI logs |
| T5 | Secrets committed | Low / High | No secrets needed; `.gitignore` covers `.env*` except `.env.example`; secret scan before first push | Pre-push grep scan |
| T6 | Clickjacking / framing | Low / Low | No state-changing actions exist; `frame-ancestors` can't be set by meta on Pages; accepted residual | — |
| T7 | Content injection through third-party embeds | Low / Low | None used: no maps, analytics, fonts CDN or iframes; CSP meta restricts sources to `'self'` | CSP meta; Lighthouse Best Practices |
| T8 | Photo licence or real-place misrepresentation | Low / Medium | Unsplash License per image in the asset register; no recognisable real villas or hotels presented as listings (D-017) | Asset register review |

## Existing controls
React output escaping; static hosting (no server attack surface); HTTPS by GitHub Pages.

## Mitigations and verification
CSP via `<meta http-equiv>`: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'none'`. `'unsafe-inline'` is needed for Next.js inline bootstrap scripts in static export; nonce/hash isn't practical on Pages. `form-action 'none'` also enforces T3. `referrer` meta `strict-origin-when-cross-origin`.

## Residual risks
- No `frame-ancestors` or HSTS control (Pages limitation): low, accepted (no sensitive actions).
- `'unsafe-inline'` scripts: low, given no user-controlled HTML and no third-party scripts.

## External review required
None. No personal data processing, payments or regulated domain.
