import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { isRazorpayConfigured } from '@/lib/env';
import { getActiveCoupons, getProducts } from '@/lib/data/catalog';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';

interface CheckoutItemInput {
  product_id: string;
  variant_id?: string | null;
  quantity: number;
  personalisation_note?: string;
}

export async function POST(req: NextRequest) {
  try {
    if (!isRazorpayConfigured()) {
      return NextResponse.json(
        {
          error:
            'Razorpay test credentials are not configured. Set NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local to process test payments.',
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const customer_name = String(body.customer_name ?? '').trim();
    const customer_email = String(body.customer_email ?? '').trim().toLowerCase();
    const customer_phone = String(body.customer_phone ?? '').trim();
    const shipping_address = body.shipping_address;
    const coupon_code = body.coupon_code ? String(body.coupon_code).trim().toUpperCase() : null;
    const rawItems: CheckoutItemInput[] = Array.isArray(body.items) ? body.items : [];

    if (!customer_name || !customer_email || !customer_phone || !shipping_address || rawItems.length === 0) {
      return NextResponse.json(
        { error: 'Customer contact, shipping address, and at least one item are required.' },
        { status: 400 }
      );
    }

    // Recompute authoritative prices server-side
    const catalog = await getProducts();
    let subtotalInr = 0;
    const resolvedItems: Array<{
      product_id: string;
      variant_id: string | null;
      product_name: string;
      variant_label: string;
      unit_price_inr: number;
      quantity: number;
      personalisation_note: string;
      image_url: string;
    }> = [];

    for (const item of rawItems) {
      const prod = catalog.find((p) => p.id === item.product_id);
      if (!prod) {
        return NextResponse.json({ error: 'One or more cart items are no longer available.' }, { status: 400 });
      }
      const qty = Math.max(1, Math.min(20, Number(item.quantity || 1)));
      const variant = item.variant_id
        ? prod.variants.find((v) => v.id === item.variant_id) ?? null
        : null;
      const unitPrice = (prod.discount_price_inr ?? prod.price_inr) + (variant?.price_delta_inr ?? 0);
      subtotalInr += unitPrice * qty;

      resolvedItems.push({
        product_id: prod.id,
        variant_id: variant?.id ?? null,
        product_name: prod.name,
        variant_label: variant ? `${variant.variant_name} (${variant.size_label})` : '',
        unit_price_inr: unitPrice,
        quantity: qty,
        personalisation_note: String(item.personalisation_note ?? ''),
        image_url: prod.images?.[0]?.image_url ?? '',
      });
    }

    const shippingInr = subtotalInr >= 2499 ? 0 : 149;
    let discountInr = 0;

    if (coupon_code) {
      const coupons = await getActiveCoupons();
      const coupon = coupons.find((c) => c.code.toUpperCase() === coupon_code && c.is_active);
      if (coupon && subtotalInr >= coupon.min_order_inr) {
        discountInr =
          coupon.discount_type === 'percentage'
            ? Math.round((subtotalInr * coupon.discount_value) / 100)
            : Math.min(subtotalInr, coupon.discount_value);
      }
    }

    const totalInr = Math.max(1, subtotalInr + shippingInr - discountInr);
    const amountPaise = Math.round(totalInr * 100);
    const orderNumber = `HC-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const razorpay = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const rzpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: orderNumber,
      notes: {
        customer_email,
        order_number: orderNumber,
      },
    });

    // Persist pending order & payment in Supabase if configured
    const supabaseServer = await createServerSupabaseClient();
    const adminDb = createAdminSupabaseClient();
    const db = adminDb ?? supabaseServer;
    let savedOrderId: string = orderNumber;

    if (db) {
      const authUser = supabaseServer ? (await supabaseServer.auth.getUser()).data.user : null;

      const { data: orderRow, error: orderErr } = await db
        .from('orders')
        .insert({
          order_number: orderNumber,
          user_id: authUser?.id ?? null,
          customer_email,
          customer_name,
          customer_phone,
          shipping_address,
          subtotal_inr: subtotalInr,
          shipping_inr: shippingInr,
          discount_inr: discountInr,
          total_inr: totalInr,
          coupon_code,
          order_status: 'pending_payment',
          payment_status: 'pending',
        })
        .select('id')
        .single();

      if (!orderErr && orderRow) {
        savedOrderId = orderRow.id;
        await db.from('order_items').insert(
          resolvedItems.map((ri) => ({
            order_id: orderRow.id,
            ...ri,
          }))
        );
        await db.from('payments').insert({
          order_id: orderRow.id,
          provider: 'razorpay',
          razorpay_order_id: rzpOrder.id,
          amount_inr: totalInr,
          currency: 'INR',
          status: 'created',
        });
      }
    }

    return NextResponse.json({
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      razorpayOrderId: rzpOrder.id,
      amountPaise,
      currency: 'INR',
      orderId: savedOrderId,
      orderNumber,
      totalInr,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Unable to create Razorpay payment order.',
      },
      { status: 500 }
    );
  }
}
