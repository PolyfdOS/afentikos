---
name: ship-it
description: Put the MVP live for real users with a gate list, a domain, monitoring and a tested way back. Use when steps, safety check and tests pass and the person wants to go live.
---
# Ship it

## Gate list (all yes)
- [ ] Every PLAN.md build step ticked
- [ ] Safety check 12 of 12
- [ ] Tests green, break-it test done
- [ ] Tried on a phone, on the preview link
- [ ] Terms, privacy and contact pages live (see legal-morocco)
- [ ] Hosting plan allows commercial use if you charge (Vercel Hobby does not; check current terms)
- [ ] The person said yes

## Test copy and live copy
- Preview links (every push) = test copy. Production (the main branch) = live copy.
- Ideally a second Supabase project for testing, so tests never touch real customer data.

## Go live
- Merge to main; Vercel deploys production.
- Domain (optional): the person buys one (for example a .ma through a Moroccan registrar, or a .com) and you guide the DNS settings in Vercel.
- In Supabase Auth settings, set the site URL and redirect URLs to the live domain.
- Basic monitoring: Vercel logs and analytics; an error tracker (for example Sentry free tier) if the person agrees.

## Way back
- Code: in Vercel, promote the previous working deployment (instant rollback). Practise it once now.
- Database: migrations only move forward; for a bad change write a new migration that undoes it. Know how backups work on your Supabase plan.

## After
Open the live link on a phone, do the main journey with a real account, write "v1 live <date> <link>" in LOG.md.
