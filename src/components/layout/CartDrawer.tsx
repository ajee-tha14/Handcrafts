'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/utils';

const FREE_SHIPPING_THRESHOLD = 2499;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#382C25]/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FFFDF8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#382C25]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#B66B4D]" />
                <h2 className="font-editorial text-2xl font-medium text-[#382C25]">
                  Your Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="rounded-full p-2 text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="border-b border-[#382C25]/10 bg-[#F8F4EC] px-6 py-3.5">
              <p className="text-xs text-[#382C25]">
                {remaining === 0 ? (
                  <span className="font-medium text-[#737B55]">
                    You&apos;ve unlocked complimentary plastic-free shipping!
                  </span>
                ) : (
                  <>
                    Add <strong>{formatINR(remaining)}</strong> more for complimentary
                    pan-India shipping.
                  </>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EDE4D7]">
                <motion.div
                  className="h-full bg-[#737B55]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE4D7]">
                    <ShoppingBag className="h-7 w-7 text-[#B66B4D]" />
                  </div>
                  <p className="font-editorial text-2xl text-[#382C25]">
                    Your handmade bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6E5D53]">
                    Discover wheel-thrown pottery, cotton macramé, and small-batch crafts.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#382C25] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D] transition-colors"
                  >
                    Browse Collection <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => {
                      const unitPrice =
                        (item.product.discount_price_inr ?? item.product.price_inr) +
                        (item.variant?.price_delta_inr ?? 0);
                      const imageUrl =
                        item.product.images?.[0]?.image_url ?? '/images/cat-decor.jpg';

                      return (
                        <motion.li
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          className="flex gap-4 rounded-2xl border border-[#382C25]/10 bg-[#F8F4EC]/60 p-3.5"
                        >
                          <img
                            src={imageUrl}
                            alt={item.product.name}
                            className="h-24 w-20 rounded-xl object-cover shrink-0 bg-[#EDE4D7]"
                          />
                          <div className="flex flex-1 flex-col justify-between min-w-0">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={`/products/${item.product.slug}`}
                                  onClick={() => setIsCartOpen(false)}
                                  className="font-editorial text-lg font-medium leading-tight text-[#382C25] hover:text-[#B66B4D] truncate"
                                >
                                  {item.product.name}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.id)}
                                  aria-label={`Remove ${item.product.name}`}
                                  className="text-[#6E5D53] hover:text-[#B66B4D] transition-colors"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              {item.variant && (
                                <p className="mt-0.5 text-xs text-[#6E5D53]">
                                  {item.variant.variant_name} · {item.variant.size_label}
                                </p>
                              )}
                              {item.personalisation_note && (
                                <p className="mt-1 text-[11px] italic text-[#B66B4D] truncate">
                                  Note: &ldquo;{item.personalisation_note}&rdquo;
                                </p>
                              )}
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-[#382C25]/15 bg-[#FFFDF8]">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  aria-label="Decrease quantity"
                                  className="p-1.5 text-[#382C25] hover:text-[#B66B4D]"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2.5 text-xs font-semibold text-[#382C25]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  aria-label="Increase quantity"
                                  className="p-1.5 text-[#382C25] hover:text-[#B66B4D]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="text-sm font-semibold text-[#382C25]">
                                {formatINR(unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#382C25]/10 bg-[#F8F4EC] p-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E5D53]">Subtotal</span>
                  <span className="font-editorial text-2xl font-semibold text-[#382C25]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#6E5D53]">
                  Taxes included. Discount codes & Razorpay checkout calculated at next step.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center rounded-full border border-[#382C25] py-3 text-xs font-medium uppercase tracking-widest text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#B66B4D] py-3 text-xs font-medium uppercase tracking-widest text-[#FFFDF8] hover:bg-[#9B563B] transition-colors"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
