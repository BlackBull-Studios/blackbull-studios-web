# QA Report — 2026-12-14

All results below were produced locally on macOS (Apple Silicon), Node 26.4, pnpm 9.15,
against the **production build** (`pnpm build && pnpm start`).

## Static checks

| Check                                           | Result                                                                                       |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `pnpm lint` (ESLint, next core-web-vitals + TS) | 0 errors, 0 warnings                                                                         |
| `pnpm format:check` (Prettier)                  | clean                                                                                        |
| `pnpm typecheck` (strict TS)                    | 0 errors                                                                                     |
| `pnpm build`                                    | success — `/en`, `/es`, OG images, sitemap, robots, icon prerendered; `/api/contact` dynamic |

## Tests

| Suite                                       | Result                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Vitest (10 files)                           | **75 / 75 passed**                                                                                |
| Coverage `src/lib` + `src/config`           | statements 100 %, branches 99 %, functions 100 %, lines 100 %                                     |
| Playwright E2E (desktop 1440×900 + Pixel 7) | **18 passed**, 2 skipped by design (desktop-only nav test on mobile, mobile-menu test on desktop) |

E2E covers: locale negotiation on `/`, hero + canonical/hreflang/JSON-LD, language switch
(desktop header and mobile menu), anchor navigation to every section, localized 404,
robots/sitemap, mobile menu (open, Escape, focus return, navigation), client validation,
honest "unavailable" state without Resend credentials, server-side validation and honeypot.

A real bug found by E2E and fixed: the mobile menu was rendered inside the header, whose
`backdrop-filter` made it the containing block of the `position: fixed` dialog, so the menu
links were not clickable. The dialog now renders as a sibling of the header.

## Lighthouse (Lighthouse CLI latest, Chrome stable, headless, local server)

| Page | Preset  | Performance | Accessibility | Best Practices | SEO | LCP   | CLS | TBT   |
| ---- | ------- | ----------- | ------------- | -------------- | --- | ----- | --- | ----- |
| /en  | mobile  | 100         | 100           | 100            | 100 | 1.1 s | 0   | 10 ms |
| /en  | desktop | 100         | 100           | 100            | 100 | 0.3 s | 0   | 0 ms  |
| /es  | mobile  | 100         | 100           | 100            | 100 | 1.1 s | 0   | 0 ms  |
| /es  | desktop | 100         | 100           | 100            | 100 | 0.3 s | 0   | 0 ms  |

Notes:

- The very first mobile run right after a server start scored Performance 74 (TBT 1.5 s, cold
  process); three immediate re-runs scored 100. Numbers above are warm runs.
- The first audit found two accessibility issues that were fixed: low contrast measured on
  elements waiting for their scroll reveal (reveals now use transform/blur instead of opacity)
  and a label/name mismatch on the EN/ES links.
- Local measurements exclude network latency and CDN behaviour; re-measure on the deployed URL.

## Visual validation

Screenshots in `docs/screenshots/` (desktop 1440×900, tablet 820×1180 @2x, mobile 390×844 @2x,
EN + ES; hero viewport, full page, and the open mobile menu).

Issues found and fixed during two review rounds:

- Hero: annotation chips overlapped the headline; capability list overlapped the visual.
  Visual resized and moved, capabilities moved to a bottom bar, annotations shown on desktop only.
- Hero (tablet): large empty band under the CTAs; min-height now only applies on phones and desktop.
- Hero (ES): headline broke into four lines; display scale reduced.
- Labs: empty area inside the tall AI Cybersecurity card; preview now fills the card.
- About: clipped decorative watermark removed; lead principle cell given the isotype.
- Contact: title scale reduced so the Spanish copy does not take three full-width lines.
- Skip link moved to an `sr-only` pattern.

## Not verified

- Docker image build: Docker daemon was not running on this machine. The standalone Node
  server that the image runs (`.next/standalone/server.js`) was smoke-tested instead: `/en`,
  `/es`, sitemap, robots, icon and OG image returned 200 and `/api/contact` returned
  `{"status":"unavailable"}` without credentials.
- Real email delivery through Resend (no credentials configured).
