'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection({
  title = 'Every Piece Has a Story.',
  subtitle = 'Discover beautiful handmade creations',
  imageUrl = '/images/hero-atelier.jpg',
}: {
  title?: string;
  subtitle?: string;
  imageUrl?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const words = title.split(' ');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Cinematic background slow zoom
      gsap.fromTo(
        bgRef.current,
        { scale: 1.12 },
        { scale: 1, duration: 2.2, ease: 'power2.out' }
      );

      // Subtle parallax on scroll
      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Word-by-word heading reveal
      gsap.fromTo(
        '.hero-word',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      // Subtitle fade-up
      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.55 }
      );

      // Smooth CTA entrance
      gsap.fromTo(
        ctaRef.current,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.7 }
      );

      // Floating studio preview badge
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out', delay: 0.85 }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[84vh] items-center overflow-hidden bg-[#382C25]"
    >
      {/* Background Image with GSAP Zoom & Parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={imageUrl}
          alt="Sunlit Indian handmade craft atelier"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#382C25]/85 via-[#382C25]/55 to-[#382C25]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#382C25]/60 via-transparent to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-end gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F8F4EC]/25 bg-[#382C25]/40 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-[#EDE4D7] backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#B66B4D]" />
            <span>Earthy Luxury · Modern Indian Artisan Marketplace</span>
          </div>

          <h1 className="mt-6 font-editorial text-5xl font-medium leading-[1.03] tracking-tight text-[#FFFDF8] sm:text-6xl lg:text-7xl">
            {words.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden mr-[0.24em] align-bottom">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p
            ref={subtitleRef}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#EDE4D7] sm:text-lg"
          >
            {subtitle} — sculpted in small batches from terracotta clay, unbleached cotton
            macramé, hand-carved mango wood, and botanical resin.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#B66B4D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] shadow-lg hover:bg-[#9B563B] transition-all hover:scale-[1.02]"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/our-story"
              className="inline-flex items-center gap-2 rounded-full border border-[#F8F4EC]/60 bg-[#FFFDF8]/10 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] backdrop-blur-xs hover:bg-[#FFFDF8] hover:text-[#382C25] transition-all"
            >
              Discover Our Story
            </Link>
          </div>
        </div>

        {/* Editorial floating atelier card */}
        <div
          ref={cardRef}
          className="hidden lg:col-span-4 lg:flex justify-end"
        >
          <div className="w-72 rounded-3xl border border-[#F8F4EC]/20 bg-[#FFFDF8]/92 p-5 text-[#382C25] shadow-2xl backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B66B4D]">
              In the Studio Today
            </p>
            <p className="mt-1.5 font-editorial text-2xl font-medium">
              Small-Batch &amp; Slow-Made
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#6E5D53]">
              Every object ships directly from verified artisan studios across Jaipur, Kochi,
              Channapatna, and Pune in plastic-free packaging.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-[#382C25]/10 pt-3 text-xs font-medium">
              <span>12 Craft Categories</span>
              <Link href="/watch-and-shop" className="text-[#B66B4D] hover:underline">
                Watch Reels →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
