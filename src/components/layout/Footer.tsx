'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Camera, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { DEMO_CATEGORIES } from '@/lib/data/demo-catalog';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(json.error || 'Could not subscribe right now.');
        return;
      }
      setStatus('success');
      setFeedback(json.message || 'Welcome to the HANDCRAFTS Atelier journal.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <footer className="border-t border-[#382C25]/15 bg-[#382C25] text-[#F8F4EC]">
      {/* Newsletter Ribbon */}
      <div className="border-b border-[#F8F4EC]/12 bg-[#2F241E] py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#B66B4D]">
              The Slow Craft Dispatch
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#FFFDF8]">
              Receive kiln openings, artisan stories & early access.
            </h2>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md">
            <div className="flex items-center rounded-full border border-[#F8F4EC]/25 bg-[#382C25] p-1.5 focus-within:border-[#B66B4D]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="flex-1 bg-transparent px-4 py-2 text-sm text-[#FFFDF8] placeholder:text-[#EDE4D7]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B66B4D] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#FFFDF8] hover:bg-[#9B563B] disabled:opacity-60 transition-colors"
              >
                {status === 'loading' ? 'Joining...' : 'Join'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            {feedback && (
              <p
                className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                  status === 'success' ? 'text-[#A8B685]' : 'text-[#E89B7E]'
                }`}
              >
                {status === 'success' && <CheckCircle2 className="h-3.5 w-3.5" />}
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-editorial text-3xl font-semibold tracking-[0.14em] text-[#FFFDF8]">
            HANDCRAFTS
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#B66B4D]">
            Art Made With Love.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#EDE4D7]/80">
            A modern Indian artisan marketplace celebrating slow-made pottery, knotted macramé,
            botanical resin, and handloom textures crafted with care.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="HANDCRAFTS on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F4EC]/20 text-[#EDE4D7] hover:border-[#B66B4D] hover:text-[#B66B4D] transition-colors"
            >
              <Camera className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Concierge"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F4EC]/20 text-[#EDE4D7] hover:border-[#B66B4D] hover:text-[#B66B4D] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              aria-label="Email Atelier"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F4EC]/20 text-[#EDE4D7] hover:border-[#B66B4D] hover:text-[#B66B4D] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-editorial text-xl font-medium text-[#FFFDF8]">Craft Collections</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#EDE4D7]/80">
            {DEMO_CATEGORIES.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="hover:text-[#B66B4D] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-editorial text-xl font-medium text-[#FFFDF8]">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#EDE4D7]/80">
            <li>
              <Link href="/shop" className="hover:text-[#B66B4D] transition-colors">
                Shop All Creations
              </Link>
            </li>
            <li>
              <Link href="/watch-and-shop" className="hover:text-[#B66B4D] transition-colors">
                Watch &amp; Shop Reels
              </Link>
            </li>
            <li>
              <Link href="/personalised-gifts" className="hover:text-[#B66B4D] transition-colors">
                Personalised Gifting
              </Link>
            </li>
            <li>
              <Link href="/artisans" className="hover:text-[#B66B4D] transition-colors">
                Meet Our Artisans
              </Link>
            </li>
            <li>
              <Link href="/our-story" className="hover:text-[#B66B4D] transition-colors">
                Our Story &amp; Ethos
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-editorial text-xl font-medium text-[#FFFDF8]">Care &amp; Support</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#EDE4D7]/80">
            <li>
              <Link href="/account" className="hover:text-[#B66B4D] transition-colors">
                My Account &amp; Orders
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-[#B66B4D] transition-colors">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link href="/contact#shipping" className="hover:text-[#B66B4D] transition-colors">
                Shipping &amp; Delivery Policy
              </Link>
            </li>
            <li>
              <Link href="/contact#returns" className="hover:text-[#B66B4D] transition-colors">
                Returns &amp; Care Guide
              </Link>
            </li>
            <li>
              <Link href="/contact#faq" className="hover:text-[#B66B4D] transition-colors">
                Frequently Asked Questions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F8F4EC]/10 px-4 py-6 text-center text-xs text-[#EDE4D7]/60">
        <p>
          © {new Date().getFullYear()} HANDCRAFTS — Art Made With Love. Small-batch artisan
          marketplace. Sample catalog &amp; demo reviews displayed for demonstration.
        </p>
      </div>
    </footer>
  );
}
