import { NextRequest, NextResponse } from 'next/server';
import { getActiveCoupons } from '@/lib/data/catalog';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = String(body.code ?? '').trim().toUpperCase();
    const subtotalInr = Number(body.subtotal_inr ?? 0);

    if (!code) {
      return NextResponse.json({ error: 'Please enter a coupon code.' }, { status: 400 });
    }

    const coupons = await getActiveCoupons();
    const coupon = coupons.find((c) => c.code.toUpperCase() === code && c.is_active);

    if (!coupon) {
      return NextResponse.json({ error: `Coupon "${code}" was not found or has expired.` }, { status: 404 });
    }

    if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
      return NextResponse.json({ error: `Coupon "${code}" has expired.` }, { status: 400 });
    }

    if (subtotalInr < coupon.min_order_inr) {
      return NextResponse.json(
        {
          error: `Minimum order of ₹${coupon.min_order_inr.toLocaleString('en-IN')} required for ${coupon.code}.`,
        },
        { status: 400 }
      );
    }

    const discountInr =
      coupon.discount_type === 'percentage'
        ? Math.round((subtotalInr * coupon.discount_value) / 100)
        : Math.min(subtotalInr, coupon.discount_value);

    return NextResponse.json({
      valid: true,
      code: coupon.code,
      discount_inr: discountInr,
      message: `${coupon.code} applied! You saved ₹${discountInr.toLocaleString('en-IN')}.`,
    });
  } catch {
    return NextResponse.json({ error: 'Could not validate coupon.' }, { status: 400 });
  }
}
