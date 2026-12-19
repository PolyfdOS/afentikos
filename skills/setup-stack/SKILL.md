---
name: setup-stack
description: Create the person's app from the Afentikos starter, connect Supabase, GitHub and Vercel, and get a working local and online preview. Use once at the start of building.
---
# Set up the stack

1. tool-doctor.
2. Copy `starter/` to `app/` (exclude node_modules). Set the product name, tagline and style preset in `app/src/config/site.ts` from MEMORY.md / BRIEF.md. Run `npm install`, then start `npm run dev` **in the background** (your tool's background option, or `npm run dev > dev.log 2>&1 &`), wait until http://localhost:3000 answers, and never run it in the foreground: it never ends and blocks the chat. The landing page works without any account. Show the person a phone-size and desktop screenshot.
3. `git init` inside app/ and commit. Confirm `.env*` (except .env.example) is ignored.
4. accounts-walkthrough: GitHub. Create a **private** repo and push (use `gh` if available; otherwise guide them to create an empty private repo and give you its link).
5. accounts-walkthrough: Supabase. Copy `.env.example` to `.env.local`; the person pastes URL and public key into it. Apply the migrations in `app/supabase/migrations/` (Supabase CLI linked to their project, or guide them to paste each file in the SQL editor, in order). Test sign-up and login locally with a made-up account.
6. accounts-walkthrough: Vercel. Import the repo, add the same environment variables, deploy. Set Supabase site URL and redirect URLs to the Vercel link.
7. Done when: local app runs, sign-up and login work, private repo pushed, Vercel link opens on their phone, `git ls-files | grep -E "^\.env"` shows only .env.example. Write links in MEMORY.md, a line in LOG.md, tick the step in PLAN.md.
