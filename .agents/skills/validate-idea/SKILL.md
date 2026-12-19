---
name: validate-idea
description: Test that real people have the problem and would pay before building, with 5 user conversations, a price test and a waitlist landing page. Use after the brief is approved, and before any MVP build.
---
# Validate before you build

Building the wrong thing is the most common way a first product fails. This phase takes a few days and saves weeks.

## 1. Talk to 5 target users (the person does this, you prepare)
Write 6 questions about their past behaviour, not opinions:
- "Tell me about the last time [problem] happened."
- "What did you do? What did it cost you (time, money, stress)?"
- "What have you tried to fix it?"
- "If this was solved, what would change for you?"
Avoid "Would you use my app?" (everyone says yes). The person writes short notes after each talk; you summarise patterns in VALIDATION.md.

## 2. Price test
Offer 2 or 3 prices in conversation ("It costs 49 MAD a month. Would you start now?"). Count real commitments: a deposit, a pre-order, a signed letter, a "call me when it is ready" with a phone number. Compliments do not count.

## 3. Waitlist landing page
Build one page (in the Next.js app once set up, or a single HTML page on Netlify Drop for speed): headline with the problem, 3 benefits, price, a sign-up form (name, phone or email), and a short privacy line saying what is stored and why. Store sign-ups safely (Supabase table with RLS, or a form service). Share it in groups where target users are.

## Gate
In VALIDATION.md: what users said, numbers (talks, sign-ups, commitments), price that worked, what changes in BRIEF.md. Pass = at least 5 talks and either 10 sign-ups or 3 people ready to pay. If not, suggest changing the target user, the problem or the price, or the person writes "I build anyway because...".
