'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useAuth } from '@/context/AuthContext';
import { DEMO_CATEGORIES } from '@/lib/data/demo-catalog';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop All', hasDropdown: true },
  { href: '/watch-and-shop', label: 'Watch & Shop' },
  { href: '/personalised-gifts', label: 'Personalised Gifts' },
  { href: '/artisans', label: 'Artisans' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const { user, isAdmin } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#382C25]/10 bg-[#F8F4EC]/92 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18 sm:h-20">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="lg:hidden rounded-full p-2 text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Brand */}
        <Link href="/" className="group flex flex-col items-start">
          <span className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-[0.14em] text-[#382C25] leading-none">
            HANDCRAFTS
          </span>
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#B66B4D] mt-1">
            Art Made With Love.
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`relative inline-flex items-center gap-1 py-2 text-[13px] font-medium tracking-wider uppercase transition-colors ${
                      active ? 'text-[#B66B4D]' : 'text-[#382C25] hover:text-[#B66B4D]'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B66B4D]"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px]"
                      >
                        <div className="rounded-2xl border border-[#382C25]/12 bg-[#FFFDF8] p-6 shadow-2xl">
                          <div className="mb-3 flex items-center justify-between border-b border-[#382C25]/10 pb-2.5">
                            <span className="font-editorial text-lg font-medium text-[#382C25]">
                              Explore 12 Craft Categories
                            </span>
                            <Link
                              href="/categories"
                              onClick={() => setDropdownOpen(false)}
                              className="text-xs font-medium uppercase tracking-widest text-[#B66B4D] hover:underline"
                            >
                              All Categories →
                            </Link>
                          </div>
                          <div className="grid grid-cols-3 gap-2.5">
                            {DEMO_CATEGORIES.map((cat) => (
                              <Link
                                key={cat.id}
                                href={`/categories/${cat.slug}`}
                                onClick={() => setDropdownOpen(false)}
                                className="rounded-lg px-3 py-2 text-xs font-medium text-[#382C25] hover:bg-[#EDE4D7]/70 hover:text-[#B66B4D] transition-colors"
                              >
                                {cat.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[13px] font-medium tracking-wider uppercase transition-colors ${
                  active ? 'text-[#B66B4D]' : 'text-[#382C25] hover:text-[#B66B4D]'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B66B4D]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search handmade crafts"
            className="rounded-full p-2 text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative rounded-full p-2 text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#737B55] text-[10px] font-semibold text-[#FFFDF8]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            aria-label={user ? 'My Account' : 'Sign In'}
            className="hidden sm:inline-flex rounded-full p-2 text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              aria-label="Admin Dashboard"
              title="Admin Dashboard"
              className="hidden sm:inline-flex rounded-full p-2 text-[#B66B4D] hover:bg-[#EDE4D7] transition-colors"
            >
              <ShieldCheck className="h-[18px] w-[18px]" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative inline-flex items-center gap-1.5 rounded-full bg-[#382C25] px-3.5 py-2 text-xs font-medium text-[#FFFDF8] hover:bg-[#B66B4D] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <motion.span
              key={cartCount}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            >
              {cartCount}
            </motion.span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#382C25]/10 bg-[#FFFDF8]"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3"
            >
              <Search className="h-4 w-4 text-[#6E5D53]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search terracotta, macramé, resin tray, stoneware mugs..."
                autoFocus
                className="flex-1 bg-transparent text-sm text-[#382C25] placeholder:text-[#6E5D53]/70 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#B66B4D] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#FFFDF8] hover:bg-[#9B563B] transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#6E5D53] hover:text-[#382C25]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#382C25]/45 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-[#F8F4EC] p-6 shadow-2xl overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#382C25]/15 pb-4">
                <div>
                  <p className="font-editorial text-2xl font-semibold tracking-[0.14em] text-[#382C25]">
                    HANDCRAFTS
                  </p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#B66B4D]">
                    Art Made With Love.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-2 text-[#382C25] hover:bg-[#EDE4D7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-[#382C25] hover:bg-[#EDE4D7]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/categories"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-[#382C25] hover:bg-[#EDE4D7]"
                >
                  All 12 Categories
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-[#382C25] hover:bg-[#EDE4D7]"
                >
                  Account & Orders
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-[#B66B4D] hover:bg-[#EDE4D7]"
                >
                  Admin Studio
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
