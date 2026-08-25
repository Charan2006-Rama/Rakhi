'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Check, Flame, Camera } from 'lucide-react';
import confetti from 'canvas-confetti';

interface InteractiveRakhiProps {
  sisterName: string;
  accentColor?: string;
  themeTone?: 'elegant' | 'playful';
}

export const InteractiveRakhi: React.FC<InteractiveRakhiProps> = ({
  sisterName,
  accentColor = '#D4436A',
  themeTone = 'elegant',
}) => {
  const [isTied, setIsTied] = useState(false);
  const [animationStep, setAnimationStep] = useState<number>(0);
  const [tapCount, setTapCount] = useState(0);
  const [easterEgg, setEasterEgg] = useState<string | null>(null);

  const isLucky = sisterName.toLowerCase().includes('lucky');

  const handleTieRakhi = () => {
    const nextTaps = tapCount + 1;
    setTapCount(nextTaps);

    if (isTied) {
      if (nextTaps >= 3) {
        setEasterEgg('Okay, stop touching that. 😂 It’s already tied!');
        setTimeout(() => setEasterEgg(null), 2500);
      }
      return;
    }

    // Trigger haptic vibration on mobile
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([40, 60, 40, 80]);
      } catch {
        // Ignore unsupported
      }
    }

    // Step 1: Lifts and starts glowing
    setAnimationStep(1);

    // Step 2: Thread sweeps outward
    setTimeout(() => {
      setAnimationStep(2);
    }, 700);

    // Step 3: Confetti, marigold petals, hearts, diyas burst
    setTimeout(() => {
      setAnimationStep(3);

      const colors = isLucky
        ? ['#D4436A', '#F5C518', '#FFE480', '#FAF6EE', '#B31332']
        : ['#F5C518', '#FFE480', '#D4436A', '#FAF6EE', '#D6A600'];

      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
        colors,
      });
    }, 1400);

    // Step 4: Rakhi settles & reveals emotional message
    setTimeout(() => {
      setIsTied(true);
      setAnimationStep(4);
    }, 2200);
  };

  return (
    <section className="relative flex flex-col items-center justify-center py-24 px-4 overflow-hidden select-none">
      {/* Background Soft Glow */}
      <div
        className="pointer-events-none absolute h-[600px] w-[600px] rounded-full blur-[140px] transition-all duration-1000 opacity-25"
        style={{
          background: isTied
            ? `radial-gradient(circle, ${accentColor} 0%, rgba(245, 197, 24, 0.6) 45%, transparent 75%)`
            : 'radial-gradient(circle, rgba(245, 197, 24, 0.3) 0%, rgba(212, 67, 106, 0.2) 50%, transparent 70%)',
        }}
      />

      {/* Floating Petals / Diyas during tying animation */}
      <AnimatePresence>
        {animationStep === 3 && (
          <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
            {['🌸', '❤️', '✨', '🪔', '💛', '🌸'].map((emoji, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, scale: 0.4, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  scale: 1.6,
                  x: (i % 2 === 0 ? 1 : -1) * (80 + i * 45),
                  y: (i % 3 === 0 ? -1 : 1) * (60 + i * 35),
                }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="text-3xl sm:text-4xl absolute"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* SECTION INTRODUCTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8 relative z-10 space-y-3 max-w-xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-xs font-semibold tracking-widest uppercase text-gold-400 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          The Digital Rakhi
        </span>

        <h2 className="text-3xl sm:text-5xl font-serif text-white font-bold tracking-tight leading-tight">
          {isTied ? 'Rakhi tied. ❤️' : 'Okay... this part is actually important. ❤️'}
        </h2>

        {!isTied && (
          <div className="space-y-1 text-sm sm:text-base text-champagne-300/85 font-serif italic">
            <p>&ldquo;Enough jokes for a minute. There&apos;s a Rakhi waiting for you.&rdquo;</p>
            <p className="text-xs text-roseGold-300/90 font-mono">
              (Yes, it&apos;s digital. Don&apos;t complain. 😂)
            </p>
          </div>
        )}

        {easterEgg && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-mono text-gold-300 pt-1"
          >
            {easterEgg}
          </motion.p>
        )}
      </motion.div>

      {/* THE CRAFTED DIGITAL RAKHI WITH SACRED THREADS */}
      <div className="relative flex flex-col items-center my-6 z-20 w-full max-w-2xl">
        {/* Subtle Rotating Traditional Mandala in Background */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-gold-400/20 transition-opacity duration-700 ${
            animationStep > 0 ? 'opacity-70 scale-110' : 'opacity-25 scale-100'
          }`}
        >
          <div className="w-full h-full rounded-full border-2 border-dashed border-gold-400/30 p-4">
            <div className="w-full h-full rounded-full border border-rose-500/20" />
          </div>
        </motion.div>

        {/* Realistic Silk Rakhi Thread Extending from Both Sides with Wave Animation */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-12 flex items-center justify-between pointer-events-none px-2 sm:px-8">
          {/* Left Thread SVG */}
          <svg className="w-1/2 h-8 overflow-visible" preserveAspectRatio="none" viewBox="0 0 200 30">
            <motion.path
              d="M 0 15 Q 50 5, 100 15 T 200 15"
              fill="none"
              stroke="#D4436A"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{
                d: [
                  'M 0 15 Q 50 5, 100 15 T 200 15',
                  'M 0 15 Q 50 25, 100 15 T 200 15',
                  'M 0 15 Q 50 5, 100 15 T 200 15',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 0 15 Q 50 22, 100 15 T 200 15"
              fill="none"
              stroke="#F5C518"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{
                d: [
                  'M 0 15 Q 50 22, 100 15 T 200 15',
                  'M 0 15 Q 50 8, 100 15 T 200 15',
                  'M 0 15 Q 50 22, 100 15 T 200 15',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
            {/* Thread Beads */}
            <circle cx="60" cy="15" r="4.5" fill="#F5C518" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="120" cy="15" r="5" fill="#D4436A" stroke="#F5C518" strokeWidth="1.5" />
            <circle cx="160" cy="15" r="4" fill="#F5C518" stroke="#FFFFFF" strokeWidth="1" />
          </svg>

          {/* Right Thread SVG */}
          <svg className="w-1/2 h-8 overflow-visible" preserveAspectRatio="none" viewBox="0 0 200 30">
            <motion.path
              d="M 0 15 Q 50 25, 100 15 T 200 15"
              fill="none"
              stroke="#D4436A"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{
                d: [
                  'M 0 15 Q 50 25, 100 15 T 200 15',
                  'M 0 15 Q 50 5, 100 15 T 200 15',
                  'M 0 15 Q 50 25, 100 15 T 200 15',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 0 15 Q 50 8, 100 15 T 200 15"
              fill="none"
              stroke="#F5C518"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{
                d: [
                  'M 0 15 Q 50 8, 100 15 T 200 15',
                  'M 0 15 Q 50 22, 100 15 T 200 15',
                  'M 0 15 Q 50 8, 100 15 T 200 15',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
            {/* Thread Beads */}
            <circle cx="40" cy="15" r="4" fill="#F5C518" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="80" cy="15" r="5" fill="#D4436A" stroke="#F5C518" strokeWidth="1.5" />
            <circle cx="140" cy="15" r="4.5" fill="#F5C518" stroke="#FFFFFF" strokeWidth="1" />
          </svg>
        </div>

        {/* Central Traditional Indian Rakhi Medallion */}
        <motion.button
          type="button"
          onClick={handleTieRakhi}
          whileHover={{ scale: 1.08, rotate: 2 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Tap to tie sacred Rakhi"
          className="relative z-30 w-40 h-40 sm:w-52 sm:h-52 rounded-full flex items-center justify-center cursor-pointer focus:outline-none group"
        >
          {/* Outer Sunburst Petals Ring */}
          <motion.div
            animate={{ rotate: isTied ? 360 : [0, 6, 0] }}
            transition={{ duration: isTied ? 30 : 6, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-4 h-16 sm:w-5 sm:h-20 bg-gradient-to-t from-gold-500 via-amber-400 to-transparent rounded-full opacity-85 shadow-sm"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-24px)`,
                }}
              />
            ))}
          </motion.div>

          {/* Crimson Velvet Border */}
          <div className="absolute inset-2 sm:inset-3 rounded-full bg-gradient-to-br from-crimson-600 via-burgundy-900 to-crimson-700 p-1.5 shadow-[0_0_25px_rgba(212,67,106,0.5)] border-2 border-gold-400 flex items-center justify-center">
            {/* Gold Beaded Inner Ring */}
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-charcoal-950 via-[#1F101A] to-charcoal-950 border-2 border-dashed border-gold-300/80 flex flex-col items-center justify-center p-3 shadow-inner relative overflow-hidden">
              {/* Shimmer Light Pulse */}
              <motion.div
                animate={{ x: ['-150%', '150%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 w-16 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              />

              {/* Gemstone Ruby Center with Sparkle */}
              <motion.div
                animate={{
                  scale: isTied ? [1, 1.2, 1] : [1, 1.06, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-rose-400 via-crimson-600 to-burgundy-950 border-2 border-gold-300 shadow-[0_0_15px_rgba(245,197,24,0.6)] flex items-center justify-center text-white"
              >
                {isTied ? (
                  <Check className="w-8 h-8 sm:w-10 sm:h-10 text-gold-200 stroke-[3]" />
                ) : (
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-gold-200 drop-shadow animate-pulse" />
                )}
              </motion.div>

              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-gold-300 mt-2 font-mono drop-shadow">
                {isTied ? 'Officially tied. ❤️' : 'Tap to Tie ✨'}
              </span>
            </div>
          </div>
        </motion.button>

        {/* Handcrafted Instruction Under Rakhi (Before Tying) */}
        {!isTied && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-center space-y-1"
          >
            <p className="text-sm font-serif font-bold text-gold-300 flex items-center justify-center gap-1">
              <Heart className="w-4 h-4 fill-current text-rose-500" />
              <span>Tap the Rakhi ❤️</span>
            </p>
            <p className="text-xs text-champagne-400/80 font-serif italic">
              &ldquo;Go on... I&apos;m waiting. 😂&rdquo;
            </p>
          </motion.div>
        )}
      </div>

      {/* REVEALED MESSAGE AFTER TYING */}
      <AnimatePresence>
        {isTied && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-8 max-w-2xl w-full text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1C1020]/95 via-charcoal-900/95 to-[#1C1020]/95 border-2 border-gold-500/40 shadow-2xl backdrop-blur-2xl z-30 space-y-6"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-xs font-serif font-bold text-roseGold-200">
              <Heart className="w-4 h-4 fill-current text-rose-500" />
              <span>Rakhi officially tied with unconditional love ❤️</span>
            </div>

            {/* Emotional Core Message */}
            <div className="space-y-4 font-serif text-base sm:text-xl text-champagne-100 leading-relaxed font-light">
              <p className="text-xl sm:text-2xl font-normal text-white">
                Distance doesn&apos;t change the fact that you&apos;re my sister.
              </p>
              <p className="text-champagne-300/90 text-sm sm:text-base">
                No matter how much you annoy me...
                <br />
                <span className="text-gold-300 font-bold text-base sm:text-lg">
                  ...you&apos;re still stuck with me. 😂❤️
                </span>
              </p>
            </div>

            {/* Personalized Sister Message */}
            <div className="p-6 rounded-2xl bg-charcoal-950/80 border border-white/10 text-left space-y-2">
              <p className="text-xs uppercase tracking-widest text-gold-400 font-mono font-bold">
                Special Note for {sisterName}
              </p>
              {isLucky ? (
                <div className="text-sm sm:text-base text-champagne-200 font-serif leading-relaxed space-y-2">
                  <p className="font-semibold text-white">Happy Raksha Bandhan 2026, Lucky. ❤️</p>
                  <p>Keep being the crazy, wonderful person you are.</p>
                  <p className="text-roseGold-300 italic">
                    Your annoying brother is always here for you. 😂
                  </p>
                </div>
              ) : (
                <div className="text-sm sm:text-base text-champagne-200 font-serif leading-relaxed space-y-2">
                  <p className="font-semibold text-white">Happy Raksha Bandhan 2026, Sonu. ❤️</p>
                  <p>Keep smiling, keep doing your thing, and keep annoying me occasionally. 😂</p>
                  <p className="text-gold-300 italic">
                    Your brother is always here for you.
                  </p>
                </div>
              )}
            </div>

            {/* Brotherly Humor Follow-up */}
            <div className="pt-2 text-xs sm:text-sm text-champagne-300/80 font-serif italic space-y-1">
              <p>&ldquo;Okay, enough emotions.&rdquo;</p>
              <p className="flex items-center justify-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-gold-400 inline" />
                <span>Don&apos;t expect me to say all this again tomorrow. 😂 Take a screenshot if you want proof.</span>
              </p>
            </div>

            {/* P.S. Brother Joke Card */}
            <div className="pt-4 border-t border-white/10">
              <div className="p-4 rounded-xl bg-yellow-400/10 border border-yellow-400/30 text-yellow-200 text-xs sm:text-sm font-sans font-medium">
                <span className="font-bold text-yellow-300">P.S.</span> You still owe me a Rakhi in real life. 😂 Digital doesn&apos;t count!
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
