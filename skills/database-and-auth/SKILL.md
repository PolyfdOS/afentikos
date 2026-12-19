---
name: database-and-auth
description: Add login and database tables to the Supabase app safely - migrations, Row Level Security on every table, and server-side checks. Use for the sign-up/log-in step and for every step that stores data.
---
# Database and login

The starter already has: email/password sign-up and login, a protected /app area, a `profiles` table with RLS, and `supabase/migrations/0002_example_items.sql` showing the owner-only pattern. Copy that pattern for every new table.

## Login
- Use Supabase Auth: email + password, or email magic link (simplest for users). Add phone/Google later if users ask.
- Pages: sign up, log in, log out, forgot password. Protect app pages on the server (middleware or server components check the session); a logged-out user is sent to log in.
- Keep a `profiles` table linked to `auth.users` for name and plan.

## Tables
- Every change is a new file in `supabase/migrations/` (create with `supabase migration new <name>`), applied with the CLI. Never change the live database by hand.
- Every table that holds user data has an `owner_id` (or `user_id`) column referencing `auth.users`.
- **Turn on Row Level Security on every table in the same migration that creates it**, with policies such as: a user can select, insert, update and delete only rows where `owner_id = auth.uid()`.
- Add constraints in the database too: `not null`, `check (amount > 0)`, max text length. The database is the last line of defence.

## Prove isolation (required)
Create 2 test users, A and B. Log in as A, add data. Log in as B: B must see none of A's data, and must not be able to change it even by calling the API directly. Write the result in LOG.md.

## Explain to the person (only if useful, never as a question)
In plain words: "Each shop owner only sees their own customers, the database itself enforces it, not just the screen."
