# Meldo — Deploy to Vercel in 10 minutes

## What this is
A production-ready Next.js app for meldo.net. Includes:
- Full landing page (hero, stats, who it's for, how it works, dual model)
- Waitlist signup form with 3 user types (Nurse, Hospital, Agency)
- API route that emails YOU every signup + sends a confirmation to the user

---

## Step 1 — Get your Resend API key (free, 2 min)

1. Go to [resend.com](https://resend.com) → Sign up for free
2. Create a new API key → copy it
3. (Optional but recommended) Add your domain `meldo.net` under **Domains** in Resend — this lets emails send from `hello@meldo.net`. Until then, use `onboarding@resend.dev`.

---

## Step 2 — Deploy to Vercel (free, 3 min)

### Option A: GitHub → Vercel (recommended)
1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. In **Environment Variables**, add:
   ```
   RESEND_API_KEY = re_your_key_here
   NOTIFY_EMAIL   = fev20@icloud.com
   FROM_EMAIL     = hello@meldo.net  (or onboarding@resend.dev until domain is verified)
   ```
4. Click **Deploy** — done in ~60 seconds

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel
# Follow the prompts, then add env vars in the Vercel dashboard
```

---

## Step 3 — Point meldo.net to Vercel

In Vercel: Project → Settings → Domains → Add `meldo.net`
Vercel will give you DNS records — add them to your domain registrar.
Usually live within 5–60 minutes.

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill in your env vars
cp .env.local.example .env.local
# Edit .env.local with your Resend API key

# 3. Run locally
npm run dev
# Open http://localhost:3000
```

---

## Where signups go

Every waitlist signup:
1. **Emails you** at fev20@icloud.com with the person's name, email, role, and details
2. **Emails them** a confirmation with your Meldo branding

All your signups land in your inbox. When you're ready to export them or add a database, that's the next step.

---

## Next steps (after launch)

- [ ] Add Supabase for a proper signups database
- [ ] Build the worker onboarding flow (auth + profile creation)
- [ ] Build the employer signup + job posting flow
- [ ] Add analytics (Vercel Analytics or Plausible)
