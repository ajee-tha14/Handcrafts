import { NextRequest, NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/admin-auth';
import { slugify } from '@/lib/utils';

export async function POST(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const name = String(body.name ?? '').trim();
  const slug = slugify(String(body.slug || name));
  const category_id = String(body.category_id ?? '');
  const artisan_id = body.artisan_id ? String(body.artisan_id) : null;
  const price_inr = Number(body.price_inr ?? 0);
  const discount_price_inr = body.discount_price_inr ? Number(body.discount_price_inr) : null;
  const stock_quantity = Math.max(0, Number(body.stock_quantity ?? 10));
  const image_url = String(body.image_url ?? '/images/cat-decor.jpg').trim();

  if (!name || !category_id || price_inr <= 0) {
    return NextResponse.json(
      { error: 'Product name, category, and positive INR price are required.' },
      { status: 400 }
    );
  }

  const { data: product, error } = await auth.db
    .from('products')
    .insert({
      name,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      subtitle: String(body.subtitle ?? ''),
      description: String(body.description ?? ''),
      category_id,
      artisan_id,
      price_inr,
      discount_price_inr,
      materials: String(body.materials ?? ''),
      dimensions: String(body.dimensions ?? ''),
      care_instructions: String(body.care_instructions ?? ''),
      stock_quantity,
      status: stock_quantity === 0 ? 'out_of_stock' : String(body.status ?? 'active'),
      is_featured: Boolean(body.is_featured),
      is_bestseller: Boolean(body.is_bestseller),
      is_trending: Boolean(body.is_trending),
      is_new_arrival: Boolean(body.is_new_arrival ?? true),
      is_personalisable: Boolean(body.is_personalisable),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  if (image_url && product) {
    await auth.db.from('product_images').insert({
      product_id: product.id,
      image_url,
      alt_text: name,
      is_primary: true,
      sort_order: 1,
    });
  }

  return NextResponse.json({ product }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const id = String(body.id ?? '');
  if (!id) return NextResponse.json({ error: 'Product ID required.' }, { status: 400 });

  const updates: Record<string, unknown> = {};
  const allowedFields = [
    'name',
    'subtitle',
    'description',
    'price_inr',
    'discount_price_inr',
    'stock_quantity',
    'status',
    'materials',
    'dimensions',
    'is_featured',
    'is_bestseller',
    'is_trending',
    'is_new_arrival',
  ];

  for (const f of allowedFields) {
    if (body[f] !== undefined) updates[f] = body[f];
  }

  const { data, error } = await auth.db
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ product: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: 'Product ID required.' }, { status: 400 });

  const { error } = await auth.db.from('products').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ deleted: true });
}
