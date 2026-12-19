---
name: launch-and-support
description: Get the first users and keep them - landing page, launch plan, onboarding, analytics, feedback and a weekly update routine. Use when the MVP is live, and every week after.
---
# Launch and support

## Launch
- Start with the waitlist from validation: message each person personally with the link.
- Go where target users already are (WhatsApp groups, Facebook groups, local shops in person, LinkedIn for businesses). A short demo video (30 to 60 seconds, screen + voice) works better than text.
- First 10 customers: onboard them yourself, on a call or in person.

## Onboarding
- After sign-up: a welcome email (Supabase Auth emails or a provider such as Resend) and a first-use screen that leads to the main action in under 2 minutes.
- An empty state that says exactly what to do first.

## Measure (privacy-friendly)
- Track 3 numbers weekly: new sign-ups, users who did the main action, paying customers. Vercel Analytics or a privacy-friendly tool; say so on the privacy page.

## Support
- A contact link and a feedback form inside the app (stored in a table with RLS, or sent by email).
- Reply within 24 hours. Log every bug and request in LOG.md or a simple board.

## Weekly routine
1. Read feedback, pick at most 1 to 3 changes.
2. Each change: build-step, tests, safety check if it touches data or money, preview, then live.
3. Note the 3 numbers and what changed in LOG.md.
