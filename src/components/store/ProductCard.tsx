'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/utils';
import type { Product } from '@/types/ecommerce';

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const primaryImg =
    product.images?.find((i) => i.is_primary)?.image_url ??
    product.images?.[0]?.image_url ??
    '/images/cat-decor.jpg';
  const secondaryImg = product.images?.[1]?.image_url ?? primaryImg;
  const wishlisted = isWishlisted(product.id);
  const effectivePrice = product.discount_price_inr ?? product.price_inr;
  const hasDiscount =
    product.discount_price_inr && product.discount_price_inr < product.price_inr;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { openDrawer: false });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EDE4D7] border border-[#382C25]/8 shadow-xs transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-xl">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover transition-all duration-700 ${
              secondaryImg !== primaryImg
                ? 'group-hover:opacity-0 group-hover:scale-105'
                : 'group-hover:scale-105'
            }`}
          />
          {secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.is_bestseller && (
            <span className="rounded-full bg-[#382C25]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#FFFDF8]">
              Bestseller
            </span>
          )}
          {product.is_new_arrival && !product.is_bestseller && (
            <span className="rounded-full bg-[#737B55]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#FFFDF8]">
              New Arrival
            </span>
          )}
          {product.stock_quantity === 0 && (
            <span className="rounded-full bg-[#B66B4D] px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#FFFDF8]">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          animate={wishlisted ? { scale: [1, 1.25, 1] } : {}}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF8]/90 text-[#382C25] shadow-sm backdrop-blur-xs hover:bg-[#FFFDF8] transition-colors"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? 'fill-[#B66B4D] text-[#B66B4D]' : ''
            }`}
          />
        </motion.button>

        {/* Quick View & Add to Bag Reveal */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2 opacity-100 sm:translate-y-3 sm:opacity-0 transition-all duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            disabled={product.stock_quantity === 0}
            onClick={handleAdd}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#382C25]/95 px-4 py-2.5 text-[11px] font-medium uppercase tracking-widest text-[#FFFDF8] backdrop-blur-xs hover:bg-[#B66B4D] disabled:opacity-50 transition-colors"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                {product.stock_quantity === 0 ? 'Sold Out' : 'Add to Bag'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF8]/95 text-[#382C25] backdrop-blur-xs hover:bg-[#B66B4D] hover:text-[#FFFDF8] transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#6E5D53]">
          <span>{product.category?.name ?? 'Handmade Craft'}</span>
          {product.artisan && <span>{product.artisan.location.split(',')[0]}</span>}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="font-editorial text-xl font-medium text-[#382C25] hover:text-[#B66B4D] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>
        <div className="flex items-baseline gap-2.5">
          <span className="text-sm font-semibold text-[#382C25]">
            {formatINR(effectivePrice)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-[#6E5D53] line-through">
              {formatINR(product.price_inr)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
