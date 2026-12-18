# Manual Deployment Guide — HANDCRAFTS (GitHub + Vercel)

Follow this step-by-step guide when you are ready to deploy HANDCRAFTS manually.

---

## 1. Create a Vercel Account

1. Open [vercel.com](https://vercel.com/) in your browser.
2. Click **Sign Up** and choose **Continue with GitHub**.
3. Authorize Vercel to access your GitHub account.

## 2. Prepare GitHub Repository

1. Sign in to [github.com](https://github.com/).
2. Click **+** (top right) → **New repository**.
3. Name it `Handcrafts` (or `handcrafts`), set visibility to Public or Private, and **do not** initialize with a README (your local project already has one).

## 3. Push the Project Manually

Open PowerShell or Terminal inside `c:\Users\Admin\OneDrive\Documents\Handcarfts\handcrafts`:

```bash
git init
git add .
git commit -m "Build complete HANDCRAFTS e-commerce platform"
git branch -M main
git remote add origin https://github.com/ajee-tha14/Handcrafts.git
git push -u origin main
```

Verify `.env.local` is **not** listed in `git status` (it is ignored by `.gitignore`).

## 4. Import GitHub Repository into Vercel

1. In your Vercel Dashboard, click **Add New...** → **Project**.
2. Under **Import Git Repository**, locate `Handcrafts` and click **Import**.

## 5. Configure Next.js Settings

1. **Framework Preset**: Vercel automatically detects **Next.js**.
2. **Root Directory**: Leave as `./` (since `package.json` is at the repository root).
3. **Build Command**: `npm run build` (default).
4. **Install Command**: `npm install` (default).

## 6. Add Environment Variables

Expand the **Environment Variables** section before clicking Deploy and add every variable from `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `NEXT_PUBLIC_SITE_URL` (set to your Vercel domain, e.g. `https://handcrafts.vercel.app`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_SUPPORT_EMAIL`

## 7. Configure Supabase for Production

1. Open your Supabase Project → **Authentication** → **URL Configuration**.
2. Set **Site URL** to `https://your-vercel-app.vercel.app`.
3. Under **Redirect URLs**, add `https://your-vercel-app.vercel.app/**`.
4. Confirm you have run `001_initial_schema.sql`, `002_rls_policies.sql`, and `003_seed_data.sql` in the SQL Editor.

## 8. Configure Razorpay

1. Open [dashboard.razorpay.com](https://dashboard.razorpay.com/).
2. Keep the toggle in **Test Mode** while testing (`rzp_test_...`).
3. When ready for real customer orders, complete Razorpay KYC, switch to **Live Mode**, generate live API keys, and update `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in Vercel → **Settings** → **Environment Variables**, then redeploy.

## 9. Deploy Manually

Click **Deploy** in Vercel and wait 1–3 minutes for the build to complete.

## 10. Verify the Live Website

1. Visit your live Vercel URL and browse `/`, `/shop`, `/categories`, `/watch-and-shop`, `/artisans`, and `/our-story`.
2. Test user registration on `/account` and verify profile & address saving.
3. Add yourself to `admin_users` in Supabase and verify `/admin`.
4. Complete a Razorpay **Test Mode** order on `/checkout` using Razorpay's test UPI (`success@razorpay`) or test card and confirm the order appears in `/account` and `/admin`.

## 11. Fixing Common Deployment Errors

- **`Invalid Supabase URL` / Auth fails**: Double-check `NEXT_PUBLIC_SUPABASE_URL` has `https://` and no trailing slash, and verify Redirect URLs in Supabase Auth settings.
- **Razorpay modal does not open**: Ensure `NEXT_PUBLIC_RAZORPAY_KEY_ID` starts with `rzp_test_` (or `rzp_live_`) and redeploy after adding environment variables.
- **`403 Forbidden` on `/admin`**: Confirm your signed-in user's UUID is inserted into `public.admin_users`.
- **Images fail to load**: Ensure `public/images/` was committed and pushed to GitHub.
