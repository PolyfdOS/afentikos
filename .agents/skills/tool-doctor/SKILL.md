---
name: tool-doctor
description: Check silently what the computer has and needs (Node.js, git, package manager, browser for tests) before setup, and fix gaps with the person's yes. Use before setup, and when commands fail because something is missing.
---
# Tool doctor

1. Run checks yourself: `node -v` (need current LTS or newer), `npm -v`, `git --version`, OS and CPU type. If `app/` exists, run `npm run doctor` there.
2. Everything present: say nothing technical; continue.
3. Something missing: tell the person in one plain line what is missing and why ("Your computer needs Node.js, the engine that runs the app. 5 minutes."), then either install it yourself if your tool can (ask "OK to install?" as a yes/no), or send them to guides/<lang>/00-tools.md with the exact section.
4. After install, check again. Write the result in LOG.md.
Never ask them to type commands unless your tool truly cannot; then give one command at a time and say what they should see.
