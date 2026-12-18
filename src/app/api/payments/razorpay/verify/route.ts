import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isRazorpayConfigured } from '@/lib/env';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    if (!isRazorpayConfigured()) {
      return NextResponse.json(
        { verified: false, error: 'Razorpay secret is not configured on the server.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const razorpay_order_id = String(body.razorpay_order_id ?? '');
    const razorpay_payment_id = String(body.razorpay_payment_id ?? '');
    const razorpay_signature = String(body.razorpay_signature ?? '');
    const order_id = String(body.order_id ?? '');

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { verified: false, error: 'Missing Razorpay payment signature fields.' },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const sigBuffer = Buffer.from(razorpay_signature, 'utf8');
    const expBuffer = Buffer.from(expectedSignature, 'utf8');
    const valid =
      sigBuffer.length === expBuffer.length &&
      crypto.timingSafeEqual(sigBuffer, expBuffer);

    const db = createAdminSupabaseClient() ?? (await createServerSupabaseClient());

    if (!valid) {
      if (db && order_id) {
        await db
          .from('payments')
          .update({ status: 'failed' })
          .eq('razorpay_order_id', razorpay_order_id);
        await db
          .from('orders')
          .update({ payment_status: 'failed' })
          .eq('id', order_id);
      }
      return NextResponse.json(
        { verified: false, error: 'Cryptographic payment signature verification failed.' },
        { status: 400 }
      );
    }

    let orderNumber = order_id;

    if (db) {
      await db
        .from('payments')
        .update({
          razorpay_payment_id,
          razorpay_signature,
          status: 'captured',
          verified_at: new Date().toISOString(),
        })
        .eq('razorpay_order_id', razorpay_order_id);

      const { data: updatedOrder } = await db
        .from('orders')
        .update({
          payment_status: 'paid',
          order_status: 'confirmed',
        })
        .eq('id', order_id)
        .select('order_number')
        .maybeSingle();

      if (updatedOrder?.order_number) {
        orderNumber = updatedOrder.order_number;
      }
    }

    return NextResponse.json({
      verified: true,
      orderNumber,
      paymentId: razorpay_payment_id,
    });
  } catch {
    return NextResponse.json(
      { verified: false, error: 'Internal error during payment verification.' },
      { status: 500 }
    );
  }
}
