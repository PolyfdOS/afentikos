---
name: landing-page
description: Write and design a landing page that explains the product in 5 seconds and turns visitors into sign-ups or buyers. Use for the waitlist page, the public homepage, and pricing.
---
# Landing page

## Sections, in order
1. Hero: headline = the outcome for the user (not the feature), one-line subheadline, primary button ("Book your first client free"), a product screenshot or phone mockup.
2. Social proof or problem: a real quote from validation, or "3 barbers lose 150 MAD a week to missed bookings".
3. How it works: 3 steps with icons.
4. Benefits: 3 to 6, each a short title and one line.
5. Pricing: one or two plans in MAD, what is included, free trial or free tier, refund line.
6. FAQ: 4 to 6 real objections (price, data safety, cancel anytime, works on phone).
7. Final call to action. Footer: terms, privacy, contact, social links.

## Copy rules
Their customer's words (from VALIDATION.md). Short sentences. Specific numbers when true. No buzzwords. Language of the target user (French, Arabic, English; offer two languages only if they ask).

## Technical (you decide)
Content lives in `src/config/site.ts` so it is easy to change. Good title and description meta, Open Graph image, fast images (next/image), works without JavaScript for reading. Waitlist form stores in Supabase with RLS and shows a thank-you state.
Run pretty-ui before showing.
