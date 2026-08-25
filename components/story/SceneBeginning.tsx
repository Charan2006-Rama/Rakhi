'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations/variants';
import { Sparkles, Heart } from 'lucide-react';

interface SceneBeginningProps {
  sisterName: string;
  title?: string;
  content: string;
  subtext?: string;
  accentColor?: string;
}

export const SceneBeginning: React.FC<SceneBeginningProps> = ({
  sisterName,
  title,
  content,
  subtext = 'A tiny Raksha Bandhan 2026 surprise from your favourite brother ❤️',
  accentColor = '#D4436A',
}) => {
  return (
    <section className="relative min-h-[75vh] flex flex-col items-center justify-center py-20 px-4 text-center max-w-4xl mx-auto">
      {/* Decorative Prologue Header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-gold-300 mb-8 backdrop-blur-md"
      >
        <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        <span>Chapter I &bull; {sisterName}&apos;s Sanctuary</span>
      </motion.div>

      {/* Main Heartfelt Note Card */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative w-full p-8 sm:p-14 rounded-3xl bg-charcoal-900/80 border border-white/10 backdrop-blur-2xl shadow-card-luxury text-left sm:text-center overflow-hidden"
      >
        {/* Subtle background glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: accentColor }}
        />

        <div className="relative z-10 space-y-6">
          <h3
            className="text-3xl sm:text-5xl font-serif font-medium"
            style={{ color: accentColor }}
          >
            {title || `${sisterName}... You made it. 😂`}
          </h3>

          <p className="font-serif text-lg sm:text-2xl text-champagne-100 leading-relaxed font-light whitespace-pre-line">
            {content}
          </p>

          <div className="pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs sm:text-sm text-gold-300 font-medium font-serif">
            <Heart className="w-4 h-4 text-crimson-500 fill-current" />
            <span>{subtext}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
