'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Lock, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SceneEmotionalPeakProps {
  sisterName: string;
  title?: string;
  content?: string;
  subtext?: string;
}

export const SceneEmotionalPeak: React.FC<SceneEmotionalPeakProps> = ({
  sisterName,
  title = 'Okay... enough jokes for a minute.',
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isKept, setIsKept] = useState(false);
  const [visibleStep, setVisibleStep] = useState(0);

  // Progressive sentence sequencing
  useEffect(() => {
    const timers = [
      setTimeout(() => setVisibleStep(1), 600),   // "You're my sister."
      setTimeout(() => setVisibleStep(2), 1600),  // "We've annoyed each other."
      setTimeout(() => setVisibleStep(3), 2600),  // "We've laughed together."
      setTimeout(() => setVisibleStep(4), 3700),  // "We've blamed each other..."
      setTimeout(() => setVisibleStep(5), 4900),  // "But through all of it..."
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleSeriousClick = () => {
    setIsRevealed(true);
    // Trigger soft floating celebration
    try {
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.65 },
        colors: ['#F5C518', '#E6A15C', '#F472B6', '#FFF'],
        disableForReducedMotion: true,
      });
    } catch {
      // Fallback
    }
  };

  const handleKeepClick = () => {
    setIsKept(true);
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.75 },
        colors: ['#F472B6', '#FB7185', '#F5C518', '#A78BFA'],
        disableForReducedMotion: true,
      });
    } catch {
      // Fallback
    }
  };

  const initialSentences = [
    { text: "You're my sister.", delay: 0 },
    { text: "We've annoyed each other.", delay: 0 },
    { text: "We've laughed together.", delay: 0 },
    { text: "We've blamed each other for things we both did. 😂", delay: 0 },
    { text: 'But through all of it...', delay: 0 },
  ];

  return (
    <section className="relative min-h-screen py-28 sm:py-36 px-4 flex flex-col items-center justify-center bg-[#07030A] text-center overflow-hidden select-none">
      {/* Cinematic Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-burgundy-950/40 via-[#07030A]/90 to-[#07030A]" />
      
      {/* Slow-pulsing warm golden aura behind the centerpiece */}
      <motion.div
        animate={{
          scale: isRevealed ? [1, 1.15, 1] : [0.9, 1, 0.9],
          opacity: isRevealed ? [0.35, 0.55, 0.35] : [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] rounded-full bg-gradient-to-br from-gold-500/20 via-rose-500/15 to-transparent blur-[120px]"
      />

      {/* Floating Starlight Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: `${(i * 8.5) % 100}vw`,
              y: `${80 + (i * 7) % 30}vh`,
              opacity: 0,
            }}
            animate={{
              y: ['100vh', '-10vh'],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: 10 + (i % 5) * 3,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'linear',
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-gold-300/60 blur-[0.5px]"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Chapter Prologue Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-xs font-mono font-semibold tracking-widest uppercase text-gold-400">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            Chapter V &bull; Real Talk
          </div>
          
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif text-white font-normal tracking-tight pt-1">
            {title}
          </h2>
        </motion.div>

        {/* Sequential Sentences Stage */}
        <div className="space-y-6 sm:space-y-7 pt-2">
          {initialSentences.map((item, idx) => {
            const isVisible = visibleStep > idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-lg sm:text-2xl text-champagne-200/90 font-light leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Phase 2: Interactive Serious Reveal Button */}
        {!isRevealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={visibleStep >= 5 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-6"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSeriousClick}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-500/20 via-rose-500/25 to-gold-500/20 hover:from-gold-500/30 hover:via-rose-500/35 hover:to-gold-500/30 text-gold-200 border border-gold-400/40 shadow-[0_0_25px_rgba(245,197,24,0.2)] text-sm sm:text-base font-serif tracking-wide transition-all"
            >
              <Heart className="w-4 h-4 text-rose-400 fill-current animate-pulse" />
              <span>Okay, one serious thing... 😌</span>
            </motion.button>
          </motion.div>
        )}

        {/* Phase 3 & 4: Emotional Peak Centerpiece & Brotherly Humor */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10 pt-4"
            >
              {/* Golden Highlight Centerpiece */}
              <div className="relative py-8 px-6 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-gold-400/30 shadow-[0_0_50px_rgba(245,197,24,0.15)] backdrop-blur-md">
                <div className="space-y-3">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="inline-flex p-2.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 mb-2"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </motion.div>

                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-serif font-medium leading-relaxed sm:leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-champagne-100 to-gold-300">
                    I&apos;m genuinely lucky to have you, {sisterName}. ❤️
                  </h3>
                </div>
              </div>

              {/* Brotherly Humor Follow-up */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.9 }}
                className="space-y-3 pt-2"
              >
                <p className="text-base sm:text-xl font-serif text-champagne-300/90 italic leading-relaxed">
                  &ldquo;Okay, that&apos;s enough emotional damage for today. 😂&rdquo;
                </p>

                <div className="space-y-1 pt-2">
                  <p className="text-sm sm:text-base font-sans font-medium text-gold-300/90 flex items-center justify-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-gold-400" />
                    <span>Don&apos;t screenshot this part.</span>
                  </p>
                  <p className="text-xs sm:text-sm font-sans text-champagne-400/70">
                    I have a reputation to maintain. 😌❤️
                  </p>
                </div>
              </motion.div>

              {/* Playful "Keep this message" Interaction */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="pt-4"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleKeepClick}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-serif transition-all duration-300 border ${
                    isKept
                      ? 'bg-rose-500/20 text-rose-200 border-rose-400/40 shadow-[0_0_20px_rgba(244,114,182,0.3)]'
                      : 'bg-white/5 hover:bg-white/10 text-champagne-300 border-white/15 hover:border-gold-400/40 shadow-sm'
                  }`}
                >
                  {isKept ? (
                    <>
                      <Flame className="w-3.5 h-3.5 text-rose-400" />
                      <span>Okay okay... don&apos;t cry now 😂❤️</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-3.5 h-3.5 text-rose-400" />
                      <span>Fine, you can keep this message ❤️</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
