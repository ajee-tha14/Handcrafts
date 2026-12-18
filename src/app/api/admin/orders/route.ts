import { NextRequest, NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/admin-auth';

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { id, order_status, tracking_number } = await req.json();
  if (!id) return NextResponse.json({ error: 'Order ID required.' }, { status: 400 });

  const updates: Record<string, unknown> = {};
  if (order_status) updates.order_status = order_status;
  if (tracking_number !== undefined) updates.tracking_number = tracking_number;

  const { data, error } = await auth.db
    .from('orders')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ order: data });
}
