# Assumptions and Unknowns — Estora

Updated 2026-11-30 (intake).

## Confirmed facts (freelancer, 2026-11-30)
| Item | Evidence |
|---|---|
| Name is Estora; static marketing/brand website for a luxury real estate agency, not a web app | Intake answers A1 |
| Self-initiated showcase, fictional business, public showcase allowed | A2 |
| Audience: English-speaking Europe + US only; English only; not Côte d'Ivoire / francophone | A5 |
| Must-haves: hero homepage, listings gallery, property details, about, contact form | A4 |
| No accounts, no database, no Supabase, no AI | B7, B9, D13 |
| Demo content only; all properties/prices/company info fictional | B8, E15 |
| No brand assets; create identity. Inspiration: HavenHues Behance design; vibe luxurious, elegant, modern; navy + white | C10, C11 |
| Repo `badersalis/estora-website`, public; checkpoint after design; Behance only; no deadline | D12, D14, E16, A6 |
| No luxury real estate agency trading as "Estora" was found in a web search; a Framer template named "Estoraa" exists | Web search 2026-11-30 |

## Assumptions (default applied — change any at GO)
| Item | Default applied | Confidence | Next validation |
|---|---|---|---|
| Site map | Home, Properties, 8 detail pages, About, Contact, Privacy, 404 (D-003) | High | Design checkpoint |
| Contact form | Front-end only: validation + success state, transmits nothing; success message says it's a demo (D-004) | High | Design checkpoint |
| Fictional disclosure | Footer line "Estora is a fictional agency. Portfolio concept designed & built by bader.salis." (D-005) | High | Design checkpoint |
| Property count and markets | 8 properties: 4 EU in EUR (Marbella, Lake Como, Cap-Ferrat, Comporta), 4 US in USD (Malibu, Hamptons, Aspen, Miami Beach) | Medium | Phase 1 |
| Price range | €3.5M–€28M / $4.2M–$32M, plausible for the markets | Medium | Phase 1 |
| Location detail | Neighbourhood level only, no real street addresses | High | Phase 1 |
| Contact details | Reserved/non-routable phone numbers and example-domain emails; fictional offices (e.g. London, New York) | Medium | Design checkpoint |
| Light vs dark | Light site with deep-navy sections (HavenHues pattern), no dark-mode toggle | Medium | Design checkpoint |
| Photography | Free Unsplash Licence images, checked one by one; no identifiable people, house numbers or brand marks | High | Asset sourcing |
| Fonts | Open-licence (OFL), self-hosted | High | Phase 2 |
| Units | m² for EU listings, sq ft for US listings | Medium | Phase 1 |
| Filters | Client-side chips (region + type), no search box (the HavenHues search bar is parked) | Medium | Design checkpoint |
| Figma workspace | *awesome bss's team* (not *e-waz*) | Medium | At GO |
| Analytics | None, so no cookie banner is needed | High | Phase 7 |

## Unknowns
| Item | Impact | Owner | When |
|---|---|---|---|
| Whether "Estora" collides with a registered trademark in EU/US real estate | Low for a disclosed concept; matters if it's ever used commercially | Freelancer | Optional, before any commercial use |
| GitHub login fixed by the time the design is approved | Blocks phase 5/8 | Freelancer | Before "approve design" |

## Hypotheses (design)
- A curated, editorial presentation (few large properties, generous whitespace) reads as more premium than a dense marketplace grid.
- An oversized wordmark and a navy credibility band (from HavenHues) give instant brand presence; adapted, not copied.

## Risks
| Risk | Mitigation |
|---|---|
| Fictional listings/prices mistaken for real offers | Disclosure footer, demo form, reserved contact data, neighbourhood-level locations |
| Design too close to HavenHues or the Framer "Estoraa" template | Principles only; originality check at design QA (board section 2/5) |
| Large photography hurts performance | AVIF/WebP, responsive sizes, priority hero only, lazy loading; Lighthouse gate AC-8 |
| Stock photos of real houses | Licence permits; no identifying details; asset register |
