# Afentikos starter (for the AI assistant)

A tested Next.js app every product starts from. Copy this folder to `app/`, then `npm install`.

Checked on 19 Dec 2026 with Next.js 16.5, React 19.3, Tailwind 4.3, shadcn/ui (base-nova), Supabase SSR 0.12, zod 4, Vitest 5, Playwright 1.66: `npm run check` (lint, types, 8 unit tests), `npm run build`, `npm run test:e2e` (6 tests, phone and desktop), all passing. If a fresh `npm install` pulls newer versions and something breaks, follow the dependency-care skill.

## What is inside
| Path | What it does |
|---|---|
| `src/config/site.ts` | Product name, landing copy, pricing, FAQ, style preset. Change this first. |
| `src/app/globals.css` | 6 style presets (`calm`, `premium`, `souk`, `playful`, `corporate`, `minimal`) as CSS variables. |
| `src/app/page.tsx` | Landing page: hero, how it works, benefits, pricing, FAQ, call to action. |
| `src/app/login`, `src/app/signup`, `src/app/auth/confirm` | Email + password accounts with Supabase. |
| `src/app/app/` | Protected dashboard with an example feature (items with amounts in MAD). Replace "items" with the real product data. |
| `src/proxy.ts`, `src/lib/supabase/` | Session refresh and protection of `/app` (Next.js 16 uses `proxy.ts`, not `middleware.ts`). |
| `src/lib/money.ts`, `src/lib/validation.ts` | Pure logic with tests next to it. Money in centimes. zod schemas for every input. |
| `supabase/migrations/` | `profiles` (auto-created at sign-up, plan column locked from the browser) and `items` (owner-only Row Level Security pattern). |
| `src/app/(legal)/` | Terms, privacy, contact drafts (adapt with the legal-morocco skill). |
| `tests/e2e/` | Landing, no sideways scroll on phone, `/app` protected, legal pages. |
| `scripts/doctor.mjs` | `npm run doctor`: tools and setup check that never prints a secret. |
| `scripts/shots.mjs` | `npm run shots [paths]`: phone and desktop screenshots into `shots/` for the design review. |

## Scripts
`dev` (starts the preview in the background and returns; safe for agents), `preview:stop`, `dev:foreground` (people only, never ends), `build`, `start`, `check` (lint + typecheck + unit tests), `test`, `test:e2e`, `shots` (starts the preview if needed), `doctor`.

## Notes
- Without Supabase keys the landing and legal pages work; login says accounts are not connected yet. Good for showing the design on day one.
- Pages that read cookies or the request use `export const instant = false` or `await connection()` (Next.js 16 Cache Components is on).
- shadcn here is built on Base UI: link-buttons use `buttonVariants()` on `<Link>`, not `asChild`.
- Playwright needs its browser once: `npx playwright install chromium`.
- Local Next.js docs ship in `node_modules/next/dist/docs/`; read them before changing framework-level code.
