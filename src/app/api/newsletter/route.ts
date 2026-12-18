import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    const normalized = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalized || !normalized.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            'Supabase is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to store subscribers.',
        },
        { status: 503 }
      );
    }

    const { error } = await supabase
      .from('newsletter_subscribers')
      .upsert({ email: normalized, status: 'subscribed' }, { onConflict: 'email' });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { message: 'Subscribed! Watch your inbox for our next studio dispatch.' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
