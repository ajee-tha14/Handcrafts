'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, Lock, ShieldCheck, ShoppingBag, Tag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/lib/utils';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

const FREE_SHIPPING_THRESHOLD = 2499;

function CheckoutContent() {
  const searchParams = useSearchParams();
  const { cart, cartSubtotal, clearCart } = useStore();
  const { user, profile } = useAuth();

  const [fullNameInput, setFullNameInput] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState<string | null>(null);
  const [phoneInput, setPhoneInput] = useState<string | null>(null);
  const fullName = fullNameInput ?? profile?.full_name ?? '';
  const email = emailInput ?? profile?.email ?? user?.email ?? '';
  const phone = phoneInput ?? profile?.phone ?? '';
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [couponCode, setCouponCode] = useState(searchParams.get('coupon') || '');
  const [discountInr, setDiscountInr] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');

  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    paymentId: string;
    totalInr: number;
  } | null>(null);

  const shippingInr = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cart.length === 0 ? 0 : 149;
  const totalInr = Math.max(0, cartSubtotal + shippingInr - discountInr);

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponMessage('');
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal_inr: cartSubtotal }),
      });
      const json = await res.json();
      if (!res.ok) {
        setDiscountInr(0);
        setCouponMessage(json.error || 'Coupon not valid.');
      } else {
        setDiscountInr(json.discount_inr);
        setCouponMessage(json.message);
      }
    } catch {
      setCouponMessage('Could not validate coupon.');
    }
  };

  useEffect(() => {
    const initialCoupon = searchParams.get('coupon');
    if (!initialCoupon || cartSubtotal <= 0) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/coupons/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: initialCoupon, subtotal_inr: cartSubtotal }),
        });
        const json = await res.json();
        if (active && res.ok) {
          setDiscountInr(json.discount_inr);
          setCouponMessage(json.message);
        }
      } catch {
        // Ignore
      }
    })();
    return () => {
      active = false;
    };
  }, [cartSubtotal, searchParams]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setProcessing(true);
    setErrorMsg('');

    try {
      // 1. Create verified server order & Razorpay order
      const orderRes = await fetch('/api/payments/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: fullName,
          customer_email: email,
          customer_phone: phone,
          shipping_address: {
            full_name: fullName,
            phone,
            address_line1: address1,
            address_line2: address2,
            city,
            state: stateName,
            postal_code: postalCode,
            country: 'India',
          },
          coupon_code: discountInr > 0 ? couponCode : null,
          items: cart.map((item) => ({
            product_id: item.product.id,
            variant_id: item.variant?.id ?? null,
            quantity: item.quantity,
            personalisation_note: item.personalisation_note ?? '',
          })),
        }),
      });

      const orderJson = await orderRes.json();
      if (!orderRes.ok) {
        setErrorMsg(
          orderJson.error || 'Could not initiate Razorpay checkout. Check server configuration.'
        );
        setProcessing(false);
        return;
      }

      if (!window.Razorpay) {
        setErrorMsg('Razorpay checkout script failed to load. Please refresh and try again.');
        setProcessing(false);
        return;
      }

      // 2. Open Razorpay Checkout Modal (Test Mode)
      const rzp = new window.Razorpay({
        key: orderJson.keyId,
        amount: orderJson.amountPaise,
        currency: orderJson.currency,
        name: 'HANDCRAFTS',
        description: `Order ${orderJson.orderNumber}`,
        order_id: orderJson.razorpayOrderId,
        prefill: {
          name: fullName,
          email,
          contact: phone,
        },
        theme: {
          color: '#B66B4D',
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          // 3. Strictly verify payment HMAC signature on the server before showing success
          try {
            const verifyRes = await fetch('/api/payments/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                order_id: orderJson.orderId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyJson = await verifyRes.json();
            if (!verifyRes.ok || !verifyJson.verified) {
              setErrorMsg(
                verifyJson.error || 'Payment verification failed. No order confirmation issued.'
              );
              setProcessing(false);
              return;
            }

            clearCart();
            setConfirmedOrder({
              orderNumber: verifyJson.orderNumber || orderJson.orderNumber,
              paymentId: response.razorpay_payment_id,
              totalInr: orderJson.totalInr,
            });
            setProcessing(false);
          } catch {
            setErrorMsg('Server verification failed. Please contact support with your payment ID.');
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setProcessing(false);
            setErrorMsg('Payment modal closed before completion.');
          },
        },
      });

      rzp.open();
    } catch {
      setErrorMsg('Network error starting checkout.');
      setProcessing(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="rounded-3xl border border-[#737B55]/30 bg-[#FFFDF8] p-10 shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#737B55]/15">
            <CheckCircle2 className="h-9 w-9 text-[#737B55]" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Verified &amp; Confirmed
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25]">
            Thank You for Supporting Handmade Craft
          </h1>
          <p className="mt-3 text-sm text-[#6E5D53]">
            Your payment has been cryptographically verified and your order is now with our
            atelier team.
          </p>
          <div className="mt-6 space-y-2 rounded-2xl bg-[#F8F4EC] p-5 text-sm text-[#382C25]">
            <p>
              <strong>Order Number:</strong> {confirmedOrder.orderNumber}
            </p>
            <p>
              <strong>Verified Payment ID:</strong> {confirmedOrder.paymentId}
            </p>
            <p>
              <strong>Total Paid:</strong> {formatINR(confirmedOrder.totalInr)}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/account"
              className="rounded-full bg-[#382C25] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D]"
            >
              Track Order in Account
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-[#382C25]/25 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#382C25] hover:bg-[#EDE4D7]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="border-b border-[#382C25]/12 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
          Encrypted Razorpay Test Checkout
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
          Checkout
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-14 text-center">
          <ShoppingBag className="mx-auto h-9 w-9 text-[#B66B4D]" />
          <p className="mt-3 font-editorial text-2xl text-[#382C25]">Your bag is empty</p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-full bg-[#382C25] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8]"
          >
            Browse Creations
          </Link>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Delivery Details */}
          <div className="lg:col-span-7 space-y-6 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 sm:p-9">
            <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
              Delivery Address
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullNameInput(e.target.value)}
                placeholder="Full Name"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Email Address"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
            </div>

            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Phone Number (10 digits)"
              className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />

            <input
              type="text"
              required
              value={address1}
              onChange={(e) => setAddress1(e.target.value)}
              placeholder="House / Flat / Street Address"
              className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />

            <input
              type="text"
              value={address2}
              onChange={(e) => setAddress2(e.target.value)}
              placeholder="Landmark / Apartment (Optional)"
              className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
              <input
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="State"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
              <input
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="PIN Code"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#B66B4D]/30 bg-[#B66B4D]/10 p-4 text-xs text-[#9B563B]">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Summary & Payment */}
          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7 space-y-5">
              <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
                Your Order
              </h2>

              <ul className="divide-y divide-[#382C25]/10 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const unitPrice =
                    (item.product.discount_price_inr ?? item.product.price_inr) +
                    (item.variant?.price_delta_inr ?? 0);
                  return (
                    <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.product.images?.[0]?.image_url ?? '/images/cat-decor.jpg'}
                          alt={item.product.name}
                          className="h-12 w-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#382C25]">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#6E5D53]">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-[#382C25]">
                        {formatINR(unitPrice * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex gap-2 border-t border-[#382C25]/10 pt-4">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6E5D53]" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Coupon (WELCOME10)"
                    className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] py-2.5 pl-9 pr-3 text-xs uppercase tracking-wider focus:border-[#B66B4D] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="rounded-xl border border-[#382C25] px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#382C25] hover:text-[#FFFDF8]"
                >
                  Apply
                </button>
              </div>
              {couponMessage && <p className="text-xs text-[#737B55]">{couponMessage}</p>}

              <div className="space-y-2 border-t border-[#382C25]/10 pt-4 text-sm">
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
                  <span>Total Payable</span>
                  <span>{formatINR(totalInr)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B66B4D] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#9B563B] disabled:opacity-60 transition-colors"
              >
                <Lock className="h-4 w-4" />
                {processing ? 'Verifying & Opening Razorpay...' : `Pay ${formatINR(totalInr)} with Razorpay`}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#6E5D53]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#737B55]" />
                Server-verified HMAC signature · Test mode supported
              </p>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
