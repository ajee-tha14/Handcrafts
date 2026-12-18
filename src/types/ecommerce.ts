export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  banner_image_url: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}

export interface Artisan {
  id: string;
  name: string;
  slug: string;
  speciality: string;
  location: string;
  bio: string;
  avatar_url: string;
  cover_image_url: string;
  years_experience: number;
  is_featured: boolean;
}

export interface ArtisanStory {
  id: string;
  artisan_id: string;
  title: string;
  story_excerpt: string;
  story_body: string;
  quote?: string | null;
  media_url: string;
  published_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text: string;
  is_primary: boolean;
  sort_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  variant_name: string;
  color_name: string;
  color_hex: string;
  size_label: string;
  price_delta_inr: number;
  stock_quantity: number;
  sku?: string | null;
}

export interface Product {
  id: string;
  category_id: string;
  artisan_id?: string | null;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  price_inr: number;
  discount_price_inr?: number | null;
  materials: string;
  dimensions: string;
  care_instructions: string;
  stock_quantity: number;
  status: 'active' | 'draft' | 'out_of_stock' | 'archived';
  is_featured: boolean;
  is_bestseller: boolean;
  is_trending: boolean;
  is_new_arrival: boolean;
  is_personalisable: boolean;
  popularity_score: number;
  delivery_estimate: string;
  created_at?: string;
  category?: Category;
  artisan?: Artisan;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface VideoReel {
  id: string;
  title: string;
  slug: string;
  caption: string;
  artisan_id?: string | null;
  artisan?: Artisan;
  video_url: string;
  thumbnail_url: string;
  category_tag: string;
  duration_seconds: number;
  is_featured: boolean;
  sort_order: number;
  products: Product[];
}

export interface Review {
  id: string;
  product_id: string;
  user_id?: string | null;
  reviewer_name: string;
  rating: number;
  title: string;
  comment: string;
  is_approved: boolean;
  is_demo: boolean;
  created_at: string;
}

export interface CartItem {
  id: string;
  product: Product;
  variant?: ProductVariant | null;
  quantity: number;
  personalisation_note?: string;
}

export interface Address {
  id: string;
  user_id?: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
}

export interface OrderItem {
  id: string;
  product_id?: string | null;
  variant_id?: string | null;
  product_name: string;
  variant_label?: string;
  unit_price_inr: number;
  quantity: number;
  personalisation_note?: string;
  image_url?: string;
}

export interface Order {
  id: string;
  order_number: string;
  user_id?: string | null;
  customer_email: string;
  customer_name: string;
  customer_phone: string;
  shipping_address: Omit<Address, 'id' | 'user_id' | 'is_default'>;
  subtotal_inr: number;
  shipping_inr: number;
  discount_inr: number;
  total_inr: number;
  coupon_code?: string | null;
  order_status:
    | 'pending_payment'
    | 'confirmed'
    | 'crafting'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'refunded';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  tracking_number?: string | null;
  notes?: string | null;
  created_at: string;
  items?: OrderItem[];
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_order_inr: number;
  is_active: boolean;
  expires_at?: string | null;
}

export interface HomepageBanner {
  id: string;
  title: string;
  subtitle: string;
  cta_label: string;
  cta_href: string;
  image_url: string;
  placement: string;
  is_active: boolean;
  sort_order: number;
}

export interface GiftCustomRequest {
  id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  occasion: string;
  base_product_id?: string | null;
  personalisation_text: string;
  gift_wrapping: boolean;
  gift_message: string;
  budget_range?: string;
  status?: string;
  created_at?: string;
}
