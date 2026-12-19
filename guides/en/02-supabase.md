# 02 - Supabase (database and user accounts)

## Why you need it
Supabase stores your app data (users, orders, posts) and handles sign-up and login. Without it, your app forgets everything when you close it.

## Time
About 20 minutes.

## Cost
A free tier exists. Check https://supabase.com/pricing for what it includes and its limits.

## Steps

### A. Sign up and create a project
1. Go to https://supabase.com and click Sign in, then Continue with GitHub. Approve the access.
2. Create an organization if Supabase asks. Give it any name, for example your name. Choose the personal or free option if offered.
3. Click New project.
4. Enter a project name.
5. Enter a database password. Use the password generator button if there is one.
6. Save this password in a password manager now. Never paste it in a chat, and never send it to your AI.
7. Choose a region close to your users. For Morocco, pick a region in Europe that is close, for example one in Western Europe.
8. Click Create new project and wait a few minutes.

### B. Find the two values your app needs
In your project, look for a Connect button at the top, or the project settings (menu names can change). You need:
- **Project URL**: an address like https://something.supabase.co
- **Public key**: called the publishable key (starts with sb_publishable_) or the anon key on older projects. In the project settings, look for API Keys.

The public key is meant for the browser. It is safe in your app, as long as your database rules (called Row Level Security) are on. Ask your AI to set them up.

### C. The key you must NEVER share
- **Secret key** (starts with sb_secret_) or **service role key** on older projects.
- It can read and change all your data and skips all protection.
- Never put it in the chat, in a screenshot, on GitHub, or in browser code.
- If you pasted it somewhere by mistake: in the same API Keys page, create a new key, switch your app to it, then delete the old one.

### D. Put the values in .env.local
Your AI prepared a file called .env.local in your project. It stays on your computer and is not sent to GitHub.
1. Open the project folder, then open the file .env.local in your editor. (The file may be hidden. Ask the AI to open it for you.)
2. Next to each name, paste the value after the equals sign, with no spaces and no quotes.
3. Save the file.
4. Do NOT paste the values into the chat. Tell the AI only "done".

### E. For later: login redirect settings
When your site is online, login needs to know its address.
1. In Supabase, open Authentication, then URL Configuration.
2. Site URL: your main address (for now http://localhost:3000, later your Vercel or domain address).
3. Redirect URLs: add the addresses where users may come back after login, for example http://localhost:3000/** and your online address followed by /**.
4. Save.

## Done when
Your project shows as active in the Supabase dashboard, and .env.local contains the Project URL and the public key (saved, not shared in chat).

## Then tell your AI:
`I filled in .env.local with the Supabase values myself. Check that the app connects to Supabase without printing any key.`
