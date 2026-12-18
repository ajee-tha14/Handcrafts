'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/utils';

const FREE_SHIPPING_THRESHOLD = 2499;

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [discountInr, setDiscountInr] = useState(0);
  const [couponFeedback, setCouponFeedback] = useState('');

  const shippingInr = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cart.length === 0 ? 0 : 149;
  const totalInr = Math.max(0, cartSubtotal + shippingInr - discountInr);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponFeedback('');
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal_inr: cartSubtotal }),
      });
      const json = await res.json();
      if (!res.ok) {
        setDiscountInr(0);
        setCouponFeedback(json.error || 'Invalid coupon.');
      } else {
        setDiscountInr(json.discount_inr);
        setCouponFeedback(json.message);
      }
    } catch {
      setCouponFeedback('Could not validate coupon.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
        Shopping Bag
      </h1>

      {cart.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-16 text-center">
          <ShoppingBag className="h-10 w-10 text-[#B66B4D]" />
          <h2 className="mt-4 font-editorial text-3xl font-medium text-[#382C25]">
            Your bag is currently empty
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6E5D53]">
            Explore small-batch pottery, macramé, crochet, and handcrafted wooden heirlooms.
          </p>
          <Link
            href="/shop"
            className="mt-6 rounded-full bg-[#382C25] px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D]"
          >
            Shop All Creations
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const unitPrice =
                (item.product.discount_price_inr ?? item.product.price_inr) +
                (item.variant?.price_delta_inr ?? 0);
              const imgUrl = item.product.images?.[0]?.image_url ?? '/images/cat-decor.jpg';

              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={imgUrl}
                    alt={item.product.name}
                    className="h-28 w-24 rounded-2xl object-cover bg-[#EDE4D7]"
                  />
                  <div className="flex-1">
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-editorial text-2xl font-medium text-[#382C25] hover:text-[#B66B4D]"
                    >
                      {item.product.name}
                    </Link>
                    {item.variant && (
                      <p className="text-xs text-[#6E5D53]">
                        {item.variant.variant_name} · {item.variant.size_label}
                      </p>
                    )}
                    {item.personalisation_note && (
                      <p className="mt-1 text-xs italic text-[#B66B4D]">
                        Note: &ldquo;{item.personalisation_note}&rdquo;
                      </p>
                    )}
                    <p className="mt-2 text-sm font-semibold text-[#382C25]">
                      {formatINR(unitPrice)} each
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="inline-flex items-center rounded-full border border-[#382C25]/15 bg-[#F8F4EC]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2.5 text-[#382C25] hover:text-[#B66B4D]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2.5 text-[#382C25] hover:text-[#B66B4D]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="w-24 text-right text-base font-semibold text-[#382C25]">
                      {formatINR(unitPrice * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="rounded-full p-2 text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7 space-y-5">
              <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
                Order Summary
              </h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                  <Tag className="h-3.5 w-3.5 text-[#B66B4D]" /> Promo / Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="WELCOME10"
                    className="flex-1 rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-xs uppercase tracking-wider focus:border-[#B66B4D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#382C25] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFDF8] hover:bg-[#B66B4D]"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p className="text-xs text-[#737B55]">{couponFeedback}</p>
                )}
              </form>

              <div className="space-y-2.5 border-t border-[#382C25]/10 pt-4 text-sm">
                <div className="flex justify-between text-[#6E5D53]">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6E5D53]">
                  <span>Shipping</span>
                  <span>{shippingInr === 0 ? 'Complimentary' : formatINR(shippingInr)}</span>
                </div>
                {discountInr > 0 && (
                  <div className="flex justify-between text-[#737B55]">
                    <span>Discount</span>
                    <span>-{formatINR(discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#382C25]/10 pt-3 font-editorial text-2xl font-semibold text-[#382C25]">
                  <span>Total</span>
                  <span>{formatINR(totalInr)}</span>
                </div>
              </div>

              <Link
                href={
                  discountInr > 0 && couponCode
                    ? `/checkout?coupon=${encodeURIComponent(couponCode)}`
                    : '/checkout'
                }
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B66B4D] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#9B563B] transition-colors"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
