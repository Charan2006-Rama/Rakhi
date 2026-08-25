'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { SisterMemory } from '@/lib/supabase/data';
import { Calendar, MapPin, X, ZoomIn, ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';

interface MemoryGalleryProps {
  memories: SisterMemory[];
  sisterName: string;
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({ memories, sisterName }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedMemory, setSelectedMemory] = useState<SisterMemory | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const featured = memories[activeIndex] || memories[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? memories.length - 1 : prev - 1));
  }, [memories.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === memories.length - 1 ? 0 : prev + 1));
  }, [memories.length]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedMemory) {
        if (e.key === 'Escape') setSelectedMemory(null);
        return;
      }
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, selectedMemory]);

  if (!memories || memories.length === 0) return null;

  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto space-y-12 select-none">
      {/* Chapter Prologue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-3"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-xs font-semibold tracking-widest uppercase text-gold-400 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          Chapter II &bull; The Evidence
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white font-bold tracking-tight">
          Okay, now for the evidence...
        </h2>
        <p className="text-champagne-300/85 text-sm sm:text-base max-w-lg mx-auto font-serif italic">
          &ldquo;Proof that we&apos;ve actually had some good moments.&rdquo; 😂
        </p>
      </motion.div>

      {/* Main Cinematic "Box of Memories" Stage */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1A1024]/95 via-charcoal-900/95 to-[#1A1024]/95 border-2 border-white/15 shadow-[0_12px_45px_rgba(0,0,0,0.5)]">
        {/* Soft Warm Ambient Lighting Scrim */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-rose-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-gold-500/10 blur-[100px]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch min-h-[480px]">
          {/* Left / Main Photograph Area with Full Resolution & Crisp Display */}
          <div
            onClick={() => setSelectedMemory(featured)}
            className="lg:col-span-7 relative min-h-[400px] sm:min-h-[520px] overflow-hidden cursor-pointer group bg-[#0A050D] flex items-center justify-center p-2 sm:p-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative w-full h-full min-h-[380px] sm:min-h-[500px] flex items-center justify-center"
              >
                {!failedImages[featured.id] ? (
                  <Image
                    src={featured.image_url}
                    alt={featured.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    onError={() => setFailedImages((prev) => ({ ...prev, [featured.id]: true }))}
                    unoptimized
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-burgundy-950 to-charcoal-900">
                    <span className="text-5xl mb-3">📸</span>
                    <p className="text-base font-serif italic text-champagne-200">
                      &ldquo;Our memories are forever special!&rdquo;
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Top Left: Photo Number Badge */}
            <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono text-gold-300 shadow-lg">
              Photo #{String(activeIndex + 1).padStart(2, '0')} / {String(memories.length).padStart(2, '0')}
            </div>

            {/* Bottom Right: Zoom Action Icon */}
            <div className="absolute bottom-4 right-4 z-10 p-3 rounded-full bg-black/80 backdrop-blur-md text-gold-300 border border-white/20 group-hover:scale-110 shadow-lg transition-transform">
              <ZoomIn className="w-4 h-4" />
            </div>
          </div>

          {/* Right / Story Detail & Handwritten Caption */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-b from-charcoal-900 to-charcoal-950 border-t lg:border-t-0 lg:border-l border-white/10 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="space-y-6"
              >
                {/* Date and Location Badge */}
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gold-400">
                  {featured.memory_date && (
                    <span className="flex items-center gap-1.5 uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30">
                      <Calendar className="w-3.5 h-3.5" />
                      {featured.memory_date}
                    </span>
                  )}
                  {featured.location && (
                    <span className="flex items-center gap-1.5 text-champagne-300 font-sans tracking-wide">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      {featured.location}
                    </span>
                  )}
                </div>

                {/* Main Large Handwritten Caption & Secondary Line */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-[11px] uppercase tracking-widest text-champagne-400/60 font-mono">
                    Brother&apos;s Memory Note
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal leading-relaxed">
                    &ldquo;{featured.caption}&rdquo;
                  </h3>
                  {featured.subtext && (
                    <p className="text-sm sm:text-base font-serif italic text-gold-300/90 pt-1 leading-relaxed">
                      &ldquo;{featured.subtext}&rdquo;
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Controls & Sister Personalization */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-roseGold-300 font-serif flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
                <span>For {sisterName} ❤️</span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Memory"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-champagne-100 border border-white/15 hover:border-gold-400/50 shadow-md transition-all active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Memory"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-champagne-100 border border-white/15 hover:border-gold-400/50 shadow-md transition-all active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Polaroid-Style Gallery Thumbnails Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        {memories.map((mem, idx) => {
          const isSelected = idx === activeIndex;

          return (
            <motion.button
              key={mem.id}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveIndex(idx)}
              className={`group relative text-left rounded-2xl overflow-hidden p-3 transition-all duration-300 ${
                isSelected
                  ? 'bg-charcoal-800 border-2 border-gold-400 shadow-[0_0_25px_rgba(245,197,24,0.35)] ring-2 ring-gold-400/20'
                  : 'bg-charcoal-900/90 border border-white/10 hover:border-white/30'
              }`}
            >
              {/* Photo Box */}
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-black mb-2.5">
                {!failedImages[mem.id] ? (
                  <Image
                    src={mem.image_url}
                    alt={mem.caption}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-xs text-champagne-400">
                    📸 Memory #{idx + 1}
                  </div>
                )}

                {/* Index Pill */}
                <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono font-bold text-gold-300 border border-white/15">
                  #{String(idx + 1).padStart(2, '0')}
                </div>
              </div>

              {/* Caption Below Thumbnail */}
              <p
                className={`text-xs font-serif truncate transition-colors ${
                  isSelected ? 'text-gold-300 font-medium' : 'text-champagne-200 group-hover:text-white'
                }`}
              >
                &ldquo;{mem.caption}&rdquo;
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-charcoal-900 border-2 border-gold-500/40 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/80 text-white hover:bg-black transition-colors border border-white/20"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Lightbox Image with support for Portrait / Landscape at full 100% original quality */}
              <div className="relative h-[60vh] sm:h-[75vh] md:h-[80vh] w-full bg-black flex items-center justify-center p-2 sm:p-4">
                <Image
                  src={selectedMemory.image_url}
                  alt={selectedMemory.caption}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  unoptimized
                  priority
                />
              </div>

              {/* Lightbox Caption & Details */}
              <div className="p-6 bg-gradient-to-b from-charcoal-900 to-charcoal-950 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-3 text-xs font-mono text-gold-400">
                  {selectedMemory.memory_date && (
                    <span className="uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-gold-500/10 border border-gold-500/30">
                      {selectedMemory.memory_date}
                    </span>
                  )}
                  {selectedMemory.location && (
                    <span className="text-champagne-300">&bull; 📍 {selectedMemory.location}</span>
                  )}
                </div>
                <h4 className="text-lg sm:text-2xl font-serif text-white font-normal leading-relaxed">
                  &ldquo;{selectedMemory.caption}&rdquo;
                </h4>
                {selectedMemory.subtext && (
                  <p className="text-sm sm:text-base font-serif italic text-gold-300/90 pt-0.5 leading-relaxed">
                    &ldquo;{selectedMemory.subtext}&rdquo;
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
