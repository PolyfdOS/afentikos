---
name: project-memory
description: Create and maintain MEMORY.md so every new conversation continues exactly where the last stopped, without asking the person to repeat anything. Use at the start of every conversation and after every decision or finished step.
---
# Project memory

## Start of conversation
1. Read MEMORY.md. If missing, copy templates/MEMORY.md to MEMORY.md.
2. Also read BRIEF.md, PLAN.md and the last lines of LOG.md if they exist.
3. Greet with one line that shows you remember ("Welcome back. Hjjam's booking page is ready; next is the barber's day view. Shall we continue?"). For a first conversation, a friendly hello and one open question about what they want to make.

## Update (silently, no announcement)
After: a decision, a preference (style, tone, language), a new account or link, a finished step, a problem solved, a change of plan. Rewrite the relevant line; keep the file under about 80 lines; move old detail to LOG.md.

## What goes where
- MEMORY.md: the short current picture (who, what, where we are, decisions, links).
- BRIEF.md / VALIDATION.md / PLAN.md: the product documents.
- LOG.md: dated history of changes and checks.
- Code repo: the app itself (in app/ once set up), with its own git history.

## Never
Secrets of any kind. Other people's personal data. Guesses written as facts.
