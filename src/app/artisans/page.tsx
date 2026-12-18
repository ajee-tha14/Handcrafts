import { getArtisanStories, getArtisans, getProducts } from '@/lib/data/catalog';
import { ProductCard } from '@/components/store/ProductCard';
import { MapPin, Quote } from 'lucide-react';

export default async function ArtisansPage() {
  const [artisans, stories, products] = await Promise.all([
    getArtisans(),
    getArtisanStories(),
    getProducts(),
  ]);

  return (
    <div className="pb-20">
      <section className="border-b border-[#382C25]/10 bg-[#EDE4D7]/55 py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Makers &amp; Studios (Demonstration Profiles)
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#382C25] sm:text-5xl">
            Meet Our Artisans
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#6E5D53] sm:text-base">
            Every creation carries the signature rhythm of its maker. Explore their studios,
            stories, and the pieces crafted by their hands.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pt-14 sm:px-6 lg:px-8">
        {artisans.map((artisan) => {
          const artisanStory = stories.find((s) => s.artisan_id === artisan.id);
          const artisanProducts = products.filter((p) => p.artisan_id === artisan.id);

          return (
            <section
              key={artisan.id}
              className="rounded-3xl border border-[#382C25]/10 bg-[#FFFDF8] p-6 sm:p-10 shadow-xs"
            >
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-4">
                  <div className="aspect-square overflow-hidden rounded-3xl bg-[#EDE4D7]">
                    <img
                      src={artisan.avatar_url}
                      alt={artisan.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-widest text-[#B66B4D]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {artisan.location}
                    </span>
                    <span className="text-[#382C25]/30">•</span>
                    <span className="text-[#737B55]">
                      {artisan.years_experience}+ Years of Craft
                    </span>
                  </div>

                  <h2 className="mt-2 font-editorial text-4xl font-medium text-[#382C25]">
                    {artisan.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#737B55]">{artisan.speciality}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#382C25]/85 sm:text-base">
                    {artisan.bio}
                  </p>

                  {artisanStory && (
                    <div className="mt-6 rounded-2xl border border-[#382C25]/10 bg-[#F8F4EC] p-5">
                      <h3 className="font-editorial text-2xl font-medium text-[#382C25]">
                        {artisanStory.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6E5D53] sm:text-sm">
                        {artisanStory.story_body}
                      </p>
                      {artisanStory.quote && (
                        <p className="mt-3 flex items-start gap-2 font-editorial text-lg italic text-[#B66B4D]">
                          <Quote className="h-4 w-4 shrink-0 mt-1" />
                          <span>&ldquo;{artisanStory.quote}&rdquo;</span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {artisanProducts.length > 0 && (
                <div className="mt-10 border-t border-[#382C25]/10 pt-8">
                  <h3 className="font-editorial text-2xl font-medium text-[#382C25]">
                    Creations by {artisan.name}
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {artisanProducts.map((p, idx) => (
                      <ProductCard key={p.id} product={p} index={idx} />
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
