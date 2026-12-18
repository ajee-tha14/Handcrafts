'use client';

import React, { useState } from 'react';
import { CheckCircle2, Gift, Sparkles } from 'lucide-react';
import type { Product } from '@/types/ecommerce';

const OCCASIONS = [
  'Housewarming',
  'Wedding & Trousseau',
  'Anniversary',
  'Birthday',
  'Festive / Diwali',
  'Corporate Boutique Gifting',
];

export function PersonalisedGiftsClient({ products }: { products: Product[] }) {
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id ?? '');
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [personalisationText, setPersonalisationText] = useState('');
  const [giftWrapping, setGiftWrapping] = useState(true);
  const [giftMessage, setGiftMessage] = useState('');
  const [budgetRange, setBudgetRange] = useState('₹2,000 – ₹5,000');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const selectedProduct = products.find((p) => p.id === selectedProductId) ?? products[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/gift-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          occasion,
          base_product_id: selectedProductId || null,
          personalisation_text: personalisationText,
          gift_wrapping: giftWrapping,
          gift_message: giftMessage,
          budget_range: budgetRange,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setResult({ type: 'error', text: json.error || 'Could not submit your enquiry.' });
      } else {
        setResult({
          type: 'success',
          text:
            json.message ||
            'Your bespoke gifting request has been saved. Our studio team will reply within 24 hours.',
        });
        setPersonalisationText('');
        setGiftMessage('');
      }
    } catch {
      setResult({ type: 'error', text: 'Network error submitting request.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
      {/* Live Gift Preview Card */}
      <div className="lg:col-span-5 space-y-6">
        <div className="overflow-hidden rounded-3xl border border-[#382C25]/12 bg-[#FFFDF8] p-6 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B66B4D]">
            <Sparkles className="h-3.5 w-3.5" /> Bespoke Preview
          </div>
          {selectedProduct && (
            <>
              <div className="mt-4 aspect-[4/5] overflow-hidden rounded-2xl bg-[#EDE4D7]">
                <img
                  src={selectedProduct.images?.[0]?.image_url ?? '/images/cat-gifts.jpg'}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="mt-4 font-editorial text-2xl font-medium text-[#382C25]">
                {selectedProduct.name}
              </h2>
              <p className="mt-1 text-xs text-[#6E5D53]">{selectedProduct.subtitle}</p>
            </>
          )}

          <div className="mt-5 space-y-2 rounded-2xl bg-[#F8F4EC] p-4 text-xs text-[#382C25]">
            <p>
              <strong>Occasion:</strong> {occasion}
            </p>
            <p>
              <strong>Wrapping:</strong>{' '}
              {giftWrapping
                ? 'Unbleached Kraft Paper, Jute Twine & Terracotta Wax Seal'
                : 'Standard Plastic-Free Protective Sleeve'}
            </p>
            {personalisationText && (
              <p className="text-[#B66B4D]">
                <strong>Engraving / Monogram:</strong> &ldquo;{personalisationText}&rdquo;
              </p>
            )}
            {giftMessage && (
              <p className="italic text-[#6E5D53]">
                <strong>Card Note:</strong> &ldquo;{giftMessage}&rdquo;
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Customisation & Enquiry Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-[#382C25]/12 bg-[#FFFDF8] p-6 sm:p-10 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <Gift className="h-5 w-5 text-[#B66B4D]" />
            <h2 className="font-editorial text-3xl font-medium text-[#382C25]">
              Commission a Personalised Gift
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Select Base Creation
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-3 text-sm text-[#382C25] focus:border-[#B66B4D] focus:outline-none"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
                Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-3.5 py-3 text-sm text-[#382C25] focus:border-[#B66B4D] focus:outline-none"
              >
                {OCCASIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
              Personalisation Text (Name, Date, Initials, or Colour Request)
            </label>
            <input
              type="text"
              required
              value={personalisationText}
              onChange={(e) => setPersonalisationText(e.target.value)}
              placeholder="e.g., Engraved 'A & R · 14.12.2026' on the platter rim"
              className="mt-2 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53]">
              Handwritten Gift Card Message
            </label>
            <textarea
              rows={3}
              value={giftMessage}
              onChange={(e) => setGiftMessage(e.target.value)}
              placeholder="Write your personal note to be calligraphed on cotton-rag paper..."
              className="mt-2 w-full rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F8F4EC] p-4">
            <label className="flex items-center gap-3 text-sm font-medium text-[#382C25] cursor-pointer">
              <input
                type="checkbox"
                checked={giftWrapping}
                onChange={(e) => setGiftWrapping(e.target.checked)}
                className="h-4 w-4 rounded accent-[#B66B4D]"
              />
              Include Artisan Kraft Wrap, Dried Eucalyptus &amp; Wax Seal
            </label>

            <select
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              aria-label="Estimated budget range"
              className="rounded-xl border border-[#382C25]/15 bg-[#FFFDF8] px-3 py-2 text-xs font-medium"
            >
              <option>Under ₹2,000</option>
              <option>₹2,000 – ₹5,000</option>
              <option>₹5,000 – ₹15,000</option>
              <option>₹15,000+ (Bulk / Wedding)</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your Name"
              className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />
            <input
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="Email Address"
              className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />
            <input
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="WhatsApp / Phone"
              className="rounded-xl border border-[#382C25]/15 bg-[#F8F4EC] px-4 py-3 text-sm focus:border-[#B66B4D] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#B66B4D] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] hover:bg-[#9B563B] disabled:opacity-60 transition-colors"
          >
            {submitting ? 'Sending Enquiry...' : 'Submit Bespoke Gift Enquiry'}
          </button>

          {result && (
            <div
              className={`flex items-start gap-2 rounded-2xl p-4 text-xs ${
                result.type === 'success'
                  ? 'bg-[#737B55]/15 text-[#382C25]'
                  : 'bg-[#B66B4D]/15 text-[#9B563B]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{result.text}</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
