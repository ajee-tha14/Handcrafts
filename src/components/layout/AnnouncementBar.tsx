'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function AnnouncementBar() {
  return (
    <div className="bg-[#382C25] text-[#F8F4EC] text-xs sm:text-[13px] py-2 px-4 tracking-wide">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles className="h-3.5 w-3.5 text-[#B66B4D]" />
          Complimentary Plastic-Free Pan-India Shipping above ₹2,499
        </span>
        <span className="hidden sm:inline text-[#EDE4D7]/40">|</span>
        <span className="text-[#EDE4D7]">
          Use code <strong className="font-semibold text-[#FFFDF8]">WELCOME10</strong> for 10% off your first order
        </span>
        <Link
          href="/shop"
          className="underline underline-offset-4 decoration-[#B66B4D] hover:text-[#B66B4D] transition-colors"
        >
          Explore Pieces
        </Link>
      </div>
    </div>
  );
}
