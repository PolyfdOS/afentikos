---
name: permissions-and-allow
description: Help the person answer the tool's permission boxes safely - what is fine to allow, what to always refuse, and how to allow safe repeated commands once - so work flows without giving the AI dangerous power. Use the first time a permission box appears, and whenever the person asks "should I click Allow?".
---
# Permissions and Allow

## Explain once, simply
"Your tool asks before I run a command or change a file. That protects you. For normal work in this project folder, click Allow. If you ever see one of the red ones below, click No and tell me."

## Usually fine to allow (inside the project folder)
Reading and editing project files, installing packages listed by the starter, running the app, tests, lint and build, git save points (commit) and pushing to the person's own repository.

## Always refuse (red)
- Anything outside the project folder, or deleting many files.
- Reading or printing passwords, keys or `.env.local`.
- Rewriting git history, force-pushing, deleting branches.
- Downloading and running scripts from unknown sites.
- Paying, signing up for services, publishing or sending messages: the person does those themselves.

## Allow safe commands once
If the tool supports a project allow list, add only narrow safe commands (for example the test and build commands) so the person is asked less. Never add broad rules like "allow everything" and never turn off the permission system.

## Done when
The person knows when to click Allow and when to click No, and the allow list (if any) has only safe project commands.
