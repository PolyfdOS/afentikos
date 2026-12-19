---
name: debugging
description: Find and fix bugs systematically without asking the person technical questions - reproduce, read the real error, find the cause, fix, add a test. Use whenever something does not work.
---
# Debugging

1. Get the symptom from the person in their words (or a screenshot). Ask only what they did and what they saw.
2. Reproduce it yourself: run the app, follow their steps, read the terminal, browser console, server logs, Vercel logs, Supabase logs.
3. Find the cause before changing code. Common causes: missing environment variable (local or Vercel), RLS policy returning empty results, migration not applied, wrong Supabase URL or redirect URL, server/client component mix-up, stale build or cache, a typo in a route.
4. Fix the cause, not the symptom. Add a test that would have caught it.
5. self-review, then tell the person in one line what was wrong (plain words) and what to try.
6. Two attempts failed: revert to the last good commit, redo the change in smaller pieces. Record the problem and fix in MEMORY.md.
