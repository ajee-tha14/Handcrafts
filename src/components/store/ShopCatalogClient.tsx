'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '@/components/store/ProductCard';
import type { Category, Product } from '@/types/ecommerce';

const PAGE_SIZE = 8;

export function ShopCatalogClient({
  initialProducts,
  categories,
  initialSearch = '',
  initialCategory = 'all',
  initialSort = 'featured',
  initialFilter = '',
}: {
  initialProducts: Product[];
  categories: Category[];
  initialSearch?: string;
  initialCategory?: string;
  initialSort?: string;
  initialFilter?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(initialFilter === 'bestseller');
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category?.slug === selectedCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.materials.toLowerCase().includes(q) ||
          (p.category?.name.toLowerCase().includes(q) ?? false)
      );
    }

    list = list.filter((p) => (p.discount_price_inr ?? p.price_inr) <= maxPrice);

    if (inStockOnly) {
      list = list.filter((p) => p.stock_quantity > 0 && p.status === 'active');
    }

    if (bestsellerOnly) {
      list = list.filter((p) => p.is_bestseller);
    }

    const priceOf = (p: Product) => p.discount_price_inr ?? p.price_inr;

    switch (sortBy) {
      case 'price_asc':
        list.sort((a, b) => priceOf(a) - priceOf(b));
        break;
      case 'price_desc':
        list.sort((a, b) => priceOf(b) - priceOf(a));
        break;
      case 'popular':
        list.sort((a, b) => b.popularity_score - a.popularity_score);
        break;
      case 'newest':
        list.sort(
          (a, b) =>
            new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime()
        );
        break;
      default:
        list.sort(
          (a, b) =>
            Number(b.is_featured) - Number(a.is_featured) ||
            b.popularity_score - a.popularity_score
        );
    }

    return list;
  }, [bestsellerOnly, inStockOnly, initialProducts, maxPrice, search, selectedCategory, sortBy]);

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setMaxPrice(5000);
    setInStockOnly(false);
    setBestsellerOnly(false);
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Search + Sort Toolbar */}
      <div className="flex flex-col gap-4 border-b border-[#382C25]/12 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5D53]" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search products, clay, macramé, brass..."
            aria-label="Search handmade products"
            className="w-full rounded-full border border-[#382C25]/15 bg-[#FFFDF8] py-2.5 pl-11 pr-4 text-sm text-[#382C25] placeholder:text-[#6E5D53]/70 focus:border-[#B66B4D] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-[#382C25]/20 bg-[#FFFDF8] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#382C25] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>

          <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#6E5D53]">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-[#382C25]/15 bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#382C25] focus:border-[#B66B4D] focus:outline-none"
            >
              <option value="featured">Featured Curations</option>
              <option value="popular">Popularity</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </label>

          <span className="text-xs text-[#6E5D53]">
            Showing {visibleProducts.length} of {filtered.length} creations
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 space-y-6 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl font-medium text-[#382C25]">Refine</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-[#B66B4D] hover:underline"
              >
                Reset all
              </button>
            </div>

            {/* Category filter */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E5D53]">
                Craft Category
              </p>
              <div className="mt-3 flex flex-col gap-1.5 max-h-72 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-[#382C25] text-[#FFFDF8]'
                      : 'text-[#382C25] hover:bg-[#EDE4D7]/70'
                  }`}
                >
                  All Categories ({initialProducts.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                      selectedCategory === cat.slug
                        ? 'bg-[#382C25] text-[#FFFDF8]'
                        : 'text-[#382C25] hover:bg-[#EDE4D7]/70'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="border-t border-[#382C25]/10 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.2em] text-[#6E5D53]">
                  Max Price
                </span>
                <span className="font-semibold text-[#382C25]">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#B66B4D]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#6E5D53]">
                <span>₹500</span>
                <span>₹5,000+</span>
              </div>
            </div>

            {/* Availability & Bestsellers */}
            <div className="border-t border-[#382C25]/10 pt-5 space-y-3">
              <label className="flex items-center gap-2.5 text-xs font-medium text-[#382C25] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#B66B4D]"
                />
                In Stock &amp; Ready to Ship
              </label>

              <label className="flex items-center gap-2.5 text-xs font-medium text-[#382C25] cursor-pointer">
                <input
                  type="checkbox"
                  checked={bestsellerOnly}
                  onChange={(e) => setBestsellerOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#B66B4D]"
                />
                Best-Selling Pieces Only
              </label>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-14 text-center"
            >
              <X className="h-8 w-8 text-[#B66B4D]" />
              <h3 className="mt-3 font-editorial text-3xl font-medium text-[#382C25]">
                No handmade creations match these filters
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#6E5D53]">
                Try clearing your search or expanding the price slider to explore all artisan
                pieces.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-[#382C25] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FFFDF8] hover:bg-[#B66B4D]"
              >
                Show All Pieces
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="rounded-full border border-[#382C25] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#382C25] hover:bg-[#382C25] hover:text-[#FFFDF8] transition-colors"
                  >
                    Load More Creations
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
