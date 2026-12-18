'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Camera,
  Gift,
  HeartHandshake,
  Leaf,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { ProductCard } from '@/components/store/ProductCard';
import { formatINR } from '@/lib/utils';
import type { Artisan, Category, Product, VideoReel } from '@/types/ecommerce';

gsap.registerPlugin(ScrollTrigger);

export function HomeEditorialSections({
  categories,
  trending,
  bestsellers,
  newArrivals,
  artisans,
  videos,
}: {
  categories: Category[];
  trending: Product[];
  bestsellers: Product[];
  newArrivals: Product[];
  artisans: Artisan[];
  videos: VideoReel[];
}) {
  const craftStripRef = useRef<HTMLDivElement>(null);
  const maskSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (maskSectionRef.current) {
        gsap.fromTo(
          '.craft-mask-image',
          { clipPath: 'inset(14% 0% 14% 0%)', scale: 1.08 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: maskSectionRef.current,
              start: 'top 78%',
            },
          }
        );
      }

      if (craftStripRef.current) {
        gsap.fromTo(
          '.story-pillar-card',
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: craftStripRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const galleryItems = [
    {
      image: '/images/cat-pottery.jpg',
      caption: 'Morning sun over Jaipur stoneware',
      href: '/products/aarav-fluted-terracotta-vase',
      tag: 'Aarav Fluted Vase',
    },
    {
      image: '/images/cat-macrame.jpg',
      caption: 'Unbleached cotton arch in a quiet reading nook',
      href: '/products/aranya-arch-macrame-wall-hanging',
      tag: 'Aranya Macramé',
    },
    {
      image: '/images/cat-resin.jpg',
      caption: 'Pressed monsoon flora on travertine',
      href: '/products/vana-pressed-botanical-resin-tray',
      tag: 'Vana Resin Tray',
    },
    {
      image: '/images/cat-decor.jpg',
      caption: 'Hand-pierced brass glow at dusk',
      href: '/products/noor-perforated-brass-lantern',
      tag: 'Noor Brass Lantern',
    },
    {
      image: '/images/cat-candles.jpg',
      caption: 'Sandalwood & vetiver botanical pour',
      href: '/products/sandalwood-vetiver-ceramic-candle',
      tag: 'Ceramic Candle',
    },
    {
      image: '/images/cat-gifts.jpg',
      caption: 'Wax-sealed keepsake hampers',
      href: '/personalised-gifts',
      tag: 'Atelier Gifting',
    },
  ];

  const demoTestimonials = [
    {
      quote:
        'Sample Testimonial: Every curve of the stoneware mug feels grounding during my morning chai ritual. Packaging was completely plastic-free.',
      author: 'Meenakshi R.',
      city: 'Bengaluru',
      piece: 'Speckled Dawn Ceramic Mug Pair',
    },
    {
      quote:
        'Sample Testimonial: The Aranya macramé wall hanging transformed our living room corner. You can genuinely see the hours of hand-knotting.',
      author: 'Kabir & Tara',
      city: 'Mumbai',
      piece: 'Aranya Arch Macramé Wall Hanging',
    },
    {
      quote:
        'Sample Testimonial: Ordered a personalised heirloom hamper for my sister’s housewarming—the wax-sealed calligraphy note made it unforgettable.',
      author: 'Shruti V.',
      city: 'New Delhi',
      piece: 'Atelier Heirloom Gift Hamper',
    },
  ];

  return (
    <>
      {/* 8. SHOP BY CATEGORY (12 Categories) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              Curated Disciplines
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:text-[#B66B4D] transition-colors"
          >
            View All 12 Categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#EDE4D7]"
              >
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#382C25]/85 via-[#382C25]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-editorial text-xl sm:text-2xl font-medium text-[#FFFDF8]">
                    {cat.name}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] uppercase tracking-widest text-[#EDE4D7] group-hover:text-[#B66B4D] transition-colors">
                    Explore <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 9. TRENDING COLLECTIONS */}
      <section className="bg-[#EDE4D7]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#737B55]">
                In Warm Homes Right Now
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
                Trending Collections
              </h2>
            </div>
            <Link
              href="/shop?sort=popular"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:text-[#B66B4D]"
            >
              Shop Trending <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trending.slice(0, 4).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. BEST SELLERS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              Collector Favourites
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop?filter=bestseller"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:text-[#B66B4D]"
          >
            View All Best Sellers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.slice(0, 4).map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* 12. WATCH & SHOP SECTION */}
      <section className="bg-[#382C25] py-16 text-[#FFFDF8] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
                From the Workbench
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-medium sm:text-5xl">
                Watch &amp; Shop
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#EDE4D7]/80">
                Step inside our partner workshops—watch clay thrown, knots tied, and brass
                hammered, then shop the exact creation.
              </p>
            </div>
            <Link
              href="/watch-and-shop"
              className="inline-flex items-center gap-2 rounded-full border border-[#F8F4EC]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:border-[#B66B4D] hover:bg-[#B66B4D] transition-colors"
            >
              Open Full Reels Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
            {videos.map((video) => (
              <HomeWatchReelCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEW ARRIVALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#737B55]">
              Fresh From the Kiln &amp; Loom
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop?sort=newest"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:text-[#B66B4D]"
          >
            Explore New Pieces <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.slice(0, 4).map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* 14. CRAFTSMANSHIP STORYTELLING SECTION */}
      <section ref={maskSectionRef} className="bg-[#EDE4D7]/60 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="craft-mask-image aspect-[16/11] overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/images/story-workshop.jpg"
                alt="Artisan ceramic workshop with clay and wheel"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              The Slow-Craft Ethos
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-medium leading-tight text-[#382C25] sm:text-5xl">
              Crafted Slowly. Meant to Stay.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6E5D53]">
              Every HANDCRAFTS piece begins with raw, traceable earth—river clay, unbleached
              combed cotton, sustainably felled mango wood, and botanical oils. No assembly lines,
              no synthetic shortcuts.
            </p>

            <div ref={craftStripRef} className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="story-pillar-card rounded-2xl bg-[#FFFDF8] p-4 border border-[#382C25]/8">
                <HeartHandshake className="h-5 w-5 text-[#B66B4D]" />
                <h3 className="mt-2.5 font-editorial text-xl font-medium">Artisan Direct</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5D53]">
                  Fair studio pricing supporting independent craft clusters across India.
                </p>
              </div>
              <div className="story-pillar-card rounded-2xl bg-[#FFFDF8] p-4 border border-[#382C25]/8">
                <Leaf className="h-5 w-5 text-[#737B55]" />
                <h3 className="mt-2.5 font-editorial text-xl font-medium">Mindful Materials</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5D53]">
                  Lead-free glazes, natural beeswax, and zero single-use shipping plastics.
                </p>
              </div>
              <div className="story-pillar-card rounded-2xl bg-[#FFFDF8] p-4 border border-[#382C25]/8">
                <Sparkles className="h-5 w-5 text-[#B66B4D]" />
                <h3 className="mt-2.5 font-editorial text-xl font-medium">One of a Kind</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5D53]">
                  Subtle wheel marks and hand-knots make each object irreproducible.
                </p>
              </div>
            </div>

            <Link
              href="/our-story"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#382C25] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#B66B4D] transition-colors"
            >
              Read Our Story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. MEET OUR ARTISANS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              Hands Behind the Craft
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Meet Our Artisans
            </h2>
            <p className="mt-2 text-xs text-[#6E5D53]">
              Sample artisan profiles presented for marketplace demonstration.
            </p>
          </div>
          <Link
            href="/artisans"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:text-[#B66B4D]"
          >
            All Artisan Stories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {artisans.map((artisan, idx) => (
            <motion.div
              key={artisan.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-4 shadow-xs hover:shadow-xl transition-all"
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#EDE4D7]">
                <img
                  src={artisan.avatar_url}
                  alt={artisan.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B66B4D]">
                  {artisan.location}
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-medium text-[#382C25]">
                  {artisan.name}
                </h3>
                <p className="text-xs font-medium text-[#737B55]">{artisan.speciality}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#6E5D53] line-clamp-3">
                  {artisan.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 15. PERSONALISED GIFTS BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-center overflow-hidden rounded-3xl border border-[#382C25]/12 bg-[#FFFDF8] lg:grid-cols-12 shadow-sm">
          <div className="p-8 sm:p-12 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EDE4D7] px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest text-[#382C25]">
              <Gift className="h-3.5 w-3.5 text-[#B66B4D]" /> Bespoke Gifting Studio
            </div>
            <h2 className="mt-4 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Personalised Gifts Wrapped With Care
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6E5D53] sm:text-base">
              Commission custom engraved mango wood boards, monogrammed cotton throws, or
              curated celebration hampers with handmade paper wrapping and wax-sealed notes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/personalised-gifts"
                className="inline-flex items-center gap-2 rounded-full bg-[#B66B4D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#9B563B] transition-colors"
              >
                Customise a Gift <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/categories/personalised-gifts"
                className="inline-flex items-center gap-2 rounded-full border border-[#382C25]/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
              >
                Ready Hampers
              </Link>
            </div>
          </div>
          <div className="aspect-[4/3] h-full w-full lg:col-span-5">
            <img
              src="/images/cat-gifts.jpg"
              alt="Curated handmade gift hamper with wax seal"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 16. CUSTOMER TESTIMONIALS (Labeled Demonstration Content) */}
      <section className="bg-[#EDE4D7]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              Kind Words (Demonstration Samples)
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Loved in Warm Homes
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {demoTestimonials.map((item, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col justify-between rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7 shadow-xs"
              >
                <div>
                  <div className="flex gap-1 text-[#B66B4D]">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-[#B66B4D]" />
                    ))}
                  </div>
                  <p className="mt-4 font-editorial text-xl leading-relaxed text-[#382C25]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#382C25]/10 pt-4 text-xs">
                  <p className="font-semibold text-[#382C25]">
                    {item.author} · {item.city}
                  </p>
                  <p className="mt-0.5 text-[#6E5D53]">{item.piece}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 17. INSTAGRAM-INSPIRED GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              <Camera className="h-3.5 w-3.5" /> @handcrafts.atelier
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Styled in Real Homes
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:text-[#B66B4D]"
          >
            Shop the Looks <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {galleryItems.map((tile, idx) => (
            <Link
              key={idx}
              href={tile.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#EDE4D7]"
            >
              <img
                src={tile.image}
                alt={tile.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#382C25]/85 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B66B4D]">
                  Shop Piece
                </span>
                <p className="text-xs font-medium text-[#FFFDF8]">{tile.tag}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function HomeWatchReelCard({ video }: { video: VideoReel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const linkedProduct = video.products?.[0];

  const togglePlay = () => {
    if (!videoRef.current || hasVideoError) {
      setPlaying((p) => !p);
      return;
    }
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="group relative w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#F8F4EC]/15 bg-[#2A201B]">
      <div className="relative aspect-[9/16] w-full overflow-hidden">
        {!hasVideoError && video.video_url ? (
          <video
            ref={videoRef}
            src={video.video_url}
            poster={video.thumbnail_url}
            muted
            loop
            playsInline
            onError={() => setHasVideoError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={video.thumbnail_url}
            alt={video.title}
            className={`h-full w-full object-cover transition-transform duration-[4000ms] ${
              playing ? 'scale-110' : 'scale-100'
            }`}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1612]/90 via-transparent to-[#1E1612]/30" />

        <div className="absolute left-3.5 top-3.5 rounded-full bg-[#382C25]/75 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#EDE4D7] backdrop-blur-xs">
          {video.category_tag}
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${video.title}` : `Play ${video.title}`}
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF8]/20 text-[#FFFDF8] backdrop-blur-md hover:bg-[#B66B4D] transition-colors"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </button>

        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="font-editorial text-xl font-medium leading-snug text-[#FFFDF8]">
            {video.title}
          </h3>
          <p className="mt-1 text-xs text-[#EDE4D7]/80 line-clamp-2">{video.caption}</p>

          {linkedProduct && (
            <Link
              href={`/products/${linkedProduct.slug}`}
              className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[#F8F4EC]/20 bg-[#FFFDF8]/95 px-3 py-2 text-[#382C25] hover:bg-[#B66B4D] hover:text-[#FFFDF8] transition-colors"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">{linkedProduct.name}</p>
                <p className="text-[11px] opacity-80">
                  {formatINR(linkedProduct.discount_price_inr ?? linkedProduct.price_inr)}
                </p>
              </div>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#382C25] text-[#FFFDF8]">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
