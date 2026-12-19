---
name: setup-stack
description: Create the person's app from the Afentikos starter, connect Supabase, GitHub and Vercel, and get a working local and online preview. Use once at the start of building.
---
# Set up the stack

1. tool-doctor.
2. Copy `starter/` to `app/` (exclude node_modules). Set the product name, tagline and style preset in `app/src/config/site.ts` from MEMORY.md / BRIEF.md. Run `npm install`, then run `npm run dev`: in this starter it starts the preview in the background and returns once http://localhost:3000 answers (stop it with `npm run preview:stop`). Never run `next dev` or `npm run dev:foreground` yourself: they never end and block the chat. `npm run shots` starts the preview by itself if needed. The landing page works without any account. Show the person a phone-size and desktop screenshot.
3. `git init` inside app/ and commit. Confirm `.env*` (except .env.example) is ignored.
4. accounts-walkthrough: GitHub. Create a **private** repo and push (use `gh` if available; otherwise guide them to create an empty private repo and give you its link).
5. accounts-walkthrough: Supabase. Copy `.env.example` to `.env.local`; the person pastes URL and public key into it. Apply the migrations in `app/supabase/migrations/` (Supabase CLI linked to their project, or guide them to paste each file in the SQL editor, in order). Test sign-up and login locally with a made-up account.
6. accounts-walkthrough: Vercel. Import the repo, add the same environment variables, deploy. Set Supabase site URL and redirect URLs to the Vercel link.
7. Done when: local app runs, sign-up and login work, private repo pushed, Vercel link opens on their phone, `git ls-files | grep -E "^\.env"` shows only .env.example. Write links in MEMORY.md, a line in LOG.md, tick the step in PLAN.md.
