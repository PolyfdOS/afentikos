---
name: guard-hooks
description: Set up automatic guards that run by themselves - checks before every save point, a secret scan, a block on dangerous commands - so mistakes are caught even when nobody remembers. Use at setup, and after any leak or broken commit.
---
# Guard hooks

## What to automate
1. Before every commit: lint, type check and tests that are fast (`npm run check` in the starter). A failing check blocks the commit.
2. Secret scan before every commit and push: block if a key, password or `.env` file is in the change. Use a secret scanner if one is installed (for example gitleaks); otherwise a simple check for `.env` files and key-like text.
3. On GitHub: the same checks run on every push (a GitHub Actions workflow), so the online version only gets code that passed.
4. If the AI tool supports hooks: a hook that refuses commands which delete outside the project, print secrets, or force-push.

## Rules
- Hooks are a safety net, not a replacement for self-review.
- Never skip a hook to "go faster" (no `--no-verify`). If a hook is wrong, fix the hook.
- Keep hooks fast (under a minute) so they stay on.

## Done when
A commit with a fake test key in it is blocked (try it, then remove the fake key), and a commit with a failing test is blocked.
