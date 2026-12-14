# Implementation Plan

## Decisions

| Topic             | Decision                                                      | Reason                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | Next.js 16 (App Router, Turbopack), React 19                  | Current stable line.                                                                                                                                      |
| `cacheComponents` | Disabled                                                      | The page is fully static per locale via `generateStaticParams`; next-intl's `setRequestLocale` path is the simplest stable setup. Can be revisited later. |
| i18n              | next-intl 4 with `proxy.ts` and `localePrefix: "always"`      | Explicit, cacheable URLs per language and clean `hreflang`.                                                                                               |
| Animation         | Motion (`LazyMotion` + `m`) plus CSS keyframes                | Small client bundle; CSS for ambient loops, Motion for scroll/interaction.                                                                                |
| 3D                | **Not used** (no Three.js / R3F)                              | A generative SVG isotype gives the same "tech object" effect at a fraction of the JS cost; protects the 90+ mobile performance target.                    |
| Icons             | Lucide (UI), Simple Icons (CC0 SVG data) for technology marks | Licence-compatible. AWS and DynamoDB marks are not distributed by Simple Icons, so they use a typographic monogram.                                       |
| Validation        | Zod schema shared by client and server                        | One source of truth for rules.                                                                                                                            |
| Email             | Resend SDK, env-configured                                    | No credentials → honest `503 unavailable`.                                                                                                                |
| Rate limiting     | In-memory sliding window per IP                               | Zero-dependency baseline; documented as per-instance (use Upstash/Redis or Vercel Firewall in production).                                                |
| Output            | `output: "standalone"`                                        | Enables a small Docker image and plain Node deployment; Vercel ignores it.                                                                                |

## Phases

1. Scaffold (create-next-app), tooling: Prettier, Vitest, Playwright, ESLint.
2. Design tokens in `globals.css` (`@theme`), fonts, isotype SVG.
3. i18n routing, messages, metadata helpers, sitemap/robots/OG/JSON-LD.
4. Layout: header (desktop + mobile dialog), footer, language switcher.
5. Sections: Hero, Services, Labs, Technologies, Process, About, Contact.
6. Contact API + spam protection + Resend.
7. Unit tests (lib + components), E2E (navigation, languages, mobile menu, form).
8. Lint, typecheck, test, build; Lighthouse on the production build.
9. Visual QA with Playwright screenshots (desktop / tablet / mobile, EN + ES), fix, repeat.
10. Docker, CI workflow, README, initial commit.
