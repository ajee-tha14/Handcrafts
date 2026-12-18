import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCategories } from '@/lib/data/catalog';

export default async function CategoriesIndexPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
          12 Craft Traditions
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
          Product Categories
        </h1>
        <p className="mt-3 text-sm text-[#6E5D53] sm:text-base">
          Browse each craft discipline—each piece is shaped, woven, poured, or carved in
          small independent studios.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className="group overflow-hidden rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] shadow-xs hover:shadow-xl transition-all"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#EDE4D7]">
              <img
                src={cat.image_url}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
              />
            </div>
            <div className="p-6">
              <h2 className="font-editorial text-2xl font-medium text-[#382C25] group-hover:text-[#B66B4D] transition-colors">
                {cat.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#6E5D53]">{cat.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#B66B4D]">
                Explore Collection <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
