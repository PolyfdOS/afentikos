# 04 - Your own domain name

## Why you need it
A domain is your site's own address, like yourname.com. It looks serious and is easy to remember. Without one, your address looks like name.vercel.app.

## Time
About 30 minutes, plus waiting time for the internet to update (often minutes, sometimes up to a day).

## Cost
Domains cost money each year, and prices differ by registrar and ending. Check the price on the registrar's site before you buy. Vercel hosting has its own pricing page: https://vercel.com/pricing

## Steps

### A. Choose .ma or .com
- **.com**: works worldwide, easy to buy online, many sellers.
- **.ma**: shows a Moroccan site, good for Moroccan users. It may need documents and a specific registrar. Check the rules on the official registry site (the .ma registry is run by ANRT) before you choose.
If your users are mostly in Morocco, .ma can build trust. If you plan to sell abroad, .com is simpler.

### B. Buy it from a registrar
A registrar is a company that sells domain names.
1. Pick a well known registrar and read reviews. Check it accepts the payment method you have. We do not recommend a specific one here.
2. Search the name you want. Pick a short one without hyphens or numbers.
3. Pay for one year. Turn on auto-renew only if you plan to keep it.
4. Turn on two-factor authentication on the registrar account.

### C. Add it in Vercel
1. In Vercel, open your project, then Settings, then Domains.
2. Type your domain and click Add.
3. Vercel shows the DNS records you need (the settings that point your domain to Vercel). Keep this page open.

### D. Add the DNS records at the registrar
1. At your registrar, find the DNS settings or DNS zone for your domain.
2. Create the records exactly as Vercel shows: type, name and value. Copy and paste them.
3. Save.
4. Back in Vercel, wait until the domain shows as valid. Click Refresh if needed.

### E. Update your login settings
In Supabase, open Authentication, then URL Configuration, and add your new domain (see guide 02).

## Done when
Your own domain opens your app with a lock icon (https) in the browser.

## Then tell your AI:
`My domain is added in Vercel and works. Update the app and the Supabase redirect URLs to use my new domain.`
