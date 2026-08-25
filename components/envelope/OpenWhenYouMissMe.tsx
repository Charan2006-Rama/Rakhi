'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface OpenWhenYouMissMeProps {
  sisterName: string;
  letterContent: string;
  subtext?: string;
  accentColor?: string;
}

export const OpenWhenYouMissMe: React.FC<OpenWhenYouMissMeProps> = ({
  sisterName,
  letterContent,
  subtext = 'Always your 24/7 brother hotline ❤️',
  accentColor = '#D4436A',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative py-24 px-4 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 space-y-3"
      >
        <span className="text-xs font-semibold tracking-widest uppercase text-roseGold-300 font-mono">
          Special Sealed Letter
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-champagne-100 font-normal">
          Open this when you miss me.
        </h2>
        <p className="text-champagne-300/80 text-sm sm:text-base max-w-md mx-auto font-light">
          &ldquo;Yes, I know. You probably will.&rdquo; 😌
        </p>
      </motion.div>

      {/* 3D Sealed Wax Envelope Card */}
      {!isOpen && (
        <motion.div
          whileHover={{ scale: 1.03, y: -6, rotateX: 5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsOpen(true)}
          className="relative w-full max-w-md cursor-pointer group perspective-1000"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal-900 via-burgundy-950/90 to-charcoal-900 p-8 sm:p-10 border border-white/15 shadow-card-luxury group-hover:border-gold-400/50 group-hover:shadow-gold-glow transition-all duration-500">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

            <div className="flex flex-col items-center text-center space-y-5 py-4">
              {/* Wax Seal */}
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-crimson-600 via-burgundy-700 to-crimson-900 flex items-center justify-center shadow-2xl border-2 border-gold-400/60 group-hover:scale-110 group-hover:shadow-gold-glow transition-transform duration-300">
                <Heart className="w-9 h-9 text-gold-300 fill-current" />
                <div className="absolute inset-1 rounded-full border border-dashed border-gold-300/50 animate-spin-slow" />
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-champagne-100 font-medium">
                  For {sisterName} ❤️
                </h3>
                <p className="text-xs tracking-wider uppercase text-gold-400/90 mt-1 font-mono flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Sealed Letter from Brother
                </p>
              </div>

              <div className="pt-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-2 rounded-full bg-white/10 text-champagne-200 border border-white/15 group-hover:bg-gold-500/20 group-hover:text-gold-200 transition-colors">
                  <Mail className="w-4 h-4" /> Tap to Open Letter ✉️
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Opened Modal: Hand-Written Style Letter */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#FAF6EE] text-charcoal-950 p-8 sm:p-12 shadow-2xl border-4 border-champagne-300"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-charcoal-600 hover:text-charcoal-950 hover:bg-black/5 transition-colors"
                aria-label="Close letter"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Letter Header */}
              <div className="border-b border-champagne-300 pb-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-widest text-burgundy-700 font-semibold font-mono">
                    Brother&apos;s Letter
                  </span>
                  <span className="text-xs text-charcoal-500 font-serif italic">
                    To {sisterName}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-burgundy-950 mt-1 font-semibold">
                  Hey {sisterName},
                </h3>
              </div>

              {/* Letter Body */}
              <div className="font-serif text-lg sm:text-xl text-charcoal-800 leading-relaxed space-y-4 font-light">
                <p className="whitespace-pre-line">{letterContent}</p>
              </div>

              {/* Letter Signoff */}
              <div className="mt-10 pt-5 border-t border-champagne-300 flex items-center justify-between text-xs sm:text-sm text-charcoal-600">
                <span className="font-medium text-burgundy-800">{subtext}</span>
                <span className="font-serif italic font-semibold text-burgundy-900">Always your brother ❤️</span>
              </div>

              <div className="mt-8 flex justify-center">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setIsOpen(false)}
                  className="!bg-charcoal-950 !text-white text-xs px-6 py-2.5"
                >
                  Fold &amp; Tuck Away 😌
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
