import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getCategories, getCategoryBySlug, getProducts } from '@/lib/data/catalog';
import { ProductCard } from '@/components/store/ProductCard';

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, allCategories, products] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
    getProducts({ categorySlug: slug }),
  ]);

  if (!category) {
    notFound();
  }

  return (
    <div className="pb-20">
      {/* Category Banner */}
      <section className="relative isolate overflow-hidden bg-[#382C25] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <img
          src={category.banner_image_url || category.image_url}
          alt={category.name}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#382C25]/90 via-[#382C25]/70 to-[#382C25]/40" />

        <div className="mx-auto max-w-7xl">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#EDE4D7] hover:text-[#B66B4D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Categories
          </Link>
          <h1 className="mt-4 font-editorial text-4xl font-medium text-[#FFFDF8] sm:text-6xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EDE4D7] sm:text-base">
            {category.description}
          </p>
        </div>
      </section>

      {/* Quick Category Switcher Pills */}
      <div className="border-b border-[#382C25]/10 bg-[#FFFDF8] py-4 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto no-scrollbar">
          {allCategories.map((c) => (
            <Link
              key={c.id}
              href={`/categories/${c.slug}`}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                c.slug === category.slug
                  ? 'bg-[#382C25] text-[#FFFDF8]'
                  : 'bg-[#EDE4D7]/60 text-[#382C25] hover:bg-[#EDE4D7]'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Filtered Products */}
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs uppercase tracking-widest text-[#6E5D53]">
            {products.length} Handcrafted {products.length === 1 ? 'Piece' : 'Pieces'}
          </p>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-widest text-[#B66B4D] hover:underline"
          >
            Open Full Filter View
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
