-- HANDCRAFTS Row Level Security (RLS) Policies & Storage Setup
-- Run after 001_initial_schema.sql

-- Helper function to check if current user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Enable RLS on every table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artisans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artisan_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_custom_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- PROFILES: Own profile or admin
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "profiles_insert_own" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = id OR public.is_admin());

-- ADMIN_USERS: Only admins can read/manage
CREATE POLICY "admin_users_select_self_or_admin" ON public.admin_users
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "admin_users_admin_all" ON public.admin_users
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- PUBLIC STOREFRONT CATALOG (Public read, Admin write)
CREATE POLICY "categories_public_read" ON public.categories
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "categories_admin_write" ON public.categories
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "artisans_public_read" ON public.artisans
  FOR SELECT USING (TRUE);
CREATE POLICY "artisans_admin_write" ON public.artisans
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "artisan_stories_public_read" ON public.artisan_stories
  FOR SELECT USING (TRUE);
CREATE POLICY "artisan_stories_admin_write" ON public.artisan_stories
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "products_public_read" ON public.products
  FOR SELECT USING (status = 'active' OR status = 'out_of_stock' OR public.is_admin());
CREATE POLICY "products_admin_write" ON public.products
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "product_images_public_read" ON public.product_images
  FOR SELECT USING (TRUE);
CREATE POLICY "product_images_admin_write" ON public.product_images
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "product_variants_public_read" ON public.product_variants
  FOR SELECT USING (TRUE);
CREATE POLICY "product_variants_admin_write" ON public.product_variants
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "videos_public_read" ON public.videos
  FOR SELECT USING (TRUE);
CREATE POLICY "videos_admin_write" ON public.videos
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "video_products_public_read" ON public.video_products
  FOR SELECT USING (TRUE);
CREATE POLICY "video_products_admin_write" ON public.video_products
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "homepage_banners_public_read" ON public.homepage_banners
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "homepage_banners_admin_write" ON public.homepage_banners
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- COUPONS: Public can read active coupons for validation; admin manages
CREATE POLICY "coupons_public_read_active" ON public.coupons
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "coupons_admin_write" ON public.coupons
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- WISHLISTS & WISHLIST_ITEMS: Strict user ownership
CREATE POLICY "wishlists_own" ON public.wishlists
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "wishlist_items_own" ON public.wishlist_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.wishlists w
      WHERE w.id = wishlist_id AND w.user_id = auth.uid()
    )
  ) WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.wishlists w
      WHERE w.id = wishlist_id AND w.user_id = auth.uid()
    )
  );

-- CARTS & CART_ITEMS: Strict user ownership
CREATE POLICY "carts_own" ON public.carts
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "cart_items_own" ON public.cart_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.carts c
      WHERE c.id = cart_id AND c.user_id = auth.uid()
    )
  ) WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.carts c
      WHERE c.id = cart_id AND c.user_id = auth.uid()
    )
  );

-- ADDRESSES: Strict user ownership
CREATE POLICY "addresses_own" ON public.addresses
  FOR ALL USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- ORDERS, ORDER_ITEMS, PAYMENTS: Customer sees own; Admin manages all
CREATE POLICY "orders_select_own_or_admin" ON public.orders
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "orders_insert_own" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "orders_admin_update" ON public.orders
  FOR UPDATE USING (public.is_admin());

CREATE POLICY "order_items_select_own_or_admin" ON public.order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.is_admin())
    )
  );
CREATE POLICY "order_items_insert_via_order" ON public.order_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND (o.user_id = auth.uid() OR o.user_id IS NULL)
    )
  );

CREATE POLICY "payments_select_own_or_admin" ON public.payments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.is_admin())
    )
  );
CREATE POLICY "payments_admin_write" ON public.payments
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- REVIEWS: Public read approved; authenticated users can insert own; admin moderates
CREATE POLICY "reviews_public_read" ON public.reviews
  FOR SELECT USING (is_approved = TRUE OR public.is_admin());
CREATE POLICY "reviews_auth_insert" ON public.reviews
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "reviews_admin_manage" ON public.reviews
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- GIFT CUSTOM REQUESTS: Anyone can submit; user sees own; admin sees & updates all
CREATE POLICY "gift_requests_insert_any" ON public.gift_custom_requests
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "gift_requests_select_own_or_admin" ON public.gift_custom_requests
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "gift_requests_admin_update" ON public.gift_custom_requests
  FOR UPDATE USING (public.is_admin());

-- NEWSLETTER: Anyone can subscribe; admin reads/manages
CREATE POLICY "newsletter_insert_any" ON public.newsletter_subscribers
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "newsletter_admin_read" ON public.newsletter_subscribers
  FOR SELECT USING (public.is_admin());

-- CONTACT MESSAGES: Anyone can submit; admin reads/manages
CREATE POLICY "contact_insert_any" ON public.contact_messages
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "contact_admin_manage" ON public.contact_messages
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- STORAGE BUCKETS (Product images, artisan avatars, craft videos)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('product-images', 'product-images', TRUE),
  ('artisan-media', 'artisan-media', TRUE),
  ('craft-videos', 'craft-videos', TRUE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "storage_public_read" ON storage.objects
  FOR SELECT USING (bucket_id IN ('product-images', 'artisan-media', 'craft-videos'));

CREATE POLICY "storage_admin_write" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id IN ('product-images', 'artisan-media', 'craft-videos') AND public.is_admin()
  );

CREATE POLICY "storage_admin_delete" ON storage.objects
  FOR DELETE USING (
    bucket_id IN ('product-images', 'artisan-media', 'craft-videos') AND public.is_admin()
  );
