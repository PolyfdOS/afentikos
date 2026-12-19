---
name: client-project
description: Build and sell a custom app for a business client - discovery, quote, contract, milestones, handover and maintenance. Use when the person is building for a paying client rather than their own product.
---
# Client project

## Discovery
Run idea-to-brief with the client as the user. Write the scope in BRIEF.md and the out-of-scope list. Get the client's written OK on it.

## Quote (templates/QUOTE.md)
- Scope as features from PLAN.md, a timeline in weeks, a fixed price (beginners should avoid hourly).
- Payment by milestones, for example a deposit before starting, a part at a demo, the rest at handover.
- What is included after delivery (for example 30 days of bug fixes), and a monthly maintenance option.
- Running costs (hosting, database, domain, email) are the client's, in accounts in the client's name.

## Contract
A short written agreement: scope, price, milestones, timeline, who owns the code after final payment, confidentiality, how changes are priced. The AI can draft it; the person adapts it and, for bigger amounts, has it reviewed.

## Build
Same path: plan, setup (with the client's own Supabase and Vercel accounts, or transfer them at handover), build-step, safety, tests. Show the client a preview link at each milestone.

## Handover
Transfer the GitHub repository, Vercel and Supabase projects and the domain to the client. Give a one-page guide (how to log in, change content, who to call). Remove your own access if agreed. Record the date and the final payment in LOG.md.
