# 03 - Vercel (put your site online)

## Why you need it
Vercel puts your app on the internet so anyone can open it with a link. Each time your code changes, it updates the site for you.

## Time
About 20 minutes.

## Cost
A free Hobby plan exists, but it is for personal, non-commercial use. When you charge customers or the site is a business, you need a paid plan (or another host). Check https://vercel.com/pricing and the current terms before you launch.

## Steps

### A. Sign up
1. Go to https://vercel.com/signup.
2. Choose Continue with GitHub and approve the access.
3. If asked, choose the Hobby plan while you are only learning or testing.

### B. Import your repository
1. On the Vercel dashboard, click Add New, then Project.
2. Find your GitHub repository in the list. If it is missing, click the option to adjust GitHub permissions and allow Vercel to see it.
3. Click Import next to it.
4. Leave the detected settings as they are, unless your AI told you to change them.

### C. Add environment variables
Environment variables are secret settings your app reads, like the values in .env.local. The online site cannot see your computer, so you copy them here.
1. On the import screen, open Environment Variables.
2. Add each name and value from your .env.local file, one by one. Use your own file, not the chat.
3. Never share these values with the AI in chat.

### D. Deploy
1. Click Deploy and wait for the build.
2. When it finishes, click the link Vercel shows to open your site.

### E. Preview vs production
- **Production**: the real public version, from your main branch.
- **Preview**: a test version made for each change on another branch, with its own link. Use it to check a change before it goes live.

### F. Go back if something breaks
1. Open your project, then the production deployment tile on the overview page.
2. Click Instant Rollback.
3. Choose the earlier deployment that worked, click Continue, then Confirm Rollback.
4. Note: on the Hobby plan you can only go back to the previous deployment. After a rollback, new pushes do not go live until you promote a deployment (the Manage button on the same tile).

### G. If env variables change
Changing a variable does not change a live site. Ask the AI to redeploy, or redeploy from the Deployments tab.

## Done when
You open your Vercel link and see your app online.

## Then tell your AI:
`My project is deployed on Vercel and the site opens. Add the Vercel address to Supabase redirect URLs and check that login works online.`
