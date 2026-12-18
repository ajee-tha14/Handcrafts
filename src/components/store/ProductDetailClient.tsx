'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Heart,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/lib/utils';
import { ProductCard } from '@/components/store/ProductCard';
import type { Product, ProductVariant, Review } from '@/types/ecommerce';

export function ProductDetailClient({
  product,
  initialReviews,
  relatedProducts,
}: {
  product: Product;
  initialReviews: Review[];
  relatedProducts: Product[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore();
  const { user, profile } = useAuth();

  const images = product.images?.length
    ? product.images
    : [
        {
          id: 'fallback',
          product_id: product.id,
          image_url: '/images/cat-decor.jpg',
          alt_text: product.name,
          is_primary: true,
          sort_order: 1,
        },
      ];

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [personalisationNote, setPersonalisationNote] = useState('');

  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewerName, setReviewerName] = useState(profile?.full_name ?? '');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');

  const wishlisted = isWishlisted(product.id);
  const basePrice = product.discount_price_inr ?? product.price_inr;
  const finalPrice = basePrice + (selectedVariant?.price_delta_inr ?? 0);
  const originalPrice = product.price_inr + (selectedVariant?.price_delta_inr ?? 0);
  const hasDiscount = Boolean(
    product.discount_price_inr && product.discount_price_inr < product.price_inr
  );
  const stockCount = selectedVariant ? selectedVariant.stock_quantity : product.stock_quantity;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      variant: selectedVariant,
      quantity,
      personalisation_note: personalisationNote,
      openDrawer: false,
    });
    router.push('/checkout');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitting(true);
    setReviewMessage('');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: product.id,
          reviewer_name: reviewerName.trim() || profile?.full_name || 'Verified Customer',
          rating: reviewRating,
          title: reviewTitle.trim(),
          comment: reviewComment.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setReviewMessage(json.error || 'Could not submit review.');
      } else {
        setReviews((prev) => [json.review, ...prev]);
        setReviewTitle('');
        setReviewComment('');
        setReviewMessage('Thank you! Your review has been recorded.');
        showToast('Review submitted');
      }
    } catch {
      setReviewMessage('Network error submitting review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6E5D53]">
        <Link href="/" className="hover:text-[#B66B4D]">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#B66B4D]">
          Shop
        </Link>
        {product.category && (
          <>
            <span>/</span>
            <Link href={`/categories/${product.category.slug}`} className="hover:text-[#B66B4D]">
              {product.category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="font-medium text-[#382C25]">{product.name}</span>
      </nav>

      {/* Main Product Split */}
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Images Gallery + Zoom */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onClick={() => setZoomed((z) => !z)}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomed(false)}
            className={`relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#382C25]/10 bg-[#EDE4D7] ${
              zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <img
              src={images[activeImgIdx]?.image_url ?? images[0].image_url}
              alt={images[activeImgIdx]?.alt_text || product.name}
              style={
                zoomed
                  ? {
                      transform: 'scale(1.85)',
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    }
                  : undefined
              }
              className="h-full w-full object-cover transition-transform duration-200"
            />
            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#382C25]/80 px-3.5 py-1.5 text-[11px] font-medium text-[#FFFDF8] backdrop-blur-xs">
              <ZoomIn className="h-3.5 w-3.5" />
              {zoomed ? 'Click to reset' : 'Click to zoom'}
            </span>
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => {
                    setActiveImgIdx(idx);
                    setZoomed(false);
                  }}
                  className={`h-24 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all ${
                    idx === activeImgIdx
                      ? 'border-[#B66B4D] shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.image_url}
                    alt={img.alt_text || product.name}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            {product.category && (
              <Link
                href={`/categories/${product.category.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B66B4D] hover:underline"
              >
                {product.category.name}
              </Link>
            )}
            {product.is_bestseller && (
              <span className="rounded-full bg-[#382C25] px-3 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#FFFDF8]">
                Bestseller
              </span>
            )}
          </div>

          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-[#6E5D53]">{product.subtitle}</p>

          {/* Price & Stock */}
          <div className="mt-5 flex flex-wrap items-baseline gap-4 border-b border-[#382C25]/10 pb-5">
            <span className="text-3xl font-semibold text-[#382C25]">
              {formatINR(finalPrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-[#6E5D53] line-through">
                  {formatINR(originalPrice)}
                </span>
                <span className="rounded-full bg-[#737B55]/15 px-3 py-1 text-xs font-semibold text-[#737B55]">
                  Save {Math.round(((originalPrice - finalPrice) / originalPrice) * 100)}%
                </span>
              </>
            )}
            <span
              className={`ml-auto text-xs font-semibold uppercase tracking-wider ${
                stockCount > 0 ? 'text-[#737B55]' : 'text-[#B66B4D]'
              }`}
            >
              {stockCount > 0 ? `In Stock (${stockCount} ready)` : 'Currently Out of Stock'}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#382C25]/90 sm:text-base">
            {product.description}
          </p>

          {/* Variants / Colours */}
          {product.variants?.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E5D53]">
                Available Finishes &amp; Variations
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                      selectedVariant?.id === variant.id
                        ? 'border-[#382C25] bg-[#382C25] text-[#FFFDF8]'
                        : 'border-[#382C25]/20 bg-[#FFFDF8] text-[#382C25] hover:border-[#B66B4D]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: variant.color_hex }}
                    />
                    <span>
                      {variant.variant_name} ({variant.size_label})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Optional Personalisation */}
          {product.is_personalisable && (
            <div className="mt-6 rounded-2xl border border-[#B66B4D]/30 bg-[#FFFDF8] p-4">
              <label
                htmlFor="personalisation-input"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B66B4D]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Add Optional Personalisation / Gift Note
              </label>
              <input
                id="personalisation-input"
                type="text"
                maxLength={120}
                value={personalisationNote}
                onChange={(e) => setPersonalisationNote(e.target.value)}
                placeholder="Initials, short dedication, or gift ribbon preference..."
                className="mt-2 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2 text-sm text-[#382C25] focus:border-[#B66B4D] focus:outline-none"
              />
            </div>
          )}

          {/* Quantity + CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between rounded-full border border-[#382C25]/20 bg-[#FFFDF8] px-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 text-[#382C25] hover:text-[#B66B4D]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-4 text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(Math.max(1, stockCount), q + 1))}
                aria-label="Increase quantity"
                className="p-3 text-[#382C25] hover:text-[#B66B4D]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              disabled={stockCount === 0}
              onClick={() =>
                addToCart(product, {
                  variant: selectedVariant,
                  quantity,
                  personalisation_note: personalisationNote,
                  openDrawer: true,
                })
              }
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#382C25] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#B66B4D] disabled:opacity-50 transition-colors"
            >
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              disabled={stockCount === 0}
              onClick={handleBuyNow}
              className="flex-1 inline-flex items-center justify-center rounded-full bg-[#B66B4D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#9B563B] disabled:opacity-50 transition-colors"
            >
              Buy Now
            </motion.button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle Wishlist"
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                wishlisted
                  ? 'border-[#B66B4D] bg-[#B66B4D]/10 text-[#B66B4D]'
                  : 'border-[#382C25]/20 bg-[#FFFDF8] text-[#382C25] hover:border-[#B66B4D]'
              }`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? 'fill-[#B66B4D]' : ''}`} />
            </button>
          </div>

          {/* Craft Specifications & Delivery */}
          <div className="mt-8 grid gap-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 text-sm">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Materials
              </span>
              <p className="mt-0.5 text-[#382C25]">{product.materials}</p>
            </div>
            <div className="border-t border-[#382C25]/8 pt-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Dimensions &amp; Sizing
              </span>
              <p className="mt-0.5 text-[#382C25]">{product.dimensions}</p>
            </div>
            <div className="border-t border-[#382C25]/8 pt-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Care Instructions
              </span>
              <p className="mt-0.5 text-[#382C25]">{product.care_instructions}</p>
            </div>
            <div className="grid gap-3 border-t border-[#382C25]/8 pt-4 sm:grid-cols-3 text-xs text-[#6E5D53]">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#B66B4D] shrink-0" />
                <span>Ships in {product.delivery_estimate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-[#737B55] shrink-0" />
                <span>Plastic-free gift packaging</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#B66B4D] shrink-0" />
                <span>Artisan authenticity card</span>
              </div>
            </div>
          </div>

          {/* Maker Credit */}
          {product.artisan && (
            <Link
              href="/artisans"
              className="mt-5 flex items-center gap-4 rounded-2xl border border-[#382C25]/10 bg-[#EDE4D7]/60 p-4 hover:bg-[#EDE4D7] transition-colors"
            >
              <img
                src={product.artisan.avatar_url}
                alt={product.artisan.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B66B4D]">
                  Crafted By
                </p>
                <p className="font-editorial text-xl font-medium text-[#382C25]">
                  {product.artisan.name} · {product.artisan.location}
                </p>
                <p className="text-xs text-[#6E5D53]">{product.artisan.speciality}</p>
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-20 border-t border-[#382C25]/12 pt-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              Collector Notes
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25]">
              Customer Reviews
            </h2>
            <p className="mt-2 text-xs text-[#6E5D53]">
              Sample reviews are clearly labeled as demonstration content. Signed-in customers can
              publish new reviews directly to the database.
            </p>

            <form
              onSubmit={handleReviewSubmit}
              className="mt-6 space-y-4 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6"
            >
              <h3 className="font-editorial text-2xl font-medium text-[#382C25]">
                Leave a Review
              </h3>
              <div>
                <label className="text-xs font-medium text-[#6E5D53]">Rating</label>
                <div className="mt-1.5 flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= reviewRating
                            ? 'fill-[#B66B4D] text-[#B66B4D]'
                            : 'text-[#382C25]/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {!user && (
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm focus:border-[#B66B4D] focus:outline-none"
                />
              )}

              <input
                type="text"
                required
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Review headline"
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm focus:border-[#B66B4D] focus:outline-none"
              />

              <textarea
                rows={3}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your thoughts on craftsmanship, texture, and packaging..."
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm focus:border-[#B66B4D] focus:outline-none"
              />

              <button
                type="submit"
                disabled={reviewSubmitting}
                className="rounded-full bg-[#382C25] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D] disabled:opacity-50 transition-colors"
              >
                {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>

              {reviewMessage && (
                <p className="flex items-center gap-1.5 text-xs text-[#737B55]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {reviewMessage}
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {reviews.length === 0 ? (
              <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-8 text-sm text-[#6E5D53]">
                No reviews yet for this handmade piece. Be the first to share your experience.
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex gap-1 text-[#B66B4D]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-[#B66B4D]" />
                      ))}
                    </div>
                    {rev.is_demo && (
                      <span className="rounded-full bg-[#EDE4D7] px-3 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#6E5D53]">
                        Demonstration Content
                      </span>
                    )}
                  </div>
                  {rev.title && (
                    <h4 className="mt-3 font-editorial text-2xl font-medium text-[#382C25]">
                      {rev.title}
                    </h4>
                  )}
                  <p className="mt-1.5 text-sm leading-relaxed text-[#382C25]/85">
                    {rev.comment}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#6E5D53]">{rev.reviewer_name}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-20 border-t border-[#382C25]/12 pt-14">
        <h2 className="font-editorial text-4xl font-medium text-[#382C25]">
          Pair It With
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
