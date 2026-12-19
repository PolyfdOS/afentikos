# 06 - Getting paid

## Why you need it
If your MVP sells something, you need a way to receive money. The right choice depends on you being in Morocco and on whether you have a registered business.

## Time
Manual route: 1 hour. Other routes: days to weeks, because of account approval.

## Cost
Each provider charges its own fees and changes them. Read the official pricing page of the provider before you choose. We do not quote any fee here.

## Steps

### Route 1: Manual first (best for a first MVP)
Customers pay by bank transfer or cash. You mark them as paid.
1. Show a clear message in the app: how to pay and where to send proof.
2. Ask your AI to add a simple admin page where only you can switch a user to the paid plan.
3. Check each payment in your own bank account before you switch the plan.
4. Keep a list of who paid, when and how much.
This lets you test if people really want to pay, with no gateway.

### Route 2: Merchant of record
A merchant of record is a company that sells your product on your behalf, collects taxes and pays you out.
1. Candidates: Paddle (https://www.paddle.com). Check on the official site today whether sellers and payouts in Morocco are supported. Paddle's page says it works with software businesses worldwide except the countries on its unsupported list, and that it may ask for more information. Contact their support to confirm for Morocco.
2. Lemon Squeezy: its own documentation currently says it no longer accepts new sign-ups and will shut down on 31 March 2027. Do not start with it. Check its official site for the latest.
3. Read their rules on what you can sell, and what documents they ask for.
4. Do not assume support. If the official site does not confirm Morocco, ask their support in writing and keep the answer.

### Route 3: Moroccan local solutions
- A card gateway through a bank, for example CMI.
- Platforms such as YouCan Pay.
These usually need a registered business (see guide 07), a bank account and some paperwork. Contact them or visit their official sites to learn the steps, delay and costs.

### Test mode before live
Every serious provider has a test mode with fake cards.
1. Ask your AI to build with test keys first.
2. Make a fake payment and check that the plan changes in your app.
3. Only then, with the provider's approval, switch to live keys.
4. Keys go only into .env.local and Vercel, never into the chat.

## Done when
You can complete a test payment (or a manual payment) and see the user's plan change in your app.

## Then tell your AI:
`I chose payment route [manual / merchant of record / local]. Build it in test mode only, and tell me which secret names to put in .env.local.`
