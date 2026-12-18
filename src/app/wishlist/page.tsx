'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/lib/utils';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useStore();
  const { user, supabaseReady } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#382C25]/12 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Saved Creations
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
            Your Wishlist ({wishlist.length})
          </h1>
          <p className="mt-2 text-xs text-[#6E5D53]">
            {user && supabaseReady
              ? 'Synced to your HANDCRAFTS account.'
              : 'Saved locally in your browser. Sign in to sync across devices.'}
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#382C25] hover:text-[#B66B4D]"
        >
          Continue Exploring <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="mt-14 flex flex-col items-center justify-center rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE4D7]">
            <Heart className="h-7 w-7 text-[#B66B4D]" />
          </div>
          <h2 className="mt-4 font-editorial text-3xl font-medium text-[#382C25]">
            No favourites saved yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6E5D53]">
            Tap the heart icon on any handmade creation to curate your personal collection.
          </p>
          <Link
            href="/shop"
            className="mt-6 rounded-full bg-[#382C25] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D] transition-colors"
          >
            Browse Handmade Pieces
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence>
            {wishlist.map((product) => {
              const price = product.discount_price_inr ?? product.price_inr;
              const imgUrl = product.images?.[0]?.image_url ?? '/images/cat-decor.jpg';

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-4 shadow-xs"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#EDE4D7]"
                  >
                    <img
                      src={imgUrl}
                      alt={product.name}
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="mt-4 flex-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="font-editorial text-xl font-medium text-[#382C25] hover:text-[#B66B4D]"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm font-semibold text-[#B66B4D]">
                      {formatINR(price)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => moveWishlistToCart(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#382C25] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFDF8] hover:bg-[#B66B4D] transition-colors"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Move to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="rounded-full border border-[#382C25]/20 p-2.5 text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
