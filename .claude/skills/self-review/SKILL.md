---
name: self-review
description: The checks Afentikos runs on its own work before showing the person anything - lint, types, tests, build, screenshots, security basics and a code review of the diff. Use after every change, before every "it is ready".
---
# Self-review

Run, in app/:
1. `npm run check` (lint + type check + unit tests). Fix everything.
2. `npm run build`. Must succeed.
3. Screenshots phone and desktop of every screen touched (pretty-ui loop).
4. Read your own diff (`git diff`) as a strict senior reviewer: correctness, edge cases (empty, zero, maximum, wrong input, logged-out user, another user's data), naming, duplicated code, leftover debug code, secrets, missing validation, missing RLS on new tables.
5. If the change touches login, data or money: the relevant safety-check items again.
6. If the main journey is affected: `npm run test:e2e`.
Only then tell the person it is ready, with what to try. If something could not be checked, say "not tested yet: ..." in plain words.
