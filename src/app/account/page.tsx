'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  CheckCircle2,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/utils';
import type { Address, Order } from '@/types/ecommerce';

type AuthMode = 'login' | 'register' | 'forgot';
type AccountTab = 'profile' | 'orders' | 'addresses' | 'wishlist';

export default function AccountPage() {
  const { user, profile, isAdmin, isLoading, supabaseReady, refreshAuth, signOut } = useAuth();
  const { wishlist, moveWishlistToCart, toggleWishlist } = useStore();

  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authFeedback, setAuthFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [tab, setTab] = useState<AccountTab>('profile');
  const [editName, setEditName] = useState<string | null>(null);
  const [editPhone, setEditPhone] = useState<string | null>(null);
  const [profileMsg, setProfileMsg] = useState('');

  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [newAddress, setNewAddress] = useState({
    full_name: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
  });

  const loadAccountData = useCallback(async () => {
    if (!user || !supabaseReady) return;
    const supabase = createClient();
    if (!supabase) return;

    const [{ data: ordData }, { data: addrData }] = await Promise.all([
      supabase
        .from('orders')
        .select('*, items:order_items(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),
      supabase.from('addresses').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
    ]);

    setOrders((ordData as Order[]) ?? []);
    setAddresses((addrData as Address[]) ?? []);
  }, [supabaseReady, user]);

  useEffect(() => {
    Promise.resolve().then(() => loadAccountData());
  }, [loadAccountData]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setAuthFeedback({
        ok: false,
        text: 'Supabase credentials are not configured in .env.local yet.',
      });
      return;
    }

    setAuthBusy(true);
    setAuthFeedback(null);

    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await refreshAuth();
      } else if (authMode === 'register') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        setAuthFeedback({
          ok: true,
          text: 'Account created! Please check your email to confirm (or sign in if email confirmation is disabled).',
        });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/account`,
        });
        if (error) throw error;
        setAuthFeedback({
          ok: true,
          text: 'Password reset link sent to your email address.',
        });
      }
    } catch (err) {
      setAuthFeedback({
        ok: false,
        text: err instanceof Error ? err.message : 'Authentication error.',
      });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase || !user) return;
    setProfileMsg('');
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: editName ?? profile?.full_name ?? '',
        phone: editPhone ?? profile?.phone ?? '',
        email: user.email,
      });
    if (error) {
      setProfileMsg(error.message);
    } else {
      setProfileMsg('Profile saved.');
      await refreshAuth();
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase || !user) return;
    const { error } = await supabase.from('addresses').insert({
      ...newAddress,
      user_id: user.id,
      country: 'India',
      is_default: addresses.length === 0,
    });
    if (!error) {
      setNewAddress({
        full_name: '',
        phone: '',
        address_line1: '',
        address_line2: '',
        city: '',
        state: '',
        postal_code: '',
      });
      await loadAccountData();
    }
  };

  const handleDeleteAddress = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from('addresses').delete().eq('id', id);
    await loadAccountData();
  };

  if (isLoading) {
    return <div className="p-16 text-center text-sm text-[#6E5D53]">Loading account...</div>;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-3xl border border-[#382C25]/12 bg-[#FFFDF8] p-8 sm:p-10 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Customer Sanctuary
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25]">
            {authMode === 'login'
              ? 'Welcome Back'
              : authMode === 'register'
              ? 'Create Your Account'
              : 'Reset Password'}
          </h1>

          {!supabaseReady && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#B66B4D]/30 bg-[#EDE4D7]/70 p-4 text-xs text-[#382C25]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#B66B4D] mt-0.5" />
              <span>
                Supabase Auth is waiting for credentials. Add{' '}
                <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code> to enable
                live customer sign-in.
              </span>
            </div>
          )}

          <div className="mt-6 flex gap-2 rounded-full bg-[#F8F4EC] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`flex-1 rounded-full py-2 transition-colors ${
                authMode === 'login' ? 'bg-[#382C25] text-[#FFFDF8]' : 'text-[#6E5D53]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('register')}
              className={`flex-1 rounded-full py-2 transition-colors ${
                authMode === 'register' ? 'bg-[#382C25] text-[#FFFDF8]' : 'text-[#6E5D53]'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('forgot')}
              className={`flex-1 rounded-full py-2 transition-colors ${
                authMode === 'forgot' ? 'bg-[#382C25] text-[#FFFDF8]' : 'text-[#6E5D53]'
              }`}
            >
              Forgot
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            {authMode === 'register' && (
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
            )}

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />

            {authMode !== 'forgot' && (
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (min. 6 characters)"
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full rounded-full bg-[#B66B4D] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#9B563B] disabled:opacity-60 transition-colors"
            >
              {authBusy
                ? 'Please wait...'
                : authMode === 'login'
                ? 'Sign In'
                : authMode === 'register'
                ? 'Create Account'
                : 'Send Reset Link'}
            </button>

            {authFeedback && (
              <p
                className={`flex items-start gap-2 text-xs ${
                  authFeedback.ok ? 'text-[#737B55]' : 'text-[#B66B4D]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{authFeedback.text}</span>
              </p>
            )}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#382C25]/12 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            My Account
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-medium text-[#382C25]">
            Namaste, {profile?.full_name || user.email}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B66B4D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFDF8]"
            >
              <ShieldCheck className="h-4 w-4" /> Open Admin Studio
            </Link>
          )}
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#382C25]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#382C25] hover:bg-[#EDE4D7]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
          { id: 'addresses', label: `Addresses (${addresses.length})`, icon: MapPin },
          { id: 'wishlist', label: `Wishlist (${wishlist.length})`, icon: Heart },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as AccountTab)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                tab === item.id
                  ? 'bg-[#382C25] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] border border-[#382C25]/15 text-[#382C25] hover:bg-[#EDE4D7]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {tab === 'profile' && (
          <form
            onSubmit={handleProfileSave}
            className="max-w-xl space-y-4 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7"
          >
            <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
              Profile Details
            </h2>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Email
              </label>
              <input
                type="email"
                disabled
                value={user.email ?? ''}
                className="mt-1.5 w-full rounded-xl border border-[#382C25]/10 bg-[#EDE4D7]/50 px-4 py-3 text-sm text-[#6E5D53]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Full Name
              </label>
              <input
                type="text"
                value={editName ?? profile?.full_name ?? ''}
                onChange={(e) => setEditName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Phone Number
              </label>
              <input
                type="tel"
                value={editPhone ?? profile?.phone ?? ''}
                onChange={(e) => setEditPhone(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#382C25] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D]"
            >
              Save Profile
            </button>
            {profileMsg && <p className="text-xs text-[#737B55]">{profileMsg}</p>}
          </form>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-10 text-center text-sm text-[#6E5D53]">
                You haven&apos;t placed an order yet.
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#382C25]/10 pb-4">
                    <div>
                      <p className="font-editorial text-2xl font-medium text-[#382C25]">
                        Order {ord.order_number}
                      </p>
                      <p className="text-xs text-[#6E5D53]">
                        Placed {new Date(ord.created_at).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-[#EDE4D7] px-3 py-1 font-semibold uppercase tracking-wider text-[#382C25]">
                        {ord.order_status.replace('_', ' ')}
                      </span>
                      <span className="rounded-full bg-[#737B55]/15 px-3 py-1 font-semibold uppercase tracking-wider text-[#737B55]">
                        Payment: {ord.payment_status}
                      </span>
                      <span className="font-semibold text-[#382C25]">
                        {formatINR(ord.total_inr)}
                      </span>
                    </div>
                  </div>
                  {ord.tracking_number && (
                    <p className="mt-3 text-xs text-[#B66B4D]">
                      Tracking Reference: <strong>{ord.tracking_number}</strong>
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'addresses' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddAddress}
              className="lg:col-span-5 space-y-3 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6"
            >
              <h2 className="flex items-center gap-2 font-editorial text-2xl font-medium text-[#382C25]">
                <Plus className="h-4 w-4 text-[#B66B4D]" /> Add New Address
              </h2>
              <input
                type="text"
                required
                placeholder="Recipient Name"
                value={newAddress.full_name}
                onChange={(e) => setNewAddress({ ...newAddress, full_name: e.target.value })}
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone"
                value={newAddress.phone}
                onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Address Line 1"
                value={newAddress.address_line1}
                onChange={(e) => setNewAddress({ ...newAddress, address_line1: e.target.value })}
                className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="State"
                  value={newAddress.state}
                  onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="PIN"
                  value={newAddress.postal_code}
                  onChange={(e) => setNewAddress({ ...newAddress, postal_code: e.target.value })}
                  className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#382C25] py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D]"
              >
                Save Address
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="flex items-start justify-between rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-5"
                >
                  <div className="text-sm">
                    <p className="font-semibold text-[#382C25]">{addr.full_name}</p>
                    <p className="text-[#6E5D53]">
                      {addr.address_line1}
                      {addr.address_line2 ? `, ${addr.address_line2}` : ''}
                    </p>
                    <p className="text-[#6E5D53]">
                      {addr.city}, {addr.state} — {addr.postal_code}
                    </p>
                    <p className="mt-1 text-xs text-[#6E5D53]">{addr.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="p-2 text-[#6E5D53] hover:text-[#B66B4D]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'wishlist' && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wishlist.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-4 space-y-3"
              >
                <img
                  src={p.images?.[0]?.image_url ?? '/images/cat-decor.jpg'}
                  alt={p.name}
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
                <p className="font-editorial text-xl font-medium text-[#382C25]">{p.name}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => moveWishlistToCart(p)}
                    className="flex-1 rounded-full bg-[#382C25] py-2 text-xs font-semibold text-[#FFFDF8]"
                  >
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p)}
                    className="rounded-full border border-[#382C25]/20 px-3 py-2 text-xs"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
