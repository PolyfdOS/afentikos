# 05 - Sending emails with Resend

## Why you need it
Your app may need to send emails: welcome messages, login links, receipts. Resend is a service that sends them for you.

## Time
About 30 minutes, plus waiting for domain checks.

## Cost
A free tier exists. Check https://resend.com/pricing for its limits.

## Steps

### A. Create the account
1. Go to https://resend.com and sign up (email or GitHub).
2. Confirm your email.

### B. Create an API key
An API key is a secret password that lets your app send emails.
1. In the Resend dashboard, open API Keys.
2. Click Create API Key. Give it a name like "my-app". Choose the permission to send emails only, if the option is offered.
3. Copy the key when it is shown. It appears only once.
4. Paste it into your .env.local file, next to the name your AI prepared. Save.
5. Also add it as an environment variable in Vercel (project Settings, then Environment Variables). Then redeploy.
6. Never paste the key into any chat. If you did by mistake, create a new key in Resend, update .env.local and Vercel, then delete the old key.

### C. Verify your domain
To send from you@yourdomain.com, Resend must check that you own the domain.
1. In Resend, open Domains and click Add Domain.
2. Enter your domain or a subdomain such as updates.yourdomain.com (a subdomain is recommended). Choose the region closest to your users.
3. Open the Records tab. Resend shows DNS records.
4. Add these records at your registrar, exactly as shown (see guide 04). If you use Cloudflare, turn off the orange cloud proxy on those records.
5. Wait for the status to become verified. It is often under 15 minutes but can take up to 72 hours. If it does not verify after 72 hours, click Restart verification.

## Done when
Your domain shows as verified in Resend, and a test email from your app arrives in your inbox (check spam too).

## Then tell your AI:
`My Resend key is in .env.local and Vercel, and my domain is verified. Add a test email in the app and tell me how to trigger it.`
