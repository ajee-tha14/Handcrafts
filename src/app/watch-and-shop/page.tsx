import { getVideoReels } from '@/lib/data/catalog';
import { WatchAndShopClient } from '@/components/store/WatchAndShopClient';

export default async function WatchAndShopPage() {
  const videos = await getVideoReels();

  return (
    <div className="pb-16">
      <section className="border-b border-[#382C25]/10 bg-[#382C25] py-14 px-4 text-[#FFFDF8] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B66B4D]">
            Interactive Video Discovery
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium sm:text-6xl">
            Watch &amp; Shop
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EDE4D7] sm:text-base">
            Step inside Jaipur kilns, Kochi textile looms, and Channapatna woodshops. Tap
            any reel to explore the craft process and shop the finished piece.
          </p>
        </div>
      </section>

      <WatchAndShopClient videos={videos} />
    </div>
  );
}
