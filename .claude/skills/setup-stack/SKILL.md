---
name: setup-stack
description: Set up the project once - tools, accounts, Next.js app, Supabase, private GitHub repo and Vercel preview - guiding a non-coder through the parts only they can do. Use as the first build step.
---
# Set up the stack

Do the commands yourself. Stop and guide the person only for sign-ups, logins and keys.

## 1. Tools on the computer (check, install only what is missing, ask before installing)
- Node.js LTS (`node -v`), git (`git -v`). Package manager: npm.

## 2. Accounts (the person creates them; you explain each in one line)
- GitHub (free): stores every version of the code, privately.
- Supabase (free tier): login, database, files. Note for them: free projects pause after a period without use; check the current rules on supabase.com/pricing.
- Vercel (free Hobby tier): hosting. Tell them: the Hobby tier is for non-commercial use; once they charge customers they must move to a paid plan or another host. They should check vercel.com/pricing for current terms.

## 3. Create the app
- `npx create-next-app@latest` with TypeScript, Tailwind, App Router, ESLint, src/ folder. Add shadcn/ui.
- Start it (`npm run dev`). The person opens http://localhost:3000 and confirms they see it.

## 4. Connect Supabase
- The person creates a project (region close to their users), and opens Project Settings > API.
- You create `.env.local` with empty names: `NEXT_PUBLIC_SUPABASE_URL=`, `NEXT_PUBLIC_SUPABASE_ANON_KEY=` (or the publishable key name the dashboard shows). The person pastes the values into the file themselves, never into the chat.
- Explain: the anon/publishable key may be in the browser only because Row Level Security protects every table. The service role / secret key never goes in the browser or in code; add it only if a server feature needs it, as a server-only variable.
- Install `@supabase/supabase-js` and `@supabase/ssr`, add the server and browser clients following Supabase's current Next.js guide.
- Install the Supabase CLI and keep database changes as migration files in `supabase/migrations/` so every change is saved in git.

## 5. Git and GitHub
- Check `.gitignore` contains `.env*` before the first commit. Then `git init`, first commit.
- The person creates a **private** repository on GitHub; you connect and push (use `gh` if installed and logged in by the person).

## 6. Vercel
- The person imports the GitHub repo in Vercel and adds the same environment variables in Project Settings > Environment Variables.
- Every push gives a preview link. Explain: preview = test copy, production = live copy.

## Done when
Local app runs, repo is private and pushed, a Vercel link opens, `.env.local` is not in git (`git ls-files | grep env` shows nothing). Write it in LOG.md.
