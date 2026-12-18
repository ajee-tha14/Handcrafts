import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ items: [] });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ items: [] });

  const { data: cartRow } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!cartRow) return NextResponse.json({ items: [] });

  const { data: items } = await supabase
    .from('cart_items')
    .select('*, product:products(*, images:product_images(*)), variant:product_variants(*)')
    .eq('cart_id', cartRow.id);

  return NextResponse.json({ items: items ?? [] });
}

export async function POST(req: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ ok: false }, { status: 503 });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const product_id = String(body.product_id ?? '');
  const variant_id = body.variant_id ? String(body.variant_id) : null;
  const quantity = Math.max(1, Number(body.quantity ?? 1));
  const personalisation_note = String(body.personalisation_note ?? '');

  let { data: cartRow } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!cartRow) {
    const { data: created } = await supabase
      .from('carts')
      .insert({ user_id: user.id })
      .select('id')
      .single();
    cartRow = created;
  }

  if (!cartRow) return NextResponse.json({ error: 'Cart unavailable' }, { status: 500 });

  const { error } = await supabase.from('cart_items').insert({
    cart_id: cartRow.id,
    product_id,
    variant_id,
    quantity,
    personalisation_note,
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ ok: false });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data: cartRow } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (cartRow) {
    await supabase.from('cart_items').delete().eq('cart_id', cartRow.id);
  }
  return NextResponse.json({ ok: true });
}
