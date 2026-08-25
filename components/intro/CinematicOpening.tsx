'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, Lock } from 'lucide-react';

export const CinematicOpening: React.FC = () => {
  // Timeline Stages:
  // 0: Darkness / Void
  // 1: Center Golden Spark appears
  // 2: SVG Glowing Golden Thread weaves the Rakhi
  // 3: "Somewhere between all the fights..."
  // 4: "...all the laughter..."
  // 5: "...all the teasing..."
  // 6: "...and all the completely unnecessary arguments..."
  // 7: "there's something pretty special."
  // 8: "Us. ❤️"
  // 9: The Two Sister Sanctuary Entry Cards (Lucky & Sonu)
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 800),   // Spark
      setTimeout(() => setStage(2), 2000),  // Thread draws
      setTimeout(() => setStage(3), 3600),  // "Somewhere between all the fights..."
      setTimeout(() => setStage(4), 5800),  // "...all the laughter..."
      setTimeout(() => setStage(5), 8000),  // "...all the teasing..."
      setTimeout(() => setStage(6), 10400), // "...and all the completely unnecessary arguments..."
      setTimeout(() => setStage(7), 13200), // "there's something pretty special."
      setTimeout(() => setStage(8), 16000), // "Us. ❤️"
      setTimeout(() => setStage(9), 18800), // Entry Cards
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleSkipIntro = () => {
    setStage(9);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-4 py-12 overflow-hidden bg-black select-none">
      {/* Skip Button */}
      {stage > 0 && stage < 9 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          whileHover={{ opacity: 1 }}
          onClick={handleSkipIntro}
          className="absolute top-6 right-6 z-40 text-xs tracking-widest font-mono text-gold-400/80 hover:text-gold-200 px-3.5 py-1.5 rounded-full border border-gold-500/20 bg-black/50 backdrop-blur-sm transition-all"
        >
          Skip &rarr;
        </motion.button>
      )}

      {/* Floating Golden Particles Aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full bg-burgundy-500/5 blur-[120px]" />
      </div>

      {/* SCENE: Central Golden Thread SVG Animation */}
      {stage >= 1 && stage <= 7 && (
        <div className="relative flex items-center justify-center my-6 z-10">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: stage >= 2 ? [1, 1.1, 1] : 1,
              opacity: 1,
            }}
            transition={{ duration: 2, repeat: stage >= 2 ? Infinity : 0, repeatType: 'reverse' }}
            className="relative"
          >
            <div className="absolute -inset-10 rounded-full bg-gradient-to-r from-gold-500/30 via-burgundy-600/20 to-gold-400/30 blur-2xl" />

            <svg
              width="240"
              height="240"
              viewBox="0 0 240 240"
              className="relative drop-shadow-[0_0_20px_rgba(245,197,24,0.6)]"
            >
              <motion.circle
                cx="120"
                cy="120"
                r="85"
                fill="none"
                stroke="url(#goldGradCinematic)"
                strokeWidth="2.5"
                strokeDasharray="540"
                strokeDashoffset="540"
                animate={{ strokeDashoffset: stage >= 2 ? 0 : 540 }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />

              <motion.circle
                cx="120"
                cy="120"
                r="64"
                fill="none"
                stroke="#FFE480"
                strokeWidth="1.5"
                strokeDasharray="400"
                strokeDashoffset="400"
                animate={{
                  strokeDashoffset: stage >= 2 ? 0 : 400,
                  rotate: stage >= 3 ? 360 : 0,
                }}
                transition={{
                  strokeDashoffset: { duration: 2.2, ease: 'easeInOut' },
                  rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
                }}
                style={{ originX: '120px', originY: '120px' }}
              />

              {/* Center Sacred Heart */}
              <motion.circle
                cx="120"
                cy="120"
                r="22"
                fill="#2B0B14"
                stroke="#F5C518"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: stage >= 2 ? 1 : 0 }}
                transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
              />

              <defs>
                <linearGradient id="goldGradCinematic" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4436A" />
                  <stop offset="50%" stopColor="#F5C518" />
                  <stop offset="100%" stopColor="#FFE480" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
      )}

      {/* SEQUENCED BROTHER TYPOGRAPHY */}
      <div className="relative z-20 min-h-[200px] flex flex-col items-center justify-center max-w-3xl mx-auto px-4">
        <AnimatePresence mode="wait">
          {/* Stage 3 */}
          {stage === 3 && (
            <motion.div
              key="s3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.9 }}
            >
              <p className="text-2xl sm:text-4xl font-serif text-champagne-100 font-light">
                &ldquo;Somewhere between all the fights...&rdquo;
              </p>
            </motion.div>
          )}

          {/* Stage 4 */}
          {stage === 4 && (
            <motion.div
              key="s4"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.9 }}
            >
              <p className="text-2xl sm:text-4xl font-serif text-champagne-100 font-light">
                &ldquo;...all the laughter...&rdquo;
              </p>
            </motion.div>
          )}

          {/* Stage 5 */}
          {stage === 5 && (
            <motion.div
              key="s5"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.9 }}
            >
              <p className="text-2xl sm:text-4xl font-serif text-champagne-100 font-light">
                &ldquo;...all the teasing...&rdquo;
              </p>
            </motion.div>
          )}

          {/* Stage 6 */}
          {stage === 6 && (
            <motion.div
              key="s6"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.9 }}
            >
              <p className="text-xl sm:text-3xl font-serif text-champagne-200 font-light leading-relaxed">
                &ldquo;...and all the completely unnecessary arguments...&rdquo;
              </p>
            </motion.div>
          )}

          {/* Stage 7 */}
          {stage === 7 && (
            <motion.div
              key="s7"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.9 }}
            >
              <p className="text-2xl sm:text-4xl font-serif text-gold-300 font-normal">
                there&apos;s something pretty special.
              </p>
            </motion.div>
          )}

          {/* Stage 8 */}
          {stage === 8 && (
            <motion.div
              key="s8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="space-y-3"
            >
              <h1 className="text-5xl sm:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-champagne-100 to-gold-400 drop-shadow-[0_0_25px_rgba(245,197,24,0.4)]">
                Us. ❤️
              </h1>
              <p className="text-sm sm:text-base text-champagne-300/80 font-mono">
                Happy Raksha Bandhan 2026 ❤️
              </p>
            </motion.div>
          )}

          {/* Stage 9: SISTER CHOICE CARDS */}
          {stage >= 9 && (
            <motion.div
              key="s9"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl mx-auto space-y-8"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-gold-500/20 text-xs font-semibold uppercase tracking-widest text-gold-300 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  For My Two Forever Sisters ❤️
                </span>

                <h2 className="text-3xl sm:text-5xl font-serif text-champagne-100 font-normal">
                  Choose Your Sanctuary
                </h2>
                <p className="text-xs sm:text-sm text-champagne-300/80 max-w-md mx-auto font-light font-serif italic">
                  &ldquo;I made this because saying nice things to your face is embarrassing. So I built a website instead.&rdquo; 😂
                </p>
              </div>

              {/* The Two Sister Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-4">
                {/* Lucky Card */}
                <Link href="/enter?for=lucky" className="block group">
                  <motion.div
                    whileHover={{ scale: 1.03, y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-burgundy-950/90 via-charcoal-900 to-burgundy-950/70 border border-burgundy-500/30 group-hover:border-burgundy-400/80 shadow-card-luxury group-hover:shadow-burgundy-glow transition-all duration-500 text-left flex flex-col justify-between min-h-[220px]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-burgundy-500/20 text-roseGold-300 border border-burgundy-500/30">
                          Sister 01
                        </span>
                        <Lock className="w-4 h-4 text-roseGold-400 group-hover:rotate-12 transition-transform" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-serif text-champagne-100 font-medium">
                        Made for Lucky ❤️
                      </h3>
                      <p className="text-sm text-champagne-300/80 mt-2 font-light">
                        &ldquo;You made it. I was starting to wonder if you&apos;d forgotten your own secret code.&rdquo; 😂
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-roseGold-300 font-medium">
                      <span>Enter Lucky&apos;s Room &rarr;</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </motion.div>
                </Link>

                {/* Sonu Card */}
                <Link href="/enter?for=sonu" className="block group">
                  <motion.div
                    whileHover={{ scale: 1.03, y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-[#1A1208]/95 via-charcoal-900 to-[#1A1208]/80 border border-gold-500/30 group-hover:border-gold-400/80 shadow-card-luxury group-hover:shadow-gold-glow transition-all duration-500 text-left flex flex-col justify-between min-h-[220px]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30">
                          Sister 02
                        </span>
                        <Lock className="w-4 h-4 text-gold-400 group-hover:rotate-12 transition-transform" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-serif text-champagne-100 font-medium">
                        Made for Sonu 💛
                      </h3>
                      <p className="text-sm text-champagne-300/80 mt-2 font-light">
                        &ldquo;Look who&apos;s here. Yes, this whole thing is actually for you.&rdquo; 😂
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gold-300 font-medium">
                      <span>Enter Sonu&apos;s Room &rarr;</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
