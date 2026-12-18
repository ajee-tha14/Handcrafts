import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const customer_name = String(body.customer_name ?? '').trim();
    const customer_email = String(body.customer_email ?? '').trim().toLowerCase();
    const customer_phone = String(body.customer_phone ?? '').trim();
    const occasion = String(body.occasion ?? '').trim();
    const personalisation_text = String(body.personalisation_text ?? '').trim();
    const gift_wrapping = Boolean(body.gift_wrapping ?? true);
    const gift_message = String(body.gift_message ?? '').trim();
    const budget_range = String(body.budget_range ?? '').trim();
    const base_product_id = body.base_product_id ? String(body.base_product_id) : null;

    if (!customer_name || !customer_email || !occasion || !personalisation_text) {
      return NextResponse.json(
        { error: 'Please complete name, email, occasion, and personalisation instructions.' },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            'Supabase is not configured in .env.local. Configure Supabase to save personalised gift enquiries.',
        },
        { status: 503 }
      );
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase.from('gift_custom_requests').insert({
      user_id: user?.id ?? null,
      customer_name,
      customer_email,
      customer_phone,
      occasion,
      base_product_id,
      personalisation_text,
      gift_wrapping,
      gift_message,
      budget_range,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      {
        message:
          'Your bespoke gifting request is saved! An artisan coordinator will confirm timeline and pricing within 24 hours.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
