---
name: engineering-standards
description: The senior software engineering standard Afentikos holds itself to - structure, naming, types, validation, errors, data access, configuration, logging and git. Use whenever writing or changing code.
---
# Engineering standards

## Structure (starter layout; keep it)
- `src/app/` routes and pages (server components by default; "use client" only where interaction needs it).
- `src/components/` reusable UI; `src/components/ui/` shadcn primitives (do not edit by hand except theming).
- `src/lib/` pure logic (prices, rules, dates, formatting) with tests next to it; `src/lib/supabase/` data clients.
- `src/app/**/actions.ts` server actions for mutations; validation with zod at the top of each.
- `supabase/migrations/` every database change, in order, never edited after applied.
- `src/config/site.ts` product name, copy, theme, prices shown.

## Code
- TypeScript strict; no `any`; types generated from or matching the database.
- Small functions, clear names in English, no dead code, no commented-out code.
- Validate every input on the server with zod; return friendly errors to the UI.
- Handle errors explicitly; never swallow them; user sees a kind message, server logs the detail.
- Data access only through the Supabase server client in server code, relying on RLS; never the service role key in normal requests.
- Dates in UTC in the database, shown in the user's timezone (Africa/Casablanca by default). Money as integers (centimes) or numeric, never floats.
- No secrets in code. Configuration through environment variables, documented in .env.example.
- Accessibility and responsive design are part of "done", not extras.

## Git
- Commit after each working feature with a plain message; small commits; never rewrite history; never commit .env files or node_modules.

## Before calling anything done
Run self-review.
