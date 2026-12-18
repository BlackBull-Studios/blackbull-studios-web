# BlackBull Studios — Corporate Website

Bilingual (EN / ES) landing page for **BlackBull Studios**, an independent engineering and
product studio. Built with Next.js 16 (App Router), React 19, TypeScript (strict),
Tailwind CSS 4, Motion and next-intl.

![Desktop hero](docs/screenshots/en-desktop-hero.png)

## Requirements

- Node.js ≥ 20.9 (developed on Node 26, CI and Docker use Node 22 LTS)
- pnpm 9 (`npm i -g pnpm@9`)

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional: fill in values
pnpm dev                     # http://localhost:3000 → redirects to /en or /es
```

## Scripts

| Command                                    | Description                                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                                 | Development server (Turbopack)                                                                                            |
| `pnpm build` / `pnpm start`                | Production build / server                                                                                                 |
| `pnpm lint` / `pnpm format`                | ESLint / Prettier                                                                                                         |
| `pnpm typecheck`                           | Route type generation + `tsc --noEmit`                                                                                    |
| `pnpm test` / `pnpm test:coverage`         | Vitest unit & component tests (coverage thresholds enforced)                                                              |
| `pnpm test:e2e`                            | Playwright E2E against the production build (run `pnpm build` first; first time: `pnpm exec playwright install chromium`) |
| `pnpm validate`                            | lint + typecheck + test + build                                                                                           |
| `node scripts/screenshots.mjs [url] [dir]` | Desktop / tablet / mobile screenshots for both locales (server must be running)                                           |

## Environment variables

See [`.env.example`](.env.example).

| Variable                                                   | Scope   | Purpose                                                                                                                                                         |
| ---------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                     | build   | Canonical base URL (metadata, sitemap, OG, JSON-LD)                                                                                                             |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | runtime | Contact form delivery via Resend. If any is missing the API answers `503 unavailable` and the form says that sending is not available — it never fakes success. |
| `CONTACT_CC_EMAIL`                                         | runtime | Optional comma-separated copies of every inquiry. Invalid or duplicate addresses are ignored.                                                                   |
| `CONTACT_RATE_LIMIT_MAX`                                   | runtime | Requests per IP per 10 min (default 5)                                                                                                                          |
| `NEXT_PUBLIC_SOCIAL_*`                                     | build   | Optional https social profiles; empty values are not rendered                                                                                                   |
| `NEXT_PUBLIC_PRIVACY_POLICY_URL`                           | build   | Footer link, shown only when set                                                                                                                                |

## Architecture

```
src/
├── app/
│   ├── [locale]/                # Root layout per locale: <html lang>, fonts, metadata, JSON-LD
│   │   ├── page.tsx             # Landing composition (Server Component)
│   │   ├── opengraph-image.tsx  # Localized OG image (static)
│   │   └── not-found.tsx        # Localized 404 (+ [...rest] catch-all)
│   ├── api/contact/route.ts     # POST endpoint → lib/contact/handler
│   └── sitemap.ts, robots.ts, icon.png, apple-icon.png
├── components/
│   ├── layout/        # Header (client: scroll state, mobile dialog), footer, language switcher
│   ├── sections/      # Hero, Services, Digital assets (+ tokenization demo), Labs,
│   │                  # Technologies, Process, About, Contact
│   ├── ui/            # ButtonLink, SectionHeader, StatusBadge
│   ├── animations/    # MotionProvider (LazyMotion + reduced motion), Reveal / Stagger
│   └── brand/         # Logo (lockup) and BullMark (isotype) from the approved images
├── config/            # Site, navigation, services, labs, stack tiers, hotspots, SEO topics,
│                      # contact limits
├── hooks/             # useScrolled, useActiveSection
├── i18n/              # next-intl routing, navigation, request config
├── lib/
│   ├── contact/       # schema (zod, shared client/server), spam, rate-limit, email, handler
│   └── seo.ts, messages.ts, tokenization.ts (demo model), utils.ts
├── proxy.ts           # next-intl locale negotiation (Next 16 "proxy", formerly middleware)
├── styles/globals.css # Tailwind v4 design tokens (@theme) and utilities
└── types/
messages/en.json, es.json   # All copy
tests/                      # Vitest
e2e/                        # Playwright
docs/                       # SPEC, implementation plan, QA report, screenshots
```

Key decisions (details in [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)):

- **Server Components by default.** Client components only where interaction is needed:
  header, language switcher, services explorer, process timeline, hero visual, contact form,
  reveal wrappers.
- **Static output per locale** via `generateStaticParams`; only `/api/contact` is dynamic.
- **Only the needed message namespaces** (`Common`, `Nav`, `Contact`, `TokenizationDemo`) are
  sent to the client.
- **No Three.js**: the hero uses the approved isotype image with interactive vertices
  (`src/config/hotspots.ts`), CSS and Motion.
- **Stack classification lives in one file**: `src/config/stack.ts` assigns every technology to
  Core Expertise, Integration Capabilities or Research & Development. Move an entry between
  tiers as the team gains experience; the section and tests follow.
- **Tokenization demo is fictional by design**: `src/lib/tokenization.ts` holds the model
  (USD 500,000 asset, 10,000 ERC-3643 tokens at USD 50) and the UI states that it is not an
  offer, promises no returns and grants no rights.
- **Reveals never hide content with opacity**: they animate transform/blur, so text is always
  readable and measurable, and the hero renders without waiting for any animation.
- `prefers-reduced-motion` is honoured globally (CSS) and in Motion (`reducedMotion="user"`).
- Contact endpoint: content-type and size checks, per-IP rate limit, honeypot, minimum fill
  time, shared zod validation, HTML escaping and header sanitisation before calling Resend.

## Deployment

### Vercel

Import the repository, set the environment variables above, deploy. No extra config is needed
(`output: "standalone"` is ignored by Vercel).

### Docker

```bash
docker build -t blackbull-web --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.com .
docker run -p 3000:3000 --env-file .env blackbull-web
```

### Node.js

```bash
pnpm install --frozen-lockfile
NEXT_PUBLIC_SITE_URL=https://your-domain.com pnpm build
pnpm start   # or run the standalone server (copy public/ and .next/static/ next to it first)
```

## Quality

Real results are recorded in [`docs/QA_REPORT.md`](docs/QA_REPORT.md).

## Licensing notes

Technology marks come from [Simple Icons](https://simpleicons.org) (CC0); trademarks belong to
their owners. AWS and DynamoDB are rendered as typographic monograms because Simple Icons does
not distribute those marks.
