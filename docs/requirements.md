# Requirements — Estora (v1)

Phase 1 · 2026-11-30 · Source of scope: Launch Brief (`docs/project-brief.md`, GO D-008). Reference patterns: `docs/research/competitor-analysis.md` (folded in 2026-11-30: labelled specs, local units, sparing tags, optional pre-filled message, privacy line, advisor per property, gallery counter).

## 1. Problem, users, goals
- **Problem:** a (fictional) boutique luxury agency needs a website that makes exceptional homes desirable at first glance, earns trust quickly, and turns interest into a private conversation.
- **Goal (product):** visitors browse the curated portfolio, open a property, and send an enquiry with no friction.
- **Goal (freelancer):** a portfolio piece showing brand identity, UI/UX and front-end engineering of a high standard. Success = AC-1…AC-12 met and a Behance draft package.
- **Non-goals:** marketplace, search engine, accounts, CMS, maps, tours, AI, real lead delivery, localisation (see Launch Brief §3).
- **Constraints:** static export on GitHub Pages; English only; EU + US audience; all content fictional and disclosed; free-licence assets only.

## 2. Personas (light, **hypothetical**: no user research; labelled assumptions)
| Persona | Context (hypothetical) | Job to be done | Pains / objections | What wins them |
|---|---|---|---|---|
| **P1 The second-home buyer**, 45–65, based in London, Munich or New York | Looking for a seasonal home on the Riviera, the Lakes or the coast; browses on a phone in the evening, enquires on a laptop | "Help me picture my life there and talk to someone discreet who knows the area." | Generic portals, pushy agents, missing information (size, outdoor space), unclear price | Large, honest photography; lifestyle and location context; price or "on request" shown clearly; one easy enquiry |
| **P2 The investor / family office**, compares assets | Screens several properties quickly, cares about specs and location fundamentals | "Let me compare the essentials fast, then request details." | Slow pages, having to dig for specs, no sense of the agency's track record | Scannable specs on cards; consistent units; credibility band (fictional figures, markets); a fast site |
| **P3 The aspirational browser** (future lead) | Arrives from social media, browses for inspiration | "Show me beautiful homes." | Clutter, pop-ups, forced sign-ups | Editorial design, no gating, a delightful but calm experience |

To validate later (if ever real): 5 interviews with P1 buyers about which information decides an enquiry.

## 3. Information architecture
```
/                 Home
/properties       Portfolio (filter chips)
/properties/[slug] ×8  Property detail
/about            The agency
/contact          Enquiry + offices   (?property=<slug> pre-selects)
/privacy          Privacy note
/404              Not found
```
Global: header (wordmark, Properties, About, Contact, CTA "Enquire"), mobile menu, footer (navigation, offices, fictional disclosure, © line).

## 4. User stories and acceptance criteria
Priority: **M** = must (v1), **S** = should (v1 if cheap), **L** = later (out of scope).

### Epic A: Home
| ID | Story | Pri | Acceptance criteria |
|---|---|---|---|
| A1 | As a visitor I immediately understand Estora sells exceptional homes in Europe and the US, so I want to keep browsing | M | Hero shows the brand, a headline, a supporting line and two CTAs ("View the portfolio" → /properties, "Speak with an advisor" → /contact); hero image is the LCP element, loaded with priority; the text meets AA contrast over the image (scrim) |
| A2 | As a visitor I see a curated selection of properties | M | "Featured residences" shows 3–4 property cards linking to detail pages, plus a "View all properties" link |
| A3 | As a visitor I learn what makes the agency credible | M | Agency teaser (short story + link to About) and a credibility band with 4 fictional figures (e.g. years, homes sold, markets, total value), labelled as part of the fictional brand via the footer disclosure |
| A4 | As a visitor I can browse by market | S | "Our markets" strip: Europe and United States destinations (image tiles) that link to /properties with the matching filter applied (`?region=europe` / `?region=us`) |
| A5 | As a visitor I'm invited to talk to someone | M | Closing CTA band with a photo background, linking to /contact |

### Epic B: Portfolio (/properties)
| ID | Story | Pri | Acceptance criteria |
|---|---|---|---|
| B1 | As a visitor I browse all properties in large, elegant cards | M | 8 cards; each shows image, status tag (if any), name, location (city, country), price in its currency, beds · baths · area in local units; whole card is one link with an accessible name; hover: image scale ≤ 1.04 + reveal of an arrow, ≤ 400 ms |
| B2 | As a visitor I filter by region and type | M | Chips: All, Europe, United States, Villa, Estate, Penthouse, Townhouse (only the types present). Region and type are single-select within their group and combine (AND). Chips are buttons with `aria-pressed`; the result count is announced (`aria-live="polite"`); filter state is reflected in the URL query (shareable, works after reload) |
| B3 | As a visitor with no results I can recover | M | Empty state: message + "Clear filters" button resetting to All |
| B4 | As a visitor I can sort | L | Out of scope |

### Epic C: Property detail
| ID | Story | Pri | Acceptance criteria |
|---|---|---|---|
| C1 | As a buyer I see the home in large images | M | Gallery with a photo counter ("1 / 6"): 1 large + 4 thumbnails grid on desktop, swipeable/scrollable on mobile; "View all photos" opens an accessible lightbox (focus trap, Esc to close, arrow keys, captions as alt text) with 6–8 images per property |
| C2 | As a buyer I see the key facts at once | M | Name, location, price (or "Price on request" if set), status, beds, baths, interior area, plot/terrace area, year built or renovated, property type; **every spec labelled** ("Bedrooms 6", never bare numbers); local units only (m² EU, sq ft US); icons from one family with text labels |
| C3 | As a buyer I read the story of the home | M | 2–4 paragraph description, a features/amenities list (8–12 items), location summary (neighbourhood, distances such as "12 min to Marbella old town"); **no live map** |
| C4 | As a buyer I can enquire about this property | M | Sticky enquiry card on desktop (price, named advisor shown with a monogram (D-009), office, "Enquire about this residence" → `/contact?property=<slug>`); on mobile a sticky bottom bar with price + Enquire; does not cover content or focus |
| C5 | As a buyer I see similar homes | S | "You may also like": 3 other properties (same region first) |
| C6 | Unknown slug | M | Static export generates only the 8 slugs; any other path → 404 page |

### Epic D: About
| ID | Story | Pri | Acceptance criteria |
|---|---|---|---|
| D1 | As a visitor I understand who Estora is | M | Intro (founding story, philosophy), values (3), approach/services (buying, selling, investment advisory, relocation: described, not functional) |
| D2 | As a visitor I see the people and places | M | Team: 4 fictional advisors (name, role, office) shown as **monogram/portrait-free cards or licensed non-identifiable imagery** (no real people's faces presented as staff, see D-009); offices: London, New York, Marbella (fictional addresses at district level) |
| D3 | As a visitor I get answers to common questions | S | FAQ accordion (5 Qs) using an accessible disclosure pattern |

### Epic E: Contact
| ID | Story | Pri | Acceptance criteria |
|---|---|---|---|
| E1 | As a visitor I send an enquiry easily | M | Fields: full name*, email*, phone (optional, `type=tel`), interest* (select: Buying · Selling · Investment advice · Other), property (select, optional; pre-filled from `?property=`), message (optional; pre-filled "I'd like to know more about {property}." when a property is selected). A one-line privacy note next to submit replaces a consent checkbox (nothing is sent; no newsletter opt-ins, per the competitor scan). Labels always visible; autocomplete attributes set |
| E2 | Validation | M | Validate on blur and on submit; inline error text linked via `aria-describedby`; focus moves to the first invalid field; error summary announced; email checked against a basic pattern |
| E3 | Success | M | On a valid submit: button shows a 600–900 ms pending state, then the form is replaced by a success panel ("Thank you, {first name}. …") that includes: *"This is a portfolio demo, so no message was sent."*; "Send another" resets it. **No network request is made** (AC-4) |
| E4 | Direct contact | M | Offices with fictional phone (reserved ranges: US +1 212 555 01xx; UK +44 20 7946 0xxx (Ofcom drama range); ES fictional) and emails on a non-routable example domain |

### Epic F: Global, quality and SEO
| ID | Story | Pri | Acceptance criteria |
|---|---|---|---|
| F1 | Navigation | M | Sticky header: transparent over the home hero, solid on scroll (and on inner pages); mobile full-screen menu with focus trap, Esc closes; skip-to-content link; current page indicated (`aria-current`) |
| F2 | Footer | M | Navigation, offices, legal (Privacy), disclosure line, © 2026 Estora (fictional) |
| F3 | Motion | M | Smooth scroll (Lenis) + scroll reveals (fade/translate ≤ 24 px, 500–700 ms, ease-out) + refined hovers + page transition (cross-fade ≤ 300 ms). All turned off or reduced under `prefers-reduced-motion`. No layout shift from reveals |
| F4 | Performance | M | AC-8 budget; images in AVIF/WebP with responsive `srcset`; only the hero image eager; fonts self-hosted, subset, `font-display: swap`, ≤ 2 families; JS for motion lazy-loaded |
| F5 | SEO | M | AC-9 (titles, descriptions, OG, sitemap, robots, canonical, JSON-LD `RealEstateAgent` + `Residence`/`Offer`). Because the brand is fictional, `robots.txt` allows crawling but JSON-LD is kept honest: no fake reviews or ratings |
| F6 | Accessibility | M | AC-6; text resizes to 200% without loss; target size ≥ 24 px; images have meaningful alt text; decorative images `alt=""` |
| F7 | 404 | M | Branded 404 with links to Home and Properties |
| F8 | Privacy note | M | Plain-language page: no cookies, no analytics, the contact form sends nothing; fictional brand statement |

## 5. Content model (`src/content/properties.ts`)
```ts
type Region = "europe" | "us";
type PropertyType = "villa" | "estate" | "penthouse" | "townhouse";
interface Property {
  slug: string; name: string;                // "Villa Serena"
  region: Region; city: string; area: string; country: string; // "Marbella", "Golden Mile", "Spain"
  type: PropertyType; status?: "New" | "Exclusive" | "Under offer";
  price: number | null; currency: "EUR" | "USD"; // null → "Price on request"
  beds: number; baths: number;
  interior: number; plot?: number; unit: "m2" | "sqft";
  yearBuilt?: number; renovated?: number;
  summary: string; description: string[]; features: string[];
  location: { summary: string; distances: { label: string; value: string }[] };
  images: { src: string; alt: string; credit: AssetRef }[];   // first = cover
  advisorId: string; featured: boolean;
}
```
Formatting: `Intl.NumberFormat("en-GB", {style:"currency", currency:"EUR", maximumFractionDigits:0})` → "€12,500,000"; `"en-US"` for USD → "$18,750,000". Area: "640 m²" / "7,200 sq ft". Unit-tested.

## 6. The 8 properties (fictional, draft for design)
| # | Name | Location | Type | Price | Beds/Baths | Interior | Status | Featured |
|---|---|---|---|---|---|---|---|---|
| 1 | Villa Serena | Golden Mile, Marbella, Spain | Villa | €12,500,000 | 6 / 7 | 820 m² | Exclusive | ✔ |
| 2 | Villa Lucerna | Tremezzo, Lake Como, Italy | Estate | €18,900,000 | 7 / 8 | 1,150 m² | — | ✔ |
| 3 | Les Pins Blancs | Saint-Jean-Cap-Ferrat, France | Villa | Price on request | 8 / 9 | 1,040 m² | — | |
| 4 | Casa Duna | Comporta, Portugal | Villa | €4,850,000 | 5 / 5 | 460 m² | New | |
| 5 | The Point House | Point Dume, Malibu, CA | Villa | $24,500,000 | 5 / 7 | 7,900 sq ft | — | ✔ |
| 6 | Dune Road Estate | Southampton, The Hamptons, NY | Estate | $31,750,000 | 8 / 10 | 12,400 sq ft | — | |
| 7 | Red Mountain Lodge | Red Mountain, Aspen, CO | Estate | $28,000,000 | 6 / 8 | 9,600 sq ft | Under offer | |
| 8 | Bal Harbour Beach House | Bal Harbour, Miami Beach, FL | Villa | $14,200,000 | 4 / 5 | 5,850 sq ft | New | ✔ |
Status tags on 4 of 8 cards, one each (competitor scan: tags on every card mean nothing). Type chips show only types present (Villa, Estate) after photo-driven changes on 2026-11-30 (D-014). Prices are plausible-looking but invented, consistent with D-005.

## 7. States
| Surface | Loading | Empty | Error | Success |
|---|---|---|---|---|
| Images | Navy-tinted low-res placeholder (blur data URL), no layout shift | n/a | Alt text + neutral placeholder tile | n/a |
| Portfolio filter | n/a (instant) | B3 empty state | n/a | Result count |
| Contact form | Pending button | n/a | Inline errors + summary | Success panel E3 |
| Unknown route | n/a | n/a | 404 (F7) | n/a |

## 8. Roles, data, privacy, analytics
- Single role: anonymous visitor. No data stored or sent; form values live only in component state.
- No cookies, no local storage needed (filter state lives in the URL).
- Analytics: none (D-002 / brief §3).

## 9. Release boundary
v1 = Epics A–F (M + S items). Later (change request): sort, maps, tours, CMS, real form delivery, i18n, currency switch, saved homes.

## 10. Dependencies, risks, open decisions
- Photography availability that fits each property consistently (6–8 images per home that plausibly belong to one house) → **risk**. Mitigation: pick photo sets from the same photographer/shoot where possible; otherwise fewer images (min 5) and curated consistency. Tracked in phase 2 asset sourcing.
- Team portraits: no real people presented as fictional staff (D-009).
- GitHub auth needed before phase 5.
