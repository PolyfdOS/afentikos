---
name: plan-mvp
description: Turn an approved BRIEF.md and VALIDATION.md into PLAN.md - user journeys, pages, data in plain words, and 8 to 14 small build steps. Use after validation, or when the plan must change.
---
# Plan the MVP

## Write in plain words first
- **Users and roles:** who logs in (owner, customer, admin?) and what each may see and do.
- **Main journey:** the 5 to 8 steps a new customer goes through, from landing page to getting value to paying.
- **Pages:** list them (landing, sign up, log in, dashboard, ..., settings, pricing).
- **Data:** the things the app remembers, as plain tables ("Customer: name, phone, owner"; "Entry: customer, amount, type credit or payment, date"). Mark which belong to which user.
- **Not in the MVP:** keep the list from BRIEF.md.

## Then the steps
- Step 1 is always setup-stack (app running, repo, preview link).
- Step 2: landing page and the look (good-ui).
- Step 3: sign up, log in, log out (database-and-auth).
- Then one feature per step, in the order of the main journey. Each step: goal, "You should see", "Try this".
- Final steps: safety check, tests, ship, get paid.
- 8 to 14 steps total. Time guide for the person: 30 to 90 minutes per step with an AI.

Write PLAN.md from templates/PLAN.md, show it as a short list, ask for yes.
