# BlackBull Studios — Landing Page Specification

## 1. Purpose

A bilingual (EN / ES) corporate landing page for **BlackBull Studios**, an independent
studio focused on software engineering, applied AI, fintech infrastructure, security and
product development. The page must read as a premium international technology company,
not as a generic software-factory template, and must convert visitors into project
conversations.

## 2. Reference analysis (summary)

The references were analysed on 2026-12-14 (text content fetched; visual details inferred
from markup where rendering was not available).

| Reference       | What we took                                                                                                                                                    | What we deliberately avoided                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| redbee.io       | Commercial clarity: services grouped in a few pillars, each with a one-line promise; single persistent contact CTA in the header; bilingual toggle.             | Case-study and metric blocks — we have no validated cases to show yet. |
| basement.studio | Confidence in copy, bold typographic identity, the site itself as proof of craft.                                                                               | Irreverent tone; client-logo walls.                                    |
| rootstrap.com   | International positioning, dual CTA in the hero, a named, visual process ("from intent to production").                                                         | Trust bars with certifications we do not hold.                         |
| joyco.studio    | Understated, intentional copy; interaction and performance treated as design; open source presented as part of the studio.                                      | Portfolio grid (no validated work to show).                            |
| 10pines.com     | Engineering-culture communication (the page body is JS-rendered and did not return content; we relied on its known positioning around craft and collaboration). | —                                                                      |

Synthesis: an **editorial, asymmetric, typography-led** dark site with one signature
visual (a generative geometric bull built from engineering construction lines), services
as an interactive index instead of card grids, a bento-style Labs section, and a
scroll-driven process line.

## 3. Product references (Labs)

- **Nido** (https://nido-app.duckdns.org/) — fetched successfully. A Spanish-language
  property rental and sales marketplace for La Plata, Argentina, with listings from owners
  and agencies, direct WhatsApp contact, listing review and a CRM for contracts, payments,
  ICL/IPC rent adjustments and claims. It advertises a launch-phase offer, so it is
  presented as **"Live · launch phase"**, not as a mature product.
- **Open Source Lab** (reference: https://www.astefanov.com/) — the reference is a personal
  portfolio focused on platform engineering, cloud architecture, FinOps, DevOps and
  observability tooling. We do **not** attribute any of those projects to BlackBull. The lab
  is described as an initiative in that space, with status **"Taking shape"** and copy marked
  as provisional. No external link is rendered until a validated repository URL is configured
  in `src/config/labs.ts`.
- **AI Cybersecurity Platform** — a concept. Presented as **"Concept · in research"** with a
  clearly illustrative interface preview.

## 4. Information architecture

1. Header — logo, Services, Digital assets, Products (Labs), Technologies, About us, Contact, ES/EN selector,
   CTA "Let's build together", accessible mobile menu.
2. Hero — headline, subtitle, primary CTA (start a project), secondary CTA (explore services),
   animated generative isotype, scroll indicator. Text renders immediately (no opacity gate).
3. Services — nine practice areas (including Digital Trust & Immutable Infrastructure and Asset
   Tokenization & Digital Asset Infrastructure) as an interactive index with a detail panel.
   3b. Digital trust & digital assets — "Engineering the future of digital ownership." Audience
   (fintechs, banks, insurers, real estate, RWA issuers), the two specializations as pillars,
   and a clearly fictional real-estate tokenization demo (7 steps, token selector with
   theoretical share, illustrative hash-chained audit trail).
4. BlackBull Labs — "We don't just build for others." Nido, AI Cybersecurity Platform, Open
   Source Lab, plus BlackBull Ledger and BlackBull Assets (Research & Development) and their
   conceptual integration. Honest status badges.
5. Technologies — three tiers from `src/config/stack.ts`: Core Expertise, Integration
   Capabilities (technical integrations, not partnerships) and Research & Development
   (roadmap, not proven experience).
6. How we work — six-step process with a scroll-linked progress line.
7. About us — manifesto and principles. No invented people, years, clients, certifications or
   testimonials.
8. Contact — "Let's build something extraordinary." Validated form, Resend integration via
   environment variables, honest unavailable state, spam protection.
9. Footer — logo, description, navigation, services, configurable socials (hidden when not
   configured), language selector, copyright. Privacy policy link only when configured.

## 5. Visual identity

> **Update (2026-12-14):** the identity now follows the approved low-poly logo — see
> `docs/brand/README.md`. Accents moved from indigo/teal to the logo violet `#7C3AFF`.

- Palette: background `#09090B`, surface `#18181B`, text `#F4F4F5` / `#A1A1AA`, accents
  `#635BFF` (primary) and `#00D4AA` (secondary). Accents are used sparingly: rules, focus
  states, the isotype gradient and small status indicators.
- Type: Space Grotesk (display), Inter (text), both self-hosted through `next/font`.
- Isotype: an abstract bull head built from straight lines — two horns as a broken
  chevron and a faceted shield-shaped head split by a vertical axis (engineering), rendered as
  SVG and used as favicon, logo and hero centrepiece.
- Texture: hairline grids and construction lines instead of stock imagery; no heavy
  glassmorphism.

## 6. Functional requirements

- Locale-prefixed routes `/en` and `/es`; `/` negotiates the locale from `Accept-Language`.
- All copy in `messages/en.json` and `messages/es.json`; components are shared.
- Per-locale metadata, canonical and `hreflang` alternates, Open Graph image, sitemap,
  robots, JSON-LD `Organization` + `WebSite` (no invented contact data).
- Contact API: `POST /api/contact` with schema validation (shared with the client), honeypot,
  minimum fill time, payload size limit, per-IP rate limit, and Resend delivery. When
  `RESEND_API_KEY`, `CONTACT_TO_EMAIL` or `CONTACT_FROM_EMAIL` are missing the API returns
  `503 unavailable` and the UI explains that sending is not available.
- `prefers-reduced-motion` disables non-essential motion.

## 7. Non-functional requirements

- Lighthouse targets (mobile, production build, local): Performance ≥ 90, Accessibility ≥ 95,
  Best Practices ≥ 95, SEO ≥ 95. Measured, not assumed.
- WCAG 2.2 AA as a target: contrast, focus visibility, keyboard support, landmarks, labels.
- Strict TypeScript, no unjustified `any`, no hard-coded secrets.
- ≥ 95 % coverage on testable business logic (`src/lib`).

## 8. Out of scope / not invented

Team names, years of experience, client counts, certifications, testimonials, case studies,
social links, emails and addresses. These are configurable or omitted.
