import { getCategories, getProducts } from '@/lib/data/catalog';
import { ShopCatalogClient } from '@/components/store/ShopCatalogClient';

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; sort?: string; filter?: string }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <div className="pb-16">
      <section className="border-b border-[#382C25]/10 bg-[#EDE4D7]/55 py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            The Full Archive
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
            Shop All Handmade Creations
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#6E5D53] sm:text-base">
            Small-batch pottery, organic cotton macramé, botanical resin, and carved wooden
            objects crafted directly by Indian artisans.
          </p>
        </div>
      </section>

      <ShopCatalogClient
        initialProducts={products}
        categories={categories}
        initialSearch={params.search ?? ''}
        initialCategory={params.category ?? 'all'}
        initialSort={params.sort ?? 'featured'}
        initialFilter={params.filter ?? ''}
      />
    </div>
  );
}
