---
name: run-checks
description: Prove the MVP works with automatic tests - Vitest for the logic, Playwright for the main user journey - plus a break-it test that proves the tests catch mistakes. Use after the safety check and after every later change.
---
# Run checks

1. **Logic tests (Vitest):** for every function in `src/lib/`, cases with answers worked out by hand with the person: normal, edge (0, max, empty), bad input refused. Example: "credit 120 + credit 45 - payment 50 = 115".
2. **Journey test (Playwright):** the main journey from PLAN.md: sign up (a test user), do the core action, see the result, log out. Plus the isolation test: user B does not see user A's data.
3. Add `npm test` (Vitest) and `npm run test:e2e` (Playwright) scripts. Run both. Show the person the summary (passed / failed).
4. **Break-it test (required):** change one logic function wrongly on purpose. At least one test must fail. Undo, all green again. If nothing failed, the tests are too weak: add one.
5. Optional but recommended: a GitHub Action that runs the tests on every push, so a broken change is caught before going live.
6. Write CHECKS.md: what is tested, result, date, break-it test.

Never say "everything works" without showing the test results.
