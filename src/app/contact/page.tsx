'use client';

import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  RefreshCw,
} from 'lucide-react';

const FAQS = [
  {
    q: 'Are all HANDCRAFTS products truly handmade?',
    a: 'Yes. Every piece is crafted in small batches by independent artisans across India. Natural variations in clay speckle, wood grain, and hand-tied knots are part of each object’s authenticity.',
  },
  {
    q: 'How long does shipping take across India?',
    a: 'Ready-to-ship pieces dispatch within 48 hours and arrive in 4–7 business days. Made-to-order personalised gifts take 6–9 business days.',
  },
  {
    q: 'How do you pack fragile pottery and ceramics?',
    a: 'We use zero single-use bubble wrap. Every stoneware and terracotta piece is wrapped in double-layer corrugated honeycomb kraft sleeves and recycled shredded paper.',
  },
  {
    q: 'Can I request custom colours or bulk wedding favours?',
    a: 'Yes! Visit our Personalised Gifts studio page or reach out via WhatsApp for bespoke colour palettes and wedding/corporate gifting quantities.',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ ok: false, text: json.error || 'Could not send message.' });
      } else {
        setFeedback({
          ok: true,
          text: json.message || 'Thank you for writing to us. We will respond within 1 business day.',
        });
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setFeedback({ ok: false, text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-20">
      <section className="border-b border-[#382C25]/10 bg-[#EDE4D7]/55 py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Atelier Concierge
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
            Contact &amp; Support
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#6E5D53] sm:text-base">
            Questions about an order, custom commissions, or artisan collaborations? Write to
            our studio concierge directly.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7 space-y-5">
            <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
              Reach Our Studio
            </h2>

            <div className="flex items-start gap-3.5 text-sm">
              <Mail className="h-5 w-5 text-[#B66B4D] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#382C25]">Email Support</p>
                <a
                  href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'atelier@handcrafts.in'}`}
                  className="text-[#6E5D53] hover:text-[#B66B4D]"
                >
                  {process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'atelier@handcrafts.in'}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm">
              <MessageCircle className="h-5 w-5 text-[#737B55] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#382C25]">WhatsApp Concierge</p>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#6E5D53] underline underline-offset-4 hover:text-[#B66B4D]"
                >
                  Chat with our gifting &amp; order desk →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm">
              <Camera className="h-5 w-5 text-[#B66B4D] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#382C25]">Instagram Atelier</p>
                <p className="text-[#6E5D53]">@handcrafts.atelier</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm">
              <MapPin className="h-5 w-5 text-[#737B55] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#382C25]">Studio Dispatch Hub</p>
                <p className="text-[#6E5D53]">C-Scheme, Jaipur, Rajasthan · Partner clusters across India</p>
              </div>
            </div>
          </div>

          {/* Shipping & Return Policies */}
          <div id="shipping" className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7">
            <div className="flex items-center gap-2 text-[#B66B4D]">
              <Package className="h-5 w-5" />
              <h3 className="font-editorial text-2xl font-medium text-[#382C25]">
                Shipping Policy
              </h3>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#6E5D53] sm:text-sm">
              Complimentary pan-India shipping on orders above ₹2,499; flat ₹149 shipping below
              ₹2,499. Ready pieces dispatch within 48 hours via tracked courier.
            </p>
          </div>

          <div id="returns" className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7">
            <div className="flex items-center gap-2 text-[#737B55]">
              <RefreshCw className="h-5 w-5" />
              <h3 className="font-editorial text-2xl font-medium text-[#382C25]">
                Return &amp; Transit Care Policy
              </h3>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#6E5D53] sm:text-sm">
              Unused items in original kraft packaging may be returned within 7 days of delivery.
              If a fragile ceramic arrives damaged in transit, share an unboxing photo within 48
              hours for an immediate free replacement. Personalised items are final sale.
            </p>
          </div>
        </div>

        {/* Contact Form + FAQ */}
        <div className="lg:col-span-7 space-y-10">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7 sm:p-9"
          >
            <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
              Send Us a Note
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp (Optional)"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject (e.g., Order Status, Custom Gift)"
                className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
              />
            </div>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can our atelier assist you?"
              className="w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />

            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#382C25] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#B66B4D] disabled:opacity-60 transition-colors"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {feedback && (
              <p
                className={`flex items-center gap-2 text-xs ${
                  feedback.ok ? 'text-[#737B55]' : 'text-[#B66B4D]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {feedback.text}
              </p>
            )}
          </form>

          {/* FAQ Accordion */}
          <div id="faq" className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-7 sm:p-9">
            <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 divide-y divide-[#382C25]/10">
              {FAQS.map((item, idx) => (
                <div key={idx} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-[#382C25]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180 text-[#B66B4D]' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#6E5D53] sm:text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
