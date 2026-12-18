import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const product_id = String(body.product_id ?? '').trim();
    const reviewer_name = String(body.reviewer_name ?? '').trim();
    const rating = Number(body.rating ?? 5);
    const title = String(body.title ?? '').trim();
    const comment = String(body.comment ?? '').trim();

    if (!product_id || !comment || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Invalid review details.' }, { status: 400 });
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            'Supabase is not configured in .env.local. Sign in with Supabase configured to submit persisted reviews.',
        },
        { status: 503 }
      );
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Please sign in to your account before publishing a review.' },
        { status: 401 }
      );
    }

    const { data, error } = await supabase
      .from('reviews')
      .insert({
        product_id,
        user_id: user.id,
        reviewer_name: reviewer_name || user.email || 'Verified Customer',
        rating,
        title,
        comment,
        is_approved: true,
        is_demo: false,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ review: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
