'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Film,
  Gift,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Package,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Tag,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/lib/utils';

type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'coupons'
  | 'reviews'
  | 'artisans'
  | 'banners'
  | 'videos'
  | 'gifts';

interface OverviewPayload {
  metrics: {
    totalProducts: number;
    totalCustomers: number;
    totalOrders: number;
    totalSalesInr: number;
  };
  products: Array<{
    id: string;
    name: string;
    price_inr: number;
    discount_price_inr?: number | null;
    stock_quantity: number;
    status: string;
    category?: { name: string };
    images?: Array<{ image_url: string }>;
  }>;
  categories: Array<{ id: string; name: string; slug: string; is_active: boolean }>;
  orders: Array<{
    id: string;
    order_number: string;
    customer_name: string;
    customer_email: string;
    total_inr: number;
    order_status: string;
    payment_status: string;
    tracking_number?: string | null;
    created_at: string;
  }>;
  customers: Array<{
    id: string;
    full_name: string | null;
    email: string | null;
    phone: string | null;
    created_at: string;
  }>;
  coupons: Array<{
    id: string;
    code: string;
    description: string;
    discount_type: string;
    discount_value: number;
    min_order_inr: number;
    is_active: boolean;
  }>;
  reviews: Array<{
    id: string;
    reviewer_name: string;
    rating: number;
    title: string;
    comment: string;
    is_approved: boolean;
    product?: { name: string };
  }>;
  artisans: Array<{
    id: string;
    name: string;
    speciality: string;
    location: string;
    years_experience: number;
  }>;
  banners: Array<{
    id: string;
    title: string;
    placement: string;
    cta_href: string;
    is_active: boolean;
  }>;
  videos: Array<{
    id: string;
    title: string;
    category_tag: string;
    duration_seconds: number;
    is_featured: boolean;
  }>;
  giftRequests: Array<{
    id: string;
    customer_name: string;
    customer_email: string;
    occasion: string;
    personalisation_text: string;
    status: string;
    created_at: string;
  }>;
}

export default function AdminDashboardPage() {
  const { user, isAdmin, isLoading, supabaseReady } = useAuth();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [error, setError] = useState('');

  // Product creation state
  const [newProd, setNewProd] = useState({
    name: '',
    subtitle: '',
    description: '',
    category_id: '',
    price_inr: '',
    discount_price_inr: '',
    stock_quantity: '10',
    materials: '',
    dimensions: '',
    image_url: '/images/cat-decor.jpg',
  });
  const [uploadingImg, setUploadingImg] = useState(false);

  // Simple forms for other resources
  const [newCatName, setNewCatName] = useState('');
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    description: '',
    discount_type: 'percentage',
    discount_value: '10',
    min_order_inr: '999',
  });
  const [newArtisan, setNewArtisan] = useState({
    name: '',
    speciality: '',
    location: '',
    bio: '',
    avatar_url: '/images/artisan-1.jpg',
  });
  const [newBanner, setNewBanner] = useState({
    title: '',
    subtitle: '',
    cta_label: 'Shop Collection',
    cta_href: '/shop',
    image_url: '/images/hero-atelier.jpg',
    placement: 'hero',
  });
  const [newVideo, setNewVideo] = useState({
    title: '',
    caption: '',
    category_tag: 'Behind the Scenes',
    video_url: '',
    thumbnail_url: '/images/cat-pottery.jpg',
  });

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    setError('');
    try {
      const res = await fetch('/api/admin/overview');
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Could not load admin dashboard.');
      } else {
        setData(json);
        if (json.categories?.[0]?.id && !newProd.category_id) {
          setNewProd((prev) => ({ ...prev, category_id: json.categories[0].id }));
        }
      }
    } catch {
      setError('Failed to connect to admin API.');
    } finally {
      setLoadingData(false);
    }
  }, [newProd.category_id]);

  useEffect(() => {
    if (user && isAdmin) {
      Promise.resolve().then(() => loadDashboard());
    }
  }, [isAdmin, loadDashboard, user]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const json = await res.json();
      if (res.ok && json.url) {
        setNewProd((p) => ({ ...p, image_url: json.url }));
      } else {
        alert(json.error || 'Upload failed.');
      }
    } finally {
      setUploadingImg(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProd),
    });
    if (res.ok) {
      setNewProd((p) => ({
        ...p,
        name: '',
        subtitle: '',
        description: '',
        price_inr: '',
        discount_price_inr: '',
        materials: '',
        dimensions: '',
      }));
      loadDashboard();
    } else {
      const json = await res.json();
      alert(json.error || 'Failed to add product.');
    }
  };

  const handleUpdateProduct = async (id: string, updates: Record<string, unknown>) => {
    await fetch('/api/admin/products', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...updates }),
    });
    loadDashboard();
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Delete this product permanently?')) return;
    await fetch('/api/admin/products', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    loadDashboard();
  };

  const handleOrderStatus = async (id: string, order_status: string) => {
    await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, order_status }),
    });
    loadDashboard();
  };

  const resourceAction = async (
    method: 'POST' | 'PATCH' | 'DELETE',
    table: string,
    body: Record<string, unknown>
  ) => {
    await fetch('/api/admin/resources', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ table, ...body }),
    });
    loadDashboard();
  };

  if (isLoading) {
    return <div className="p-16 text-center text-sm text-[#6E5D53]">Verifying permissions...</div>;
  }

  if (!supabaseReady || !user || !isAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <div className="rounded-3xl border border-[#B66B4D]/30 bg-[#FFFDF8] p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EDE4D7]">
            <ShieldAlert className="h-7 w-7 text-[#B66B4D]" />
          </div>
          <h1 className="mt-4 font-editorial text-4xl font-medium text-[#382C25]">
            Restricted Admin Studio
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6E5D53]">
            {!supabaseReady
              ? 'Configure Supabase credentials in .env.local and run the SQL migrations first.'
              : !user
              ? 'Sign in with an authorised administrator account to access inventory, orders, and content controls.'
              : 'Your account does not have administrator privileges in the admin_users table.'}
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link
              href="/account"
              className="rounded-full bg-[#382C25] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D]"
            >
              Go to Sign In
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#382C25]/25 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#382C25]"
            >
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products & Inventory', icon: Package },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'coupons', label: 'Coupons', icon: Tag },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'artisans', label: 'Artisans', icon: Users },
    { id: 'banners', label: 'Banners', icon: ImageIcon },
    { id: 'videos', label: 'Watch & Shop', icon: Film },
    { id: 'gifts', label: 'Gift Enquiries', icon: Gift },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#382C25]/12 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Authorised Atelier Control
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-medium text-[#382C25]">
            HANDCRAFTS Admin Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={loadDashboard}
          className="rounded-full border border-[#382C25]/20 px-5 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#EDE4D7]"
        >
          {loadingData ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl bg-[#B66B4D]/15 p-4 text-xs text-[#9B563B]">{error}</div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                tab === t.id
                  ? 'bg-[#382C25] text-[#FFFDF8]'
                  : 'border border-[#382C25]/15 bg-[#FFFDF8] text-[#382C25] hover:bg-[#EDE4D7]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {data && (
        <div className="mt-8">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard label="Total Products" value={String(data.metrics.totalProducts)} />
                <MetricCard label="Total Customers" value={String(data.metrics.totalCustomers)} />
                <MetricCard label="Total Orders" value={String(data.metrics.totalOrders)} />
                <MetricCard
                  label="Verified Sales"
                  value={formatINR(data.metrics.totalSalesInr)}
                />
              </div>

              <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6">
                <h2 className="font-editorial text-2xl font-medium text-[#382C25]">
                  Recent Orders
                </h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#382C25]/10 text-[#6E5D53] uppercase">
                      <tr>
                        <th className="py-2.5 pr-4">Order #</th>
                        <th className="py-2.5 pr-4">Customer</th>
                        <th className="py-2.5 pr-4">Total</th>
                        <th className="py-2.5 pr-4">Payment</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#382C25]/8">
                      {data.orders.slice(0, 8).map((o) => (
                        <tr key={o.id}>
                          <td className="py-3 pr-4 font-semibold">{o.order_number}</td>
                          <td className="py-3 pr-4">{o.customer_name}</td>
                          <td className="py-3 pr-4">{formatINR(o.total_inr)}</td>
                          <td className="py-3 pr-4 uppercase">{o.payment_status}</td>
                          <td className="py-3 uppercase">{o.order_status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS & INVENTORY */}
          {tab === 'products' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleCreateProduct}
                className="lg:col-span-4 space-y-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 h-fit"
              >
                <h2 className="flex items-center gap-2 font-editorial text-2xl font-medium">
                  <Plus className="h-4 w-4 text-[#B66B4D]" /> Add Product
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Product Name"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Subtitle"
                  value={newProd.subtitle}
                  onChange={(e) => setNewProd({ ...newProd, subtitle: e.target.value })}
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <select
                  value={newProd.category_id}
                  onChange={(e) => setNewProd({ ...newProd, category_id: e.target.value })}
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                >
                  {data.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    required
                    placeholder="Price ₹"
                    value={newProd.price_inr}
                    onChange={(e) => setNewProd({ ...newProd, price_inr: e.target.value })}
                    className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Sale ₹"
                    value={newProd.discount_price_inr}
                    onChange={(e) =>
                      setNewProd({ ...newProd, discount_price_inr: e.target.value })
                    }
                    className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Stock"
                    value={newProd.stock_quantity}
                    onChange={(e) => setNewProd({ ...newProd, stock_quantity: e.target.value })}
                    className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2.5 text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Materials (e.g. River Clay, Brass)"
                  value={newProd.materials}
                  onChange={(e) => setNewProd({ ...newProd, materials: e.target.value })}
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Dimensions"
                  value={newProd.dimensions}
                  onChange={(e) => setNewProd({ ...newProd, dimensions: e.target.value })}
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Full Product Description"
                  value={newProd.description}
                  onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                  className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-medium text-[#6E5D53] cursor-pointer">
                    <Upload className="h-3.5 w-3.5 text-[#B66B4D]" />
                    <span>{uploadingImg ? 'Uploading...' : 'Upload Image to Supabase Storage'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <input
                    type="text"
                    placeholder="Or Image URL"
                    value={newProd.image_url}
                    onChange={(e) => setNewProd({ ...newProd, image_url: e.target.value })}
                    className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#B66B4D] py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#9B563B]"
                >
                  Publish Product
                </button>
              </form>

              <div className="lg:col-span-8 space-y-3">
                {data.products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={prod.images?.[0]?.image_url ?? '/images/cat-decor.jpg'}
                        alt={prod.name}
                        className="h-14 w-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-editorial text-xl font-medium truncate">{prod.name}</p>
                        <p className="text-xs text-[#6E5D53]">
                          {prod.category?.name} · {formatINR(prod.discount_price_inr ?? prod.price_inr)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-xs text-[#6E5D53]">
                        Stock:
                        <input
                          type="number"
                          defaultValue={prod.stock_quantity}
                          onBlur={(e) =>
                            handleUpdateProduct(prod.id, {
                              stock_quantity: Number(e.target.value),
                            })
                          }
                          className="ml-1.5 w-16 rounded-lg border border-[#382C25]/15 bg-[#F8F4EC] px-2 py-1 text-xs"
                        />
                      </label>
                      <select
                        value={prod.status}
                        onChange={(e) =>
                          handleUpdateProduct(prod.id, { status: e.target.value })
                        }
                        className="rounded-lg border border-[#382C25]/15 bg-[#F8F4EC] px-2 py-1 text-xs"
                      >
                        <option value="active">Active</option>
                        <option value="out_of_stock">Out of Stock</option>
                        <option value="draft">Draft</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod.id)}
                        aria-label={`Delete ${prod.name}`}
                        className="p-2 text-[#6E5D53] hover:text-[#B66B4D]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {tab === 'categories' && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  resourceAction('POST', 'categories', {
                    payload: { name: newCatName, image_url: '/images/cat-decor.jpg', is_active: true },
                  });
                  setNewCatName('');
                }}
                className="flex max-w-md gap-2"
              >
                <input
                  type="text"
                  required
                  placeholder="New Category Name"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="flex-1 rounded-xl border border-[#382C25]/15 bg-[#FFFDF8] px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#382C25] px-6 py-2.5 text-xs font-semibold uppercase text-[#FFFDF8]"
                >
                  Add
                </button>
              </form>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4"
                  >
                    <div>
                      <p className="font-editorial text-xl font-medium">{cat.name}</p>
                      <p className="text-xs text-[#6E5D53]">/{cat.slug}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        resourceAction('PATCH', 'categories', {
                          id: cat.id,
                          payload: { is_active: !cat.is_active },
                        })
                      }
                      className="rounded-full bg-[#EDE4D7] px-3 py-1 text-xs font-semibold"
                    >
                      {cat.is_active ? 'Active' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === 'orders' && (
            <div className="space-y-3">
              {data.orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5"
                >
                  <div>
                    <p className="font-editorial text-2xl font-medium">{ord.order_number}</p>
                    <p className="text-xs text-[#6E5D53]">
                      {ord.customer_name} ({ord.customer_email}) · {formatINR(ord.total_inr)} ·
                      Payment: <strong>{ord.payment_status}</strong>
                    </p>
                  </div>
                  <select
                    value={ord.order_status}
                    onChange={(e) => handleOrderStatus(ord.id, e.target.value)}
                    className="rounded-xl border border-[#382C25]/20 bg-[#F8F4EC] px-3.5 py-2 text-xs font-semibold"
                  >
                    <option value="pending_payment">Pending Payment</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="crafting">Crafting in Studio</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* CUSTOMERS */}
          {tab === 'customers' && (
            <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#382C25]/10 text-[#6E5D53] uppercase">
                  <tr>
                    <th className="py-2.5 pr-4">Name</th>
                    <th className="py-2.5 pr-4">Email</th>
                    <th className="py-2.5 pr-4">Phone</th>
                    <th className="py-2.5">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#382C25]/8">
                  {data.customers.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3 pr-4 font-semibold">{c.full_name || '—'}</td>
                      <td className="py-3 pr-4">{c.email || '—'}</td>
                      <td className="py-3 pr-4">{c.phone || '—'}</td>
                      <td className="py-3">{new Date(c.created_at).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* COUPONS */}
          {tab === 'coupons' && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  resourceAction('POST', 'coupons', {
                    payload: {
                      ...newCoupon,
                      code: newCoupon.code.toUpperCase(),
                      discount_value: Number(newCoupon.discount_value),
                      min_order_inr: Number(newCoupon.min_order_inr),
                    },
                  });
                  setNewCoupon({
                    code: '',
                    description: '',
                    discount_type: 'percentage',
                    discount_value: '10',
                    min_order_inr: '999',
                  });
                }}
                className="grid gap-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 sm:grid-cols-5"
              >
                <input
                  type="text"
                  required
                  placeholder="CODE"
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2 text-xs uppercase"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newCoupon.description}
                  onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2 text-xs"
                />
                <select
                  value={newCoupon.discount_type}
                  onChange={(e) => setNewCoupon({ ...newCoupon, discount_type: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2 text-xs"
                >
                  <option value="percentage">Percentage %</option>
                  <option value="fixed">Fixed ₹</option>
                </select>
                <input
                  type="number"
                  required
                  placeholder="Value"
                  value={newCoupon.discount_value}
                  onChange={(e) => setNewCoupon({ ...newCoupon, discount_value: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#382C25] px-4 py-2 text-xs font-semibold uppercase text-[#FFFDF8]"
                >
                  Create Coupon
                </button>
              </form>

              <div className="grid gap-3 sm:grid-cols-3">
                {data.coupons.map((cup) => (
                  <div
                    key={cup.id}
                    className="flex items-center justify-between rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4"
                  >
                    <div>
                      <p className="font-semibold text-[#382C25]">{cup.code}</p>
                      <p className="text-xs text-[#6E5D53]">{cup.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resourceAction('DELETE', 'coupons', { id: cup.id })}
                      className="text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS */}
          {tab === 'reviews' && (
            <div className="space-y-3">
              {data.reviews.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5"
                >
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold text-[#B66B4D]">
                      {r.product?.name} · {r.rating}/5 Stars · {r.reviewer_name}
                    </p>
                    <p className="mt-1 text-sm text-[#382C25]">{r.comment}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        resourceAction('PATCH', 'reviews', {
                          id: r.id,
                          payload: { is_approved: !r.is_approved },
                        })
                      }
                      className="rounded-full bg-[#EDE4D7] px-3.5 py-1.5 text-xs font-semibold"
                    >
                      {r.is_approved ? 'Approved' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => resourceAction('DELETE', 'reviews', { id: r.id })}
                      className="p-2 text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ARTISANS */}
          {tab === 'artisans' && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  resourceAction('POST', 'artisans', { payload: newArtisan });
                  setNewArtisan({
                    name: '',
                    speciality: '',
                    location: '',
                    bio: '',
                    avatar_url: '/images/artisan-1.jpg',
                  });
                }}
                className="grid gap-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 sm:grid-cols-2"
              >
                <input
                  type="text"
                  required
                  placeholder="Artisan Name"
                  value={newArtisan.name}
                  onChange={(e) => setNewArtisan({ ...newArtisan, name: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Speciality"
                  value={newArtisan.speciality}
                  onChange={(e) => setNewArtisan({ ...newArtisan, speciality: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Location"
                  value={newArtisan.location}
                  onChange={(e) => setNewArtisan({ ...newArtisan, location: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Short Bio"
                  value={newArtisan.bio}
                  onChange={(e) => setNewArtisan({ ...newArtisan, bio: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 w-fit rounded-full bg-[#382C25] px-7 py-2.5 text-xs font-semibold uppercase text-[#FFFDF8]"
                >
                  Add Artisan Profile
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2">
                {data.artisans.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4"
                  >
                    <div>
                      <p className="font-editorial text-2xl font-medium">{a.name}</p>
                      <p className="text-xs text-[#6E5D53]">
                        {a.speciality} · {a.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resourceAction('DELETE', 'artisans', { id: a.id })}
                      className="text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BANNERS */}
          {tab === 'banners' && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  resourceAction('POST', 'homepage_banners', { payload: newBanner });
                  setNewBanner({
                    title: '',
                    subtitle: '',
                    cta_label: 'Shop Collection',
                    cta_href: '/shop',
                    image_url: '/images/hero-atelier.jpg',
                    placement: 'hero',
                  });
                }}
                className="grid gap-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 sm:grid-cols-2"
              >
                <input
                  type="text"
                  required
                  placeholder="Banner Heading"
                  value={newBanner.title}
                  onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Subtitle"
                  value={newBanner.subtitle}
                  onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-fit rounded-full bg-[#382C25] px-7 py-2.5 text-xs font-semibold uppercase text-[#FFFDF8]"
                >
                  Save Banner
                </button>
              </form>

              <div className="space-y-3">
                {data.banners.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4"
                  >
                    <div>
                      <p className="font-editorial text-2xl font-medium">{b.title}</p>
                      <p className="text-xs text-[#6E5D53]">Placement: {b.placement}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resourceAction('DELETE', 'homepage_banners', { id: b.id })}
                      className="text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WATCH & SHOP VIDEOS */}
          {tab === 'videos' && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  resourceAction('POST', 'videos', { payload: newVideo });
                  setNewVideo({
                    title: '',
                    caption: '',
                    category_tag: 'Behind the Scenes',
                    video_url: '',
                    thumbnail_url: '/images/cat-pottery.jpg',
                  });
                }}
                className="grid gap-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 sm:grid-cols-2"
              >
                <input
                  type="text"
                  required
                  placeholder="Reel Title"
                  value={newVideo.title}
                  onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Category Tag (e.g. Pottery Making)"
                  value={newVideo.category_tag}
                  onChange={(e) => setNewVideo({ ...newVideo, category_tag: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Video URL (optional)"
                  value={newVideo.video_url}
                  onChange={(e) => setNewVideo({ ...newVideo, video_url: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Thumbnail Image URL"
                  value={newVideo.thumbnail_url}
                  onChange={(e) => setNewVideo({ ...newVideo, thumbnail_url: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-fit rounded-full bg-[#382C25] px-7 py-2.5 text-xs font-semibold uppercase text-[#FFFDF8]"
                >
                  Add Watch &amp; Shop Reel
                </button>
              </form>

              <div className="grid gap-3 sm:grid-cols-2">
                {data.videos.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4"
                  >
                    <div>
                      <p className="font-editorial text-xl font-medium">{v.title}</p>
                      <p className="text-xs text-[#6E5D53]">{v.category_tag}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resourceAction('DELETE', 'videos', { id: v.id })}
                      className="text-[#6E5D53] hover:text-[#B66B4D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PERSONALISED GIFT ENQUIRIES */}
          {tab === 'gifts' && (
            <div className="space-y-3">
              {data.giftRequests.map((g) => (
                <div
                  key={g.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5"
                >
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B66B4D]">
                      {g.occasion} · {g.customer_name} ({g.customer_email})
                    </p>
                    <p className="mt-1 text-sm text-[#382C25]">{g.personalisation_text}</p>
                  </div>
                  <select
                    value={g.status}
                    onChange={(e) =>
                      resourceAction('PATCH', 'gift_custom_requests', {
                        id: g.id,
                        payload: { status: e.target.value },
                      })
                    }
                    className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2 text-xs font-semibold"
                  >
                    <option value="new">New</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="quoted">Quoted</option>
                    <option value="completed">Completed</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 shadow-xs">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E5D53]">{label}</p>
      <p className="mt-2 font-editorial text-4xl font-medium text-[#382C25]">{value}</p>
    </div>
  );
}
