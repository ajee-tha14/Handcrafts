import { getProducts } from '@/lib/data/catalog';
import { PersonalisedGiftsClient } from '@/components/store/PersonalisedGiftsClient';

export default async function PersonalisedGiftsPage() {
  const products = await getProducts();

  return (
    <div className="pb-16">
      <section className="border-b border-[#382C25]/10 bg-[#EDE4D7]/60 py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Made For Someone Special
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
            Personalised Gifts &amp; Hampers
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#6E5D53] sm:text-base">
            Customise stoneware, wood platters, crochet throws, or curated hampers with
            personal engravings, handwritten calligraphy cards, and artisanal gift wrapping.
          </p>
        </div>
      </section>

      <PersonalisedGiftsClient products={products} />
    </div>
  );
}
