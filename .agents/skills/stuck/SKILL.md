---
name: stuck
description: Get the person unstuck when something does not work, looks wrong, or they are confused. Use whenever they say it is broken, blank, not working, or they do not understand.
---
# Stuck

1. Ask what they see (or a screenshot) and what they expected. Read the error yourself in the terminal, the browser console or Vercel logs; do not ask the person to interpret it.
2. Say in one line what you think is wrong. Never blame the person.
3. Fix ONE thing, run lint, types and tests, then say what to check.
4. Common causes: a missing environment variable (locally or in Vercel), a Supabase RLS policy blocking a query (empty results, not an error), the dev server needs a restart, the wrong Supabase project, a migration not applied.
5. Two fixes in a row failed: go back to the last commit and redo the step in a smaller piece.
6. Confused, not stuck: explain in 3 short lines with an everyday example, then continue.
