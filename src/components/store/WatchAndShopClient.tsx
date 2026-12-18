'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Eye,
  Film,
  Pause,
  Play,
  ShoppingBag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/utils';
import type { VideoReel } from '@/types/ecommerce';

export function WatchAndShopClient({ videos }: { videos: VideoReel[] }) {
  const tags = ['All', ...Array.from(new Set(videos.map((v) => v.category_tag)))];
  const [activeTag, setActiveTag] = useState('All');
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const [globalMuted, setGlobalMuted] = useState(true);

  const filtered =
    activeTag === 'All' ? videos : videos.filter((v) => v.category_tag === activeTag);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Filter & Controls Bar */}
      <div className="flex flex-col gap-4 border-b border-[#382C25]/12 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                activeTag === tag
                  ? 'bg-[#382C25] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] border border-[#382C25]/15 text-[#382C25] hover:bg-[#EDE4D7]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setAutoplayEnabled((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#382C25]/20 bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#382C25] hover:bg-[#EDE4D7]"
          >
            <Film className="h-3.5 w-3.5 text-[#B66B4D]" />
            Muted Autoplay: {autoplayEnabled ? 'On' : 'Off'}
          </button>

          <button
            type="button"
            onClick={() => setGlobalMuted((m) => !m)}
            aria-label={globalMuted ? 'Unmute reels' : 'Mute reels'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#382C25]/20 bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#382C25] hover:bg-[#EDE4D7]"
          >
            {globalMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {globalMuted ? 'Muted' : 'Sound On'}
          </button>
        </div>
      </div>

      {/* Vertical Reels Grid */}
      <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((reel, idx) => (
          <ReelCard
            key={reel.id}
            reel={reel}
            index={idx}
            autoplayEnabled={autoplayEnabled}
            muted={globalMuted}
          />
        ))}
      </div>
    </div>
  );
}

function ReelCard({
  reel,
  index,
  autoplayEnabled,
  muted,
}: {
  reel: VideoReel;
  index: number;
  autoplayEnabled: boolean;
  muted: boolean;
}) {
  const { openQuickView, addToCart } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [manualPlaying, setManualPlaying] = useState<boolean | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const playing = manualPlaying ?? autoplayEnabled;

  useEffect(() => {
    if (videoRef.current && !videoFailed) {
      if (playing) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [playing, videoFailed]);

  const togglePlay = () => {
    const next = !playing;
    setManualPlaying(next);
    if (videoRef.current && !videoFailed) {
      if (next) videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex flex-col overflow-hidden rounded-3xl border border-[#382C25]/12 bg-[#382C25] text-[#FFFDF8] shadow-xl"
    >
      {/* 9:16 Vertical Reel Canvas */}
      <div className="relative aspect-[9/15] w-full overflow-hidden bg-[#261D18]">
        {!videoFailed && reel.video_url ? (
          <video
            ref={videoRef}
            src={reel.video_url}
            poster={reel.thumbnail_url}
            muted={muted}
            loop
            playsInline
            autoPlay={autoplayEnabled}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <motion.img
            src={reel.thumbnail_url}
            alt={reel.title}
            animate={
              playing
                ? { scale: [1, 1.09, 1.03] }
                : { scale: 1 }
            }
            transition={
              playing
                ? { duration: 10, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.4 }
            }
            className="h-full w-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1612]/92 via-transparent to-[#1E1612]/35" />

        {/* Animated Reel Progress Indicator */}
        {playing && (
          <div className="absolute inset-x-4 top-3 h-0.5 overflow-hidden rounded-full bg-[#FFFDF8]/25">
            <motion.div
              className="h-full bg-[#B66B4D]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: reel.duration_seconds || 12, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        )}

        <div className="absolute left-4 top-6 flex items-center gap-2">
          <span className="rounded-full bg-[#382C25]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#EDE4D7] backdrop-blur-xs">
            {reel.category_tag}
          </span>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${reel.title}` : `Play ${reel.title}`}
          className="absolute right-4 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF8]/20 text-[#FFFDF8] backdrop-blur-md hover:bg-[#B66B4D] transition-colors"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </button>

        {/* Caption & Artisan */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          {reel.artisan && (
            <p className="text-[11px] font-medium uppercase tracking-widest text-[#B66B4D]">
              {reel.artisan.name} · {reel.artisan.location}
            </p>
          )}
          <h2 className="mt-1 font-editorial text-2xl font-medium leading-tight text-[#FFFDF8]">
            {reel.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#EDE4D7]/85">{reel.caption}</p>
        </div>
      </div>

      {/* Tagged Shoppable Products */}
      <div className="space-y-2.5 bg-[#FFFDF8] p-4 text-[#382C25]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6E5D53]">
          Featured Craft in This Reel
        </p>
        {reel.products.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-3 rounded-2xl border border-[#382C25]/10 bg-[#F8F4EC] p-2.5"
          >
            <img
              src={product.images?.[0]?.image_url ?? '/images/cat-decor.jpg'}
              alt={product.name}
              className="h-14 w-12 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-editorial text-lg font-medium text-[#382C25]">
                {product.name}
              </p>
              <p className="text-xs font-semibold text-[#B66B4D]">
                {formatINR(product.discount_price_inr ?? product.price_inr)}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => openQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                className="rounded-full border border-[#382C25]/20 p-2 text-[#382C25] hover:bg-[#EDE4D7]"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => addToCart(product, { openDrawer: true })}
                aria-label={`Add ${product.name} to bag`}
                className="rounded-full border border-[#382C25]/20 p-2 text-[#382C25] hover:bg-[#382C25] hover:text-[#FFFDF8] transition-colors"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
              </button>
              <Link
                href={`/products/${product.slug}`}
                className="rounded-full bg-[#B66B4D] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#9B563B] transition-colors"
              >
                Shop This Product
              </Link>
            </div>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
