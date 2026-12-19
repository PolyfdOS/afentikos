---
name: safety-check
description: Check the MVP for the safety holes that hurt real users and businesses - secrets, database access, trusted input, payments, personal data - and fix them. Use before real users, before taking money, and after big changes.
---
# Safety check

Go through every item. Write a table in LOG.md: item, pass or fail, fix. Fix failures one at a time, commit each fix.

1. **Secrets:** no secret in code or git (`git log -p | grep -iE "secret|service_role|sk_|password"` finds nothing real). `.env*` in .gitignore. Only `NEXT_PUBLIC_` values reach the browser, and none of them is secret.
2. **Row Level Security:** on for every table (`select tablename, rowsecurity from pg_tables where schemaname='public'`), with policies. User A cannot read or change user B's data, tested.
3. **Pages protected on the server:** logged-out visitors cannot open app pages or call app actions.
4. **Server validation:** every form and API input checked on the server (type, range, length). Quantities and amounts cannot be 0, negative or huge.
5. **Text shows as text:** try `<img src=x onerror="alert('hacked')">` in every text field. It must show as plain text.
6. **Prices and payment status decided on the server:** the browser sends only product ids and quantities; paid status changes only from a verified payment webhook or a manual admin action.
7. **Admin actions:** only an admin role can do them, checked on the server.
8. **Abuse:** sign-up and forms have basic protection (Supabase Auth rate limits, email confirmation on, a captcha if spam appears).
9. **Personal data:** collect only what is needed; privacy page says what, why, where, and how to ask for deletion; a way to delete an account exists.
10. **Dependencies:** `npm audit` has no high or critical issue left unexplained.
11. **Errors:** no stack traces or database errors shown to users; friendly message instead.
12. **Backups:** know how to restore the database (Supabase backups depend on the plan; check) and the code (git).

End with "Safety check: X of 12 pass." Do not move on until 12 of 12.
