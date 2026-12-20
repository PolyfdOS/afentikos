---
name: ux-writing
description: Write every word in the app - buttons, titles, form labels, errors, empty screens, emails - short, clear, friendly and in the user's language, so people know what to do without help. Use for every screen, and when users get confused.
---
# UX writing

## Rules
- Say what happens: "Book the table", not "Submit". "Save changes", not "OK".
- One idea per sentence, everyday words, the words users said in validation talks.
- Titles say where the user is; buttons say what the user does; helper text says why you need something ("for the delivery driver").
- Errors: what happened, in normal words, and how to fix it. Never blame the user, never show codes. "This email already has an account. Log in instead?"
- Empty screens: why it is empty and the one action that fills it.
- Success: confirm what happened and what comes next.
- Numbers, prices, dates in the local format. Same word for the same thing everywhere (pick "order" or "command", not both).
- Tone from BRIEF.md (warm, serious, playful), the same on every screen and in emails.

## Process
Keep all texts in `src/config/` (or the language files) so they are easy to change. Read each screen out loud once: if a word sounds strange, change it. Show the person the 5 most important texts and let them adjust.

## Done when
Every button is a verb, every error says how to fix it, no technical word on any screen.
