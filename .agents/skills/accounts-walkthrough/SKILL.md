---
name: accounts-walkthrough
description: Guide the person through creating and connecting each account the MVP needs (GitHub, Supabase, Vercel, domain, email, payments) one at a time, using guides/, checking each worked. Use during setup, before going online, and before taking payments.
---
# Accounts walkthrough

Order: GitHub -> Supabase -> Vercel (at setup); domain and email (before launch); payments and business status (before charging).

For each account:
1. Say in one line why it is needed and that it is free to start (point to the pricing page for details; never state a price).
2. Give the click-by-click guide in their language: guides/en/ or guides/fr/ (open the file and walk them through it in small chunks, 3 to 5 clicks per message, not all at once).
3. Wait for "done". Check it yourself when you can (the app connects, the deploy link opens, `gh` sees the repo).
4. Keys: you prepare the empty line in `.env.local` (or tell them where in Vercel settings); they paste the value there themselves, never in the chat. If they paste a key in the chat: thank them, tell them kindly it must be replaced, and guide them to create a new one and delete the old one.
5. Write the account name and link (never the key) in MEMORY.md.

If they are stuck on a screen, ask what they see (or a screenshot) and guide from there. Screens change over time: adapt to what they describe.
