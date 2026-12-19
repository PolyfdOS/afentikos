---
name: build-step
description: Build the next feature from PLAN.md - one at a time, to engineering and design standards, self-reviewed, tried by the person, then committed. Use for every feature and every change request.
---
# Build one feature

1. Read MEMORY.md, PLAN.md and LOG.md. Take the next unchecked step (or the person's new wish, added to PLAN.md first). Tell them in one friendly line what you are building.
2. Make sure the last good version is committed.
3. Build it following engineering-standards, database-and-auth (anything stored), design-system, pretty-ui and ux-states.
4. self-review.
5. Show the person: phone screenshot, how to try it (local link or preview link), "you should see...", "try...".
6. When they are happy: commit, push (Vercel makes a preview), tick PLAN.md, line in LOG.md, update MEMORY.md "Where we are".
One feature per round. If they ask for something else mid-way, note it in PLAN.md and finish the current one first (unless it is a bug).
