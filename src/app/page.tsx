import {
  getArtisans,
  getCategories,
  getHomepageBanners,
  getProducts,
  getVideoReels,
} from '@/lib/data/catalog';
import { HeroSection } from '@/components/store/HeroSection';
import { MarqueeBanner } from '@/components/store/MarqueeBanner';
import { HomeEditorialSections } from '@/components/store/HomeEditorialSections';

export default async function HomePage() {
  const [categories, allProducts, artisans, videos, banners] = await Promise.all([
    getCategories(),
    getProducts(),
    getArtisans(),
    getVideoReels(),
    getHomepageBanners(),
  ]);

  const heroBanner = banners.find((b) => b.placement === 'hero');
  const trending = allProducts.filter((p) => p.is_trending);
  const bestsellers = allProducts.filter((p) => p.is_bestseller);
  const newArrivals = allProducts.filter((p) => p.is_new_arrival);

  return (
    <div>
      <HeroSection
        title={heroBanner?.title || 'Every Piece Has a Story.'}
        subtitle={heroBanner?.subtitle || 'Discover beautiful handmade creations'}
        imageUrl={heroBanner?.image_url || '/images/hero-atelier.jpg'}
      />
      <MarqueeBanner />
      <HomeEditorialSections
        categories={categories}
        trending={trending.length ? trending : allProducts.slice(0, 4)}
        bestsellers={bestsellers.length ? bestsellers : allProducts.slice(2, 6)}
        newArrivals={newArrivals.length ? newArrivals : allProducts.slice(4, 8)}
        artisans={artisans}
        videos={videos}
      />
    </div>
  );
}
