# Environment Variables Setup — HANDCRAFTS

Create a `.env.local` file inside the `handcrafts/` folder (never commit `.env.local` to Git).

```env
# Supabase (Dashboard -> Project Settings -> API)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Razorpay Test Mode (Razorpay Dashboard -> Account & Settings -> API Keys)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_key_secret

# App URL & Concierge Contact
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
NEXT_PUBLIC_SUPPORT_EMAIL=atelier@handcrafts.in
```

## Security Rules

- **Never** prefix `SUPABASE_SERVICE_ROLE_KEY` or `RAZORPAY_KEY_SECRET` with `NEXT_PUBLIC_`.
- Both secrets are used strictly inside Next.js server-side API routes (`/api/payments/razorpay/*` and `/api/admin/*`).
- Always use Razorpay **Test Mode** (`rzp_test_...`) keys during development and verification.
