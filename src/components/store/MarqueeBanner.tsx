'use client';

export function MarqueeBanner() {
  const phrase =
    'HANDMADE WITH LOVE ✳ CRAFTED WITH CARE ✳ MADE BY ARTISANS ✳ UNIQUE CREATIONS ✳ ';

  return (
    <section
      aria-label="Artisan Craft Values"
      className="overflow-hidden border-y border-[#382C25]/15 bg-[#EDE4D7] py-4 select-none"
    >
      <div className="animate-marquee whitespace-nowrap">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="mx-2 font-editorial text-lg sm:text-xl md:text-2xl tracking-[0.22em] text-[#382C25]"
          >
            {phrase}
          </span>
        ))}
      </div>
    </section>
  );
}
