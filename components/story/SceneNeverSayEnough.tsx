'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppreciationCard } from '@/lib/supabase/data';
import { Heart, Sparkles, ArrowRight, ArrowLeft, Smile, Shield, Sun, Eye, RotateCcw } from 'lucide-react';

interface SceneNeverSayEnoughProps {
  cards: AppreciationCard[];
  sisterName: string;
}

export const SceneNeverSayEnough: React.FC<SceneNeverSayEnoughProps> = ({ cards, sisterName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [easterEggText, setEasterEggText] = useState<string | null>(null);
  const [easterEggId, setEasterEggId] = useState<number>(0);

  const totalCards = cards.length;
  const isFinalView = currentIndex >= totalCards;
  const activeCard = cards[currentIndex];

  // Colors for the physical paper notes
  const paperColors = [
    { bg: 'bg-[#FFFDF5]', text: 'text-charcoal-950', border: 'border-amber-200/80', shadow: 'shadow-amber-950/40' },
    { bg: 'bg-[#FFF0F5]', text: 'text-charcoal-950', border: 'border-rose-200/80', shadow: 'shadow-rose-950/40' },
    { bg: 'bg-[#FEFCE8]', text: 'text-charcoal-950', border: 'border-yellow-200/80', shadow: 'shadow-yellow-950/40' },
    { bg: 'bg-[#F3E8FF]', text: 'text-charcoal-950', border: 'border-purple-200/80', shadow: 'shadow-purple-950/40' },
    { bg: 'bg-[#EFF6FF]', text: 'text-charcoal-950', border: 'border-blue-200/80', shadow: 'shadow-blue-950/40' },
    { bg: 'bg-[#FDF2F8]', text: 'text-charcoal-950', border: 'border-pink-200/80', shadow: 'shadow-pink-950/40' },
    { bg: 'bg-[#FFFBEB]', text: 'text-charcoal-950', border: 'border-amber-200/80', shadow: 'shadow-amber-950/40' },
  ];

  // Playful progress teasing messages instead of boring "1/6"
  const getTeaseMessage = (idx: number) => {
    if (idx === 0) return 'Read carefully. I probably won’t say this again. 😌';
    if (idx === 1) return 'Still reading? 😏';
    if (idx === 2) return "You're really committed to this. 😂";
    if (idx === 3) return 'Getting soft over there? 🥺';
    if (idx === 4) return 'Almost done... don’t get used to this.';
    if (idx === 5) return 'Just one or two more secrets...';
    return 'Final confession coming up! 🤫';
  };

  const handleNext = () => {
    if (currentIndex < totalCards) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleEasterEggClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const easterEggs = [
      'Hey! That’s private. 😂',
      'You’re very curious, aren’t you? 👀',
      'No peeking behind the curtain! 😌',
      'Stop touching my notes! 😂',
    ];
    const rand = easterEggs[Math.floor(Math.random() * easterEggs.length)];
    setEasterEggText(rand);
    setEasterEggId(Date.now());

    setTimeout(() => {
      setEasterEggText(null);
    }, 2200);
  };

  return (
    <section className="relative py-24 px-4 max-w-5xl mx-auto space-y-12 select-none">
      {/* Easter Egg Popup */}
      <AnimatePresence>
        {easterEggText && (
          <motion.div
            key={easterEggId}
            initial={{ opacity: 0, y: 15, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-charcoal-950/95 border-2 border-gold-400 text-gold-300 text-xs sm:text-sm font-mono shadow-2xl backdrop-blur-xl"
          >
            {easterEggText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Prologue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-3"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-semibold tracking-widest uppercase text-roseGold-300 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          Chapter III &bull; Secret Confessions
        </span>

        <h2 className="text-3xl sm:text-5xl font-serif text-white font-bold tracking-tight">
          Okay... I have to admit a few things. 😶
        </h2>

        <p className="text-champagne-300/85 text-sm sm:text-base max-w-lg mx-auto font-serif italic">
          &ldquo;Don&apos;t get used to this. I have a reputation to maintain. 😂&rdquo;
        </p>

        <p className="text-xs text-gold-400/90 font-mono pt-1">
          {getTeaseMessage(currentIndex)}
        </p>
      </motion.div>

      {/* MAIN INTERACTIVE CONFESSION DESK */}
      <div className="relative min-h-[420px] sm:min-h-[460px] flex items-center justify-center pt-4">
        {/* Layered Background Notes Behind Active Card (Stack Effect) */}
        {!isFinalView && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Third Card Behind */}
            {currentIndex + 2 < totalCards && (
              <div
                className="absolute w-[92%] sm:w-[500px] h-[320px] rounded-3xl bg-[#FFF9E6]/40 border border-amber-300/30 shadow-lg transform -rotate-3 scale-90 translate-y-4"
              />
            )}
            {/* Second Card Behind */}
            {currentIndex + 1 < totalCards && (
              <div
                className="absolute w-[95%] sm:w-[520px] h-[330px] rounded-3xl bg-[#FFF5F8]/60 border border-rose-300/40 shadow-xl transform rotate-2 scale-95 translate-y-2"
              />
            )}
          </div>
        )}

        {/* ACTIVE CARD IN FRONT */}
        <AnimatePresence mode="wait">
          {!isFinalView && activeCard ? (
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, scale: 0.92, y: 20, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: (currentIndex % 2 === 0 ? -1 : 1.5) }}
              exit={{ opacity: 0, scale: 0.88, y: -40, rotate: (currentIndex % 2 === 0 ? 6 : -6) }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
              className={`relative z-10 w-full max-w-lg p-8 sm:p-10 rounded-3xl border-2 shadow-2xl ${
                paperColors[currentIndex % paperColors.length].bg
              } ${paperColors[currentIndex % paperColors.length].border} ${
                paperColors[currentIndex % paperColors.length].shadow
              }`}
            >
              {/* Scotch Tape Graphic at Top */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-white/70 backdrop-blur-sm border border-amber-900/10 rounded-sm shadow-sm transform -rotate-1 pointer-events-none" />

              {/* Little Heart Sticker / Easter Egg Trigger */}
              <button
                type="button"
                onClick={handleEasterEggClick}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-rose-500 hover:scale-125 transition-transform"
                aria-label="Secret Heart"
              >
                <Heart className="w-5 h-5 fill-current animate-pulse" />
              </button>

              {/* Note Content */}
              <div className="space-y-6 pt-2">
                {/* Header Tag */}
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-charcoal-950/10 text-charcoal-900 font-mono border border-black/10">
                    CONFESSION #{String(currentIndex + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Confession Headline */}
                <h3 className="text-2xl sm:text-3xl font-serif text-charcoal-950 font-bold leading-snug">
                  &ldquo;{activeCard.title}&rdquo;
                </h3>

                {/* Confession Teasing Body */}
                <p className="text-base sm:text-lg text-charcoal-800 font-serif italic leading-relaxed pt-1">
                  {activeCard.text}
                </p>

                {/* Bottom Footer Details */}
                <div className="pt-6 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs text-rose-700 font-serif font-semibold">
                    For {sisterName} ❤️
                  </span>

                  {/* Navigation Buttons */}
                  <div className="flex items-center gap-2">
                    {currentIndex > 0 && (
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-3.5 py-2 rounded-full bg-black/5 hover:bg-black/10 text-charcoal-900 text-xs font-serif font-semibold border border-black/10 transition-all flex items-center gap-1 active:scale-95"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-5 py-2.5 rounded-full bg-charcoal-950 hover:bg-charcoal-900 text-champagne-100 text-xs sm:text-sm font-serif font-bold shadow-lg shadow-black/30 border border-white/20 transition-all flex items-center gap-1.5 active:scale-95 group"
                    >
                      <span>Okay... next one</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* FINAL VERDICT CARD WHEN STACK COMPLETES */
            <motion.div
              key="final-confession-card"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-full max-w-lg p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FFFDF5] to-[#FEF3C7] border-2 border-amber-300 shadow-2xl text-center space-y-5"
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-6 bg-rose-200/80 backdrop-blur-sm border border-rose-900/10 rounded-sm shadow-sm transform rotate-1 pointer-events-none" />

              <span className="inline-block text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-amber-900/10 text-amber-950 font-bold font-mono">
                Final Confession 🏁
              </span>

              <h3 className="text-2xl sm:text-3xl font-serif text-charcoal-950 font-bold leading-tight">
                Okay, that&apos;s enough feelings for one day. 😂
              </h3>

              <div className="space-y-2 text-sm sm:text-base text-charcoal-800 font-serif leading-relaxed">
                <p>You&apos;ve officially seen more emotions from me than usual.</p>
                <p className="font-bold text-amber-950">Don&apos;t expect this every day. 😌</p>
              </div>

              <div className="pt-4 border-t border-amber-900/15 space-y-3">
                <p className="text-sm font-serif italic text-rose-700 font-semibold">
                  Happy Raksha Bandhan 2026, {sisterName} ❤️
                </p>
                <p className="text-xs text-charcoal-600 font-mono">
                  &ldquo;Now go before I get embarrassed.&rdquo; 😂
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentIndex(0)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-950/10 hover:bg-amber-950/20 text-charcoal-900 text-xs font-mono transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Read from beginning</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
