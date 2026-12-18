# HANDCRAFTS — Art Made With Love.

A modern, full-stack **Handmade Crafts E-Commerce Marketplace** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **GSAP**, **Framer Motion**, **Lenis**, **Supabase (PostgreSQL, Auth, Storage, RLS)**, and **Razorpay Test Mode**.

---

## Features & Storefront Pages

- **Earthy Luxury Visual System**: Warm Ivory (`#F8F4EC`), Soft Beige (`#EDE4D7`), Terracotta (`#B66B4D`), Olive Green (`#737B55`), Chocolate Brown (`#382C25`), and Cream White (`#FFFDF8`) with editorial serif (`Cormorant Garamond`) and modern sans-serif (`Plus Jakarta Sans`) typography.
- **Animations**: GSAP cinematic hero zoom & word-by-word reveal, scroll mask reveals, Lenis smooth scroll (respecting `prefers-reduced-motion`), Framer Motion page transitions, cart drawer, quick-view modal, hover image swaps, and marquee ticker.
- **12 Complete Storefront Pages**:
  1. Home (`/`)
  2. Shop All (`/shop`) with search, category, price slider, stock, sort & Load More
  3. Product Details (`/products/[slug]`) with click-to-zoom, variants, personalisation, reviews & related items
  4. 12 Craft Categories (`/categories` & `/categories/[slug]`)
  5. Watch & Shop (`/watch-and-shop`) vertical reel experience with play/pause & direct product shopping
  6. Our Story (`/our-story`)
  7. Meet Our Artisans (`/artisans`)
  8. Personalised Gifts (`/personalised-gifts`)
  9. Wishlist (`/wishlist`)
  10. Cart (`/cart`) & Checkout (`/checkout`) with Razorpay server-verified payments
  11. Customer Account (`/account`) with registration, sign-in, forgot password, profile, addresses & order tracking
  12. Contact & Support (`/contact`) with FAQ, shipping/return policies & WhatsApp concierge
- **Secure Admin Studio (`/admin`)**: Role-gated via `admin_users` table & Supabase Auth for managing products, inventory, categories, orders, customers, coupons, reviews, artisans, banners, reels, and gift enquiries.

---

## Quick Local Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

> **Demonstration Note**: Without `.env.local` credentials, the storefront runs in read-only demonstration catalog mode so you can explore every page, filter, cart, and wishlist locally. Live authentication, database writes, admin controls, and Razorpay test payments require configuring `.env.local` per `ENVIRONMENT_SETUP.md` and `DATABASE_SETUP.md`.

---

## Documentation

- [DATABASE_SETUP.md](./DATABASE_SETUP.md) — Supabase PostgreSQL tables, RLS policies, storage buckets & seed data
- [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) — Environment variables for Supabase & Razorpay Test Mode
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) — Beginner-friendly manual GitHub & Vercel deployment guide
