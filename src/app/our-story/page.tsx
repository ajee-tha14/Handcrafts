import Link from 'next/link';
import { ArrowRight, HeartHandshake, Leaf, Recycle, Sparkles } from 'lucide-react';

export default function OurStoryPage() {
  const processSteps = [
    {
      step: '01',
      title: 'Raw Earth & Natural Fibres',
      description:
        'River clay, unbleached combed cotton, sustainably felled mango wood, and botanical oils sourced close to each craft cluster.',
    },
    {
      step: '02',
      title: 'Unrushed Studio Shaping',
      description:
        'Wheel-thrown ceramics, 3,000-knot macramé tapestries, and hand-chiseled brass made in batches of 5 to 20 pieces.',
    },
    {
      step: '03',
      title: 'Solar Curing & Mineral Glazes',
      description:
        'Sun-dried clay, food-safe lead-free glazes, cold-pressed beeswax polishes, and VOC-free botanical candles.',
    },
    {
      step: '04',
      title: 'Plastic-Free Dispatch',
      description:
        'Wrapped in honeycomb kraft paper and cotton-rag notes signed with the artisan’s studio origin.',
    },
  ];

  return (
    <div className="pb-20">
      {/* Editorial Hero */}
      <section className="relative isolate overflow-hidden bg-[#382C25] py-20 px-4 text-[#FFFDF8] sm:px-6 lg:px-8">
        <img
          src="/images/story-workshop.jpg"
          alt="Artisan craft workshop"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        />
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B66B4D]">
            Our Story · Art Made With Love.
          </p>
          <h1 className="mt-4 font-editorial text-5xl font-medium leading-tight sm:text-6xl">
            Honouring the Patient Hand in a Fast-Made World.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#EDE4D7]">
            HANDCRAFTS was founded to connect mindful homes with independent Indian makers—giving
            slow craft a modern editorial home where every knot, brush stroke, and wheel mark is
            valued.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Our Mission
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-medium text-[#382C25] sm:text-4xl">
            Fair Livelihoods for Living Heritage
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5D53] sm:text-base">
            We partner directly with women-led crochet collectives, third-generation woodcarvers,
            and contemporary studio potters—eliminating opaque middlemen so artisans set
            sustainable pricing for their time and mastery.
          </p>
        </div>

        <div className="rounded-3xl border border-[#382C25]/10 bg-[#EDE4D7]/60 p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#737B55]">
            Our Vision
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-medium text-[#382C25] sm:text-4xl">
            Objects That Age With Your Home
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E5D53] sm:text-base">
            Rather than seasonal disposable decor, we champion heirloom everyday objects—stoneware
            mugs that warm your palms, mango wood boards that deepen in patina, and woven textiles
            meant to be kept for decades.
          </p>
        </div>
      </section>

      {/* Craft-Making Process */}
      <section className="bg-[#FFFDF8] py-16 px-4 sm:px-6 lg:px-8 border-y border-[#382C25]/10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
              From Material to Home
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25]">
              The Craft-Making Process
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-3xl border border-[#382C25]/10 bg-[#F8F4EC] p-6"
              >
                <span className="font-editorial text-4xl font-medium text-[#B66B4D]">
                  {s.step}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-[#382C25]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6E5D53]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#EDE4D7]">
              <img
                src="/images/cat-crochet.jpg"
                alt="Natural organic cotton crochet throw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#737B55]">
              Conscious Craftsmanship
            </p>
            <h2 className="font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
              Sustainability Woven Into Every Detail
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5">
                <Leaf className="h-5 w-5 text-[#737B55]" />
                <h3 className="mt-2 font-editorial text-xl font-medium">Biodegradable Yarns</h3>
                <p className="mt-1 text-xs text-[#6E5D53]">
                  100% unbleached cotton, jute, and upcycled textile cords free from synthetic
                  polyester blends.
                </p>
              </div>
              <div className="rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5">
                <Recycle className="h-5 w-5 text-[#B66B4D]" />
                <h3 className="mt-2 font-editorial text-xl font-medium">Zero Bubble Wrap</h3>
                <p className="mt-1 text-xs text-[#6E5D53]">
                  Fragile stoneware ships safely in corrugated kraft honeycomb sleeves and shredded
                  recycled paper.
                </p>
              </div>
              <div className="rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5">
                <HeartHandshake className="h-5 w-5 text-[#B66B4D]" />
                <h3 className="mt-2 font-editorial text-xl font-medium">Artisan Community</h3>
                <p className="mt-1 text-xs text-[#6E5D53]">
                  Over 65% of our studio partners are independent women-led workshops.
                </p>
              </div>
              <div className="rounded-2xl border border-[#382C25]/10 bg-[#FFFDF8] p-5">
                <Sparkles className="h-5 w-5 text-[#737B55]" />
                <h3 className="mt-2 font-editorial text-xl font-medium">Made to Order</h3>
                <p className="mt-1 text-xs text-[#6E5D53]">
                  Small batches prevent overproduction and ensure every item receives genuine care.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/artisans"
                className="inline-flex items-center gap-2 rounded-full bg-[#382C25] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D] transition-colors"
              >
                Meet Our Artisans <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-[#382C25]/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#382C25] hover:bg-[#EDE4D7] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
