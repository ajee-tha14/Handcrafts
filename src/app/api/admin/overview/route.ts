import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/admin-auth';

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) return auth.response;

  const { db } = auth;

  const [
    { data: products },
    { data: categories },
    { data: orders },
    { data: customers },
    { data: coupons },
    { data: reviews },
    { data: artisans },
    { data: banners },
    { data: videos },
    { data: giftRequests },
  ] = await Promise.all([
    db.from('products').select('*, category:categories(name), images:product_images(*)').order('created_at', { ascending: false }),
    db.from('categories').select('*').order('display_order', { ascending: true }),
    db.from('orders').select('*').order('created_at', { ascending: false }),
    db.from('profiles').select('*').order('created_at', { ascending: false }),
    db.from('coupons').select('*').order('created_at', { ascending: false }),
    db.from('reviews').select('*, product:products(name)').order('created_at', { ascending: false }),
    db.from('artisans').select('*').order('created_at', { ascending: false }),
    db.from('homepage_banners').select('*').order('sort_order', { ascending: true }),
    db.from('videos').select('*').order('sort_order', { ascending: true }),
    db.from('gift_custom_requests').select('*').order('created_at', { ascending: false }),
  ]);

  const paidOrders = (orders ?? []).filter((o) => o.payment_status === 'paid');
  const totalSalesInr = paidOrders.reduce((sum, o) => sum + Number(o.total_inr ?? 0), 0);

  return NextResponse.json({
    metrics: {
      totalProducts: (products ?? []).length,
      totalCustomers: (customers ?? []).length,
      totalOrders: (orders ?? []).length,
      totalSalesInr,
    },
    products: products ?? [],
    categories: categories ?? [],
    orders: orders ?? [],
    customers: customers ?? [],
    coupons: coupons ?? [],
    reviews: reviews ?? [],
    artisans: artisans ?? [],
    banners: banners ?? [],
    videos: videos ?? [],
    giftRequests: giftRequests ?? [],
  });
}
