import { NextRequest, NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/admin-auth';
import { slugify } from '@/lib/utils';

const ALLOWED_TABLES = new Set([
  'categories',
  'coupons',
  'reviews',
  'artisans',
  'homepage_banners',
  'videos',
  'gift_custom_requests',
]);

export async function POST(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { table, payload } = await req.json();
  if (!ALLOWED_TABLES.has(table) || !payload) {
    return NextResponse.json({ error: 'Invalid resource table or payload.' }, { status: 400 });
  }

  const record = { ...payload };
  if ((table === 'categories' || table === 'artisans' || table === 'videos') && !record.slug) {
    record.slug = `${slugify(record.name || record.title || 'item')}-${Date.now().toString().slice(-4)}`;
  }

  const { data, error } = await auth.db.from(table).insert(record).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { table, id, payload } = await req.json();
  if (!ALLOWED_TABLES.has(table) || !id || !payload) {
    return NextResponse.json({ error: 'Invalid resource update request.' }, { status: 400 });
  }

  const { data, error } = await auth.db
    .from(table)
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { table, id } = await req.json();
  if (!ALLOWED_TABLES.has(table) || !id) {
    return NextResponse.json({ error: 'Invalid resource delete request.' }, { status: 400 });
  }

  const { error } = await auth.db.from(table).delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ deleted: true });
}
