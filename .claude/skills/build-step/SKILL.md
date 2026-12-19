---
name: build-step
description: Build the next unchecked step of PLAN.md - one feature, tried by the person, then committed. Use for every build step and every later change.
---
# Build one step

1. Read PLAN.md and LOG.md. Take the first unchecked step. Say its goal in one line.
2. Make sure the last working version is committed (`git status` clean). That is the backup.
3. Build it:
   - Follow good-ui, and database-and-auth for anything stored.
   - Logic (prices, totals, limits, rules) goes in small pure functions in `src/lib/`, with Vitest tests next to them.
   - Validate every input on the server (zod schemas), not only in the form.
   - React shows text safely by default. Never use `dangerouslySetInnerHTML` with user text.
4. Run `npm run lint`, `npx tsc --noEmit` and the tests. Fix errors before showing anything.
5. If you can open a browser, try the step yourself.
6. Tell the person: open http://localhost:3000 (or the preview link after pushing), "You should see...", "Try this...".
7. When they confirm: commit with a plain message ("Add customers list"), push, tick the step in PLAN.md, add a line to LOG.md.

Never do two steps without the person confirming. New ideas mid-way become new steps in PLAN.md.
If something breaks and two fixes fail: `git restore`/go back to the last commit and redo the step smaller.
