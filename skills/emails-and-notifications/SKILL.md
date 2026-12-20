---
name: emails-and-notifications
description: Send the few emails and in-app notices a real product needs - welcome, login link, receipt, reminder, "someone replied" - reliably, from the person's own domain, without spam. Use when the plan has a step that tells users something outside the screen they are on.
---
# Emails and notifications

## Start small
- Login and password emails: Supabase sends them. Change only the wording and the sender name to match the brand.
- Other emails only when the plan needs them. Default list for an MVP: welcome, receipt or order confirmation, one reminder. Nothing else at launch.
- In-app notices (a badge or a small list) before email when the user is already in the app.

## Set up
- Sending service: Resend, with the person's domain (guide them with `guides/en/05-email.md` or `guides/fr/`). The key goes in `.env.local` and Vercel settings, typed by the person.
- Send only from the server (route handler or server action), never from the browser.
- One template per email in `src/lib/email/`, plain and short: one message, one button, the product name, a way to stop reminder emails.

## Rules
- Never send to anyone who did not sign up or ask. No bought lists.
- Every reminder or news email has an unsubscribe that works; transactional emails (receipt, login) do not need one.
- Log each send (to whom, which template, success or error) without the content of private messages.
- Do not invent sending limits or prices: tell the person where to read them on the service's site.

## Done when
Each email sent to the person's own address on a test account, opened on their phone, links work, it did not land in spam (if it did, finish the domain checks in the guide).
