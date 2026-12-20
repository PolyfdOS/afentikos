---
name: admin-panel
description: Give the person a private page to run their business - see sign-ups, orders and messages, fix a user's problem, change content - protected so only they can open it. Use when the person asks "how do I see my users / orders", or after the first real users arrive.
---
# Admin panel

## What goes in it (version 1)
- Numbers that matter this week: sign-ups, active users, orders or payments, messages waiting.
- A list per main thing (users, orders, bookings...) with search, newest first.
- The few actions the person really does by hand: mark as paid or done, reply, hide a bad post, edit a text or price shown on the site.
Ask the person "what do you check or fix by hand every day?" and build only that.

## Protect it
- Route under `src/app/admin/`, checked on the server on every page and action: the user must have the `admin` role in the database. Hiding a link is not protection.
- The role is set in the database by you, for the person's account only. Nobody can give it to themselves from the app.
- Row Level Security still applies; admin reads go through server code that checks the role first.
- Every admin action is logged (who, what, when) in an `admin_log` table.

## Design
Same design preset as the product, denser: tables on desktop, cards on phone. Empty, loading and error states (ux-states).

## Done when
The person logs in and sees real numbers; a normal test account gets "not allowed" on every admin page and action (add this to the Playwright tests).
