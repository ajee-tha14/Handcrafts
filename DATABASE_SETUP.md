# Database Setup Guide — HANDCRAFTS (Supabase PostgreSQL)

HANDCRAFTS uses **Supabase** for PostgreSQL, Authentication, Row Level Security (RLS), and Storage.

## 1. Create a Supabase Project

1. Sign in at [supabase.com](https://supabase.com/) and click **New Project**.
2. Name the project `handcrafts`, choose a strong database password, and select the region closest to India (e.g., `ap-south-1` Mumbai).
3. Wait ~2 minutes for provisioning to finish.

## 2. Run SQL Migrations in Order

Open your Supabase dashboard → **SQL Editor** → **New Query**, and run the three migration files in exact order:

1. `supabase/migrations/001_initial_schema.sql`  
   Creates all 24 relational tables (`profiles`, `admin_users`, `categories`, `artisans`, `artisan_stories`, `products`, `product_images`, `product_variants`, `videos`, `video_products`, `wishlists`, `wishlist_items`, `carts`, `cart_items`, `addresses`, `coupons`, `orders`, `order_items`, `payments`, `reviews`, `gift_custom_requests`, `newsletter_subscribers`, `homepage_banners`, `contact_messages`), triggers, and indexes.
2. `supabase/migrations/002_rls_policies.sql`  
   Enables Row Level Security across every table, configures customer-only private access policies, admin-only write policies via `public.is_admin()`, and creates public storage buckets (`product-images`, `artisan-media`, `craft-videos`).
3. `supabase/migrations/003_seed_data.sql`  
   Seeds all 12 categories, 4 demonstration artisan profiles, 17 demonstration products across categories, 6 Watch & Shop reels, promo coupons (`WELCOME10`, `ARTISAN250`, `FESTIVE15`), homepage banners, and sample reviews.

## 3. Create Your First Administrator User

1. Start the app locally (`npm run dev`), visit `http://localhost:3000/account`, and register your admin email/password.
2. In Supabase Dashboard → **Authentication** → **Users**, copy your user's **UUID**.
3. Run this SQL in the Supabase **SQL Editor**:

```sql
INSERT INTO public.admin_users (user_id, role)
VALUES ('YOUR-USER-UUID-HERE', 'super_admin')
ON CONFLICT (user_id) DO NOTHING;
```

4. Refresh `/account` or visit `/admin` — you now have full access to the HANDCRAFTS Admin Studio.
