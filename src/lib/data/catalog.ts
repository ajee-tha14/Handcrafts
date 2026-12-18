import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  DEMO_ARTISAN_STORIES,
  DEMO_ARTISANS,
  DEMO_BANNERS,
  DEMO_CATEGORIES,
  DEMO_COUPONS,
  DEMO_PRODUCTS,
  DEMO_REVIEWS,
  DEMO_VIDEOS,
} from '@/lib/data/demo-catalog';
import type {
  Artisan,
  ArtisanStory,
  Category,
  Coupon,
  HomepageBanner,
  Product,
  Review,
  VideoReel,
} from '@/types/ecommerce';

export interface ProductFilterOptions {
  search?: string;
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sort?: 'featured' | 'price_asc' | 'price_desc' | 'popular' | 'newest';
  featuredOnly?: boolean;
  bestsellerOnly?: boolean;
  trendingOnly?: boolean;
  newArrivalOnly?: boolean;
  personalisableOnly?: boolean;
}

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });
      if (!error && data && data.length > 0) {
        return data as Category[];
      }
    }
  } catch {
    // Fall back to demonstration catalog when Supabase is not configured yet
  }
  return DEMO_CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getArtisans(): Promise<Artisan[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('artisans')
        .select('*')
        .order('years_experience', { ascending: false });
      if (!error && data && data.length > 0) {
        return data as Artisan[];
      }
    }
  } catch {
    // Fallback
  }
  return DEMO_ARTISANS;
}

export async function getArtisanStories(): Promise<(ArtisanStory & { artisan?: Artisan })[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('artisan_stories')
        .select('*, artisan:artisans(*)')
        .order('published_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data as (ArtisanStory & { artisan?: Artisan })[];
      }
    }
  } catch {
    // Fallback
  }
  const artisanMap = Object.fromEntries(DEMO_ARTISANS.map((a) => [a.id, a]));
  return DEMO_ARTISAN_STORIES.map((s) => ({
    ...s,
    artisan: artisanMap[s.artisan_id],
  }));
}

export async function getProducts(filters: ProductFilterOptions = {}): Promise<Product[]> {
  let products: Product[] = [];

  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('products')
        .select(
          `
          *,
          category:categories(*),
          artisan:artisans(*),
          images:product_images(*),
          variants:product_variants(*)
        `
        )
        .in('status', ['active', 'out_of_stock']);

      if (!error && data && data.length > 0) {
        products = (data as Product[]).map((p) => ({
          ...p,
          images: [...(p.images ?? [])].sort((a, b) => a.sort_order - b.sort_order),
          variants: p.variants ?? [],
        }));
      }
    }
  } catch {
    // Fallback
  }

  if (products.length === 0) {
    products = [...DEMO_PRODUCTS];
  }

  // Apply deterministic client/server filters
  if (filters.categorySlug && filters.categorySlug !== 'all') {
    products = products.filter((p) => p.category?.slug === filters.categorySlug);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase().trim();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q) ||
        (p.category?.name.toLowerCase().includes(q) ?? false)
    );
  }
  if (typeof filters.minPrice === 'number') {
    products = products.filter((p) => (p.discount_price_inr ?? p.price_inr) >= filters.minPrice!);
  }
  if (typeof filters.maxPrice === 'number') {
    products = products.filter((p) => (p.discount_price_inr ?? p.price_inr) <= filters.maxPrice!);
  }
  if (filters.inStockOnly) {
    products = products.filter((p) => p.stock_quantity > 0 && p.status === 'active');
  }
  if (filters.featuredOnly) products = products.filter((p) => p.is_featured);
  if (filters.bestsellerOnly) products = products.filter((p) => p.is_bestseller);
  if (filters.trendingOnly) products = products.filter((p) => p.is_trending);
  if (filters.newArrivalOnly) products = products.filter((p) => p.is_new_arrival);
  if (filters.personalisableOnly) products = products.filter((p) => p.is_personalisable);

  const effectivePrice = (p: Product) => p.discount_price_inr ?? p.price_inr;

  switch (filters.sort) {
    case 'price_asc':
      products.sort((a, b) => effectivePrice(a) - effectivePrice(b));
      break;
    case 'price_desc':
      products.sort((a, b) => effectivePrice(b) - effectivePrice(a));
      break;
    case 'popular':
      products.sort((a, b) => b.popularity_score - a.popularity_score);
      break;
    case 'newest':
      products.sort(
        (a, b) =>
          new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime()
      );
      break;
    default:
      products.sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || b.popularity_score - a.popularity_score);
  }

  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(productId: string, categoryId: string): Promise<Product[]> {
  const all = await getProducts();
  const sameCategory = all.filter((p) => p.id !== productId && p.category_id === categoryId);
  const others = all.filter((p) => p.id !== productId && p.category_id !== categoryId);
  return [...sameCategory, ...others].slice(0, 4);
}

export async function getProductReviews(productId: string): Promise<Review[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', productId)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data as Review[];
      }
    }
  } catch {
    // Fallback
  }
  return DEMO_REVIEWS.filter((r) => r.product_id === productId);
}

export async function getVideoReels(): Promise<VideoReel[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('videos')
        .select(
          `
          *,
          artisan:artisans(*),
          video_products(product:products(*, images:product_images(*), category:categories(*), variants:product_variants(*)))
        `
        )
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((v: Record<string, unknown>) => ({
          ...(v as unknown as VideoReel),
          products: ((v.video_products as Array<{ product: Product }>) ?? [])
            .map((vp) => vp.product)
            .filter(Boolean),
        }));
      }
    }
  } catch {
    // Fallback
  }
  return DEMO_VIDEOS;
}

export async function getHomepageBanners(): Promise<HomepageBanner[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('homepage_banners')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (!error && data && data.length > 0) {
        return data as HomepageBanner[];
      }
    }
  } catch {
    // Fallback
  }
  return DEMO_BANNERS;
}

export async function getActiveCoupons(): Promise<Coupon[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('coupons')
        .select('*')
        .eq('is_active', true);
      if (!error && data && data.length > 0) {
        return data as Coupon[];
      }
    }
  } catch {
    // Fallback
  }
  return DEMO_COUPONS;
}
