'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, X, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import confetti from 'canvas-confetti';

interface OneLastThingProps {
  sisterName: string;
  finalMessage?: string;
  subtext?: string;
  themeTone?: 'elegant' | 'playful';
}

export const OneLastThing: React.FC<OneLastThingProps> = ({
  sisterName,
  themeTone = 'elegant',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [stage, setStage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const isLucky = sisterName.toLowerCase().includes('lucky');
  const cleanSisterName = isLucky ? 'Lucky' : 'Sonu';

  const handleOpen = () => {
    setIsOpen(true);
    setStage(1);
    setIsSaved(false);

    // Staged sequence
    setTimeout(() => setStage(2), 1400); // "I'm glad you're my sister."
    setTimeout(() => setStage(3), 3200); // "Even when you're annoying. Especially when you're annoying. 😂"
    setTimeout(() => {
      setStage(4); // Grand Finale Card

      // Gentle celebratory golden confetti & petals
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 60,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#F5C518', '#D4436A', '#FFE480', '#FAF6EE'],
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 60,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#F5C518', '#D4436A', '#FFE480', '#FAF6EE'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }, 5200);
  };

  const handleKeepMemory = () => {
    setIsSaved(true);

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F5C518', '#D4436A', '#FFE480', '#FAF6EE'],
    });
  };

  return (
    <section className="py-28 px-4 text-center flex flex-col items-center justify-center select-none">
      {/* Prologue Trigger */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-md mx-auto space-y-4"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-xs font-semibold tracking-widest uppercase text-gold-400 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          Final Surprise
        </span>

        <h2 className="text-3xl sm:text-5xl font-serif text-white font-bold tracking-tight">
          One last thing...
        </h2>

        <p className="text-champagne-300/85 text-sm sm:text-base font-serif italic">
          &ldquo;A small confession before you leave.&rdquo;
        </p>

        <div className="pt-3">
          <Button
            variant="gold"
            size="lg"
            onClick={handleOpen}
            className="shadow-gold-glow animate-pulse-glow px-8 py-4 text-base font-serif font-bold"
          >
            <Sparkles className="w-5 h-5 text-charcoal-950" />
            <span>Fine, I&apos;ll say it &rarr;</span>
          </Button>
        </div>
      </motion.div>

      {/* Full-Screen Staged Cinematic Reveal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#0B050E]/98 via-[#150719]/98 to-[#0B050E]/98 backdrop-blur-2xl overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-champagne-200 hover:text-white hover:bg-white/20 transition-colors z-50 border border-white/15 shadow-lg"
              aria-label="Close Final Reveal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Ambient Background Glows */}
            <div className="pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-gold-500/15 blur-[140px] -top-20 left-1/2 -translate-x-1/2" />
            <div className="pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-rose-600/15 blur-[140px] -bottom-20 left-1/2 -translate-x-1/2" />

            <div className="relative max-w-2xl w-full text-center space-y-8 my-auto py-8">
              {/* Golden Thread Wave Graphic */}
              <div className="flex justify-center">
                <svg width="220" height="40" viewBox="0 0 220 40">
                  <motion.path
                    d="M 10 20 Q 60 5, 110 20 T 210 20"
                    fill="none"
                    stroke="#F5C518"
                    strokeWidth="2.5"
                    strokeDasharray="260"
                    strokeDashoffset="260"
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 2, ease: 'easeInOut' }}
                  />
                </svg>
              </div>

              {/* Staged Story Sequence */}
              <div className="min-h-[220px] flex flex-col items-center justify-center">
                {stage === 1 && (
                  <motion.p
                    key="s1"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="font-serif text-xl sm:text-3xl text-gold-300 font-light italic"
                  >
                    Take a deep breath...
                  </motion.p>
                )}

                {stage === 2 && (
                  <motion.p
                    key="s2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.9 }}
                    className="font-serif text-2xl sm:text-4xl text-white font-normal leading-relaxed"
                  >
                    &ldquo;I&apos;m glad you&apos;re my sister.&rdquo;
                  </motion.p>
                )}

                {stage === 3 && (
                  <motion.div
                    key="s3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.9 }}
                    className="space-y-3 font-serif text-2xl sm:text-4xl text-champagne-200 leading-relaxed font-light"
                  >
                    <p>&ldquo;Even when you&apos;re annoying.&rdquo;</p>
                    <p className="text-gold-400 font-medium">
                      Especially when you&apos;re annoying. 😂
                    </p>
                  </motion.div>
                )}

                {/* THE GRAND FINALE GREETING CARD */}
                {stage >= 4 && (
                  <motion.div
                    key="s4-card"
                    initial={{ opacity: 0, y: 30, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1C0F22]/95 via-[#160B1E]/95 to-[#1C0F22]/95 border-2 border-gold-400/50 shadow-[0_0_50px_rgba(245,197,24,0.25)] backdrop-blur-2xl space-y-6 overflow-hidden"
                  >
                    {/* Corner Floral Line-Art Doodles */}
                    <div className="absolute top-4 left-4 text-xs font-mono text-gold-400/50">
                      ✨
                    </div>
                    <div className="absolute top-4 right-4 text-xs font-mono text-gold-400/50">
                      ✨
                    </div>

                    {/* Main Greeting Typography */}
                    <div className="space-y-2">
                      <motion.h4
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-2xl sm:text-4xl md:text-5xl font-serif text-champagne-100 font-normal leading-tight tracking-tight"
                      >
                        Happy Raksha Bandhan 2026,
                      </motion.h4>

                      {/* Sister Name as Focal Point with Gentle Heartbeat Heart */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="flex items-center justify-center gap-2 pt-1"
                      >
                        <span className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-white to-gold-400 drop-shadow-md">
                          {cleanSisterName}
                        </span>
                        <motion.span
                          animate={{ scale: [1, 1.25, 1, 1.15, 1] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="inline-block"
                        >
                          <Heart className="w-7 h-7 sm:w-10 sm:h-10 text-rose-500 fill-current drop-shadow-[0_0_10px_rgba(212,67,106,0.8)]" />
                        </motion.span>
                      </motion.div>
                    </div>

                    {/* Gold Ornamental Divider */}
                    <div className="flex items-center justify-center gap-3 py-2 opacity-80">
                      <div className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400" />
                      <span className="text-gold-400 text-xs">❖</span>
                      <div className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400" />
                    </div>

                    {/* The Two Brothers Signature */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9, duration: 0.8 }}
                      className="space-y-1.5"
                    >
                      <p className="text-sm sm:text-base font-serif italic text-champagne-300/80">
                        — Your brothers,
                      </p>
                      <p className="text-xl sm:text-3xl font-serif font-semibold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-champagne-100 to-gold-300 tracking-wide drop-shadow">
                        Rama Charan &amp; Koushik
                      </p>
                    </motion.div>

                    {/* "Keep this memory ❤️" Button & Post-Click Reaction */}
                    <div className="pt-4 border-t border-white/10 space-y-3">
                      {!isSaved ? (
                        <div className="flex justify-center">
                          <Button
                            variant="gold"
                            size="md"
                            onClick={handleKeepMemory}
                            className="px-6 py-2.5 text-xs sm:text-sm font-serif font-semibold shadow-gold-glow"
                          >
                            <Heart className="w-4 h-4 fill-current text-rose-600" />
                            <span>Keep this memory ❤️</span>
                          </Button>
                        </div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-2"
                        >
                          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs sm:text-sm font-serif font-bold">
                            <Check className="w-4 h-4 text-gold-300" />
                            <span>Okay... now this one is yours forever. ❤️</span>
                          </div>

                          <p className="text-xs text-champagne-400/70 font-serif italic">
                            &ldquo;Okay, enough emotions. 😂 Don&apos;t expect this from us every day.&rdquo;
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
