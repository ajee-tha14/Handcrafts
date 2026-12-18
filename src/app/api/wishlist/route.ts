import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ items: [] });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ items: [] });

  const { data: wl } = await supabase
    .from('wishlists')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!wl) return NextResponse.json({ items: [] });

  const { data: rows } = await supabase
    .from('wishlist_items')
    .select('product:products(*, images:product_images(*), category:categories(*), variants:product_variants(*))')
    .eq('wishlist_id', wl.id);

  const items = (rows ?? []).map((r: { product: unknown }) => r.product).filter(Boolean);
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ ok: false }, { status: 503 });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { product_id } = await req.json();
  let { data: wl } = await supabase
    .from('wishlists')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!wl) {
    const { data: created } = await supabase
      .from('wishlists')
      .insert({ user_id: user.id })
      .select('id')
      .single();
    wl = created;
  }
  if (!wl) return NextResponse.json({ error: 'Wishlist unavailable' }, { status: 500 });

  const { error } = await supabase
    .from('wishlist_items')
    .upsert({ wishlist_id: wl.id, product_id }, { onConflict: 'wishlist_id,product_id' });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ ok: false });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { product_id } = await req.json();
  const { data: wl } = await supabase
    .from('wishlists')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (wl && product_id) {
    await supabase
      .from('wishlist_items')
      .delete()
      .eq('wishlist_id', wl.id)
      .eq('product_id', product_id);
  }
  return NextResponse.json({ ok: true });
}
