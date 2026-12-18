'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/utils';
import type { Product, ProductVariant } from '@/types/ecommerce';

export function QuickViewModal() {
  const { quickViewProduct, openQuickView } = useStore();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <QuickViewContent
          key={quickViewProduct.id}
          product={quickViewProduct}
          onClose={() => openQuickView(null)}
        />
      )}
    </AnimatePresence>
  );
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const basePrice = product.discount_price_inr ?? product.price_inr;
  const finalPrice = basePrice + (selectedVariant?.price_delta_inr ?? 0);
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
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#382C25]/55 backdrop-blur-xs"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${product.name}`}
        className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#382C25]/15 bg-[#FFFDF8] shadow-2xl md:grid-cols-2 max-h-[90vh]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 rounded-full bg-[#FFFDF8]/90 p-2 text-[#382C25] shadow-md hover:bg-[#EDE4D7] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Side */}
        <div className="relative flex flex-col bg-[#EDE4D7]/50 p-4 sm:p-6">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EDE4D7]">
            <img
              src={images[activeImageIdx]?.image_url ?? images[0].image_url}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2.5">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-16 w-14 overflow-hidden rounded-xl border-2 transition-all ${
                    idx === activeImageIdx
                      ? 'border-[#B66B4D]'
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

        {/* Info Side */}
        <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8">
          <div>
            {product.category && (
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B66B4D]">
                {product.category.name}
              </p>
            )}
            <h3 className="mt-1.5 font-editorial text-3xl font-medium text-[#382C25]">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-[#6E5D53]">{product.subtitle}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#382C25]">
                {formatINR(finalPrice)}
              </span>
              {product.discount_price_inr && (
                <span className="text-sm text-[#6E5D53] line-through">
                  {formatINR(product.price_inr + (selectedVariant?.price_delta_inr ?? 0))}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#382C25]/85">
              {product.description}
            </p>

            <div className="mt-4 space-y-1.5 rounded-2xl bg-[#F8F4EC] p-4 text-xs text-[#382C25]">
              <p>
                <strong className="font-semibold">Materials:</strong> {product.materials}
              </p>
              <p>
                <strong className="font-semibold">Dimensions:</strong> {product.dimensions}
              </p>
              <p>
                <strong className="font-semibold">Dispatch:</strong> {product.delivery_estimate}
              </p>
            </div>

            {product.variants?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#6E5D53]">
                  Finish / Option: {selectedVariant?.variant_name}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        selectedVariant?.id === v.id
                          ? 'border-[#382C25] bg-[#382C25] text-[#FFFDF8]'
                          : 'border-[#382C25]/20 bg-[#FFFDF8] text-[#382C25] hover:border-[#B66B4D]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: v.color_hex }}
                      />
                      {v.variant_name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3 pt-4 border-t border-[#382C25]/10">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#382C25]/20 bg-[#F8F4EC]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#382C25] hover:text-[#B66B4D]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-3 text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-3 text-[#382C25] hover:text-[#B66B4D]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={product.stock_quantity === 0}
                onClick={() => {
                  addToCart(product, {
                    variant: selectedVariant,
                    quantity,
                    openDrawer: true,
                  });
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#B66B4D] px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-[#FFFDF8] hover:bg-[#9B563B] disabled:opacity-50 transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                {product.stock_quantity === 0 ? 'Sold Out' : 'Add to Bag'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Save to wishlist"
                className={`rounded-full border p-3.5 transition-colors ${
                  wishlisted
                    ? 'border-[#B66B4D] bg-[#B66B4D]/10 text-[#B66B4D]'
                    : 'border-[#382C25]/20 text-[#382C25] hover:border-[#B66B4D]'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#B66B4D]' : ''}`} />
              </button>
            </div>

            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block text-center text-xs font-medium uppercase tracking-widest text-[#382C25] underline underline-offset-4 hover:text-[#B66B4D]"
            >
              View Full Product Details &amp; Reviews
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
