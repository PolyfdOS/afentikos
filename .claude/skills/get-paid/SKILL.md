---
name: get-paid
description: Choose and set up how a Moroccan founder gets paid - manual first, merchant-of-record platforms, or local Moroccan options - safely, with server-side payment status. Use when the person is ready to charge.
---
# Get paid

Help the person choose. Start with the simplest that works; move up when volume justifies it.

## Option A: manual first (fastest to the first sale)
Customer pays by bank transfer, cash or mobile wallet, or cash on delivery for physical goods. The person confirms the payment and an admin page (admin role only) switches the customer's plan to paid, with the date. Good for the first 10 to 50 customers.

## Option B: merchant of record (international cards, subscriptions)
A merchant-of-record platform such as Paddle sells on the person's behalf and handles sales tax and invoices. Before any setup, the person must confirm with the platform (its site or support) that it accepts sellers and payouts in Morocco today, and what fees apply. Never assume. Do not start new projects on Lemon Squeezy: its docs showed (December 2026) that it no longer accepts new sign-ups and is shutting down; check guides/<lang>/06-payments.md.
Setup: checkout link or overlay -> the platform calls your webhook -> your server verifies the webhook signature (secret in env vars) -> only then mark the user as paid. Test mode first, one full test purchase, then live.

## Option C: local Moroccan payments
A Moroccan card gateway (for example CMI through a bank, or Moroccan payment platforms such as YouCan Pay) for card payments in MAD. These usually need a registered business (auto-entrepreneur or company) and a bank contract. The person checks requirements with the provider and their bank.

## Rules for every option
- Prices and paid status live on the server. The browser never decides.
- Every payment and plan change is logged (who, what, when).
- Give the customer a receipt or invoice; keep records for tax.
- Refund and cancellation policy written on the pricing page.
- No live charging before the legal basics (legal-morocco) and a successful test purchase.

## Pricing help
Base the price on validation. One simple plan (or two) at launch. A free trial or a free tier with a clear limit. Show the price in MAD for Moroccan customers.
