'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChaosItem } from '@/lib/supabase/data';
import { Sparkles, Heart, Laugh, Smile, Flame, Star, Coffee } from 'lucide-react';

interface SceneChaosProps {
  items?: ChaosItem[];
  sisterName: string;
}

interface QuestionDef {
  id: string;
  tag: string;
  tagBg: string;
  tagText: string;
  rotation: number;
  question: string;
  options: {
    label: string;
    response: string;
  }[];
}

export const SceneChaos: React.FC<SceneChaosProps> = ({ sisterName }) => {
  const [answers, setAnswers] = useState<Record<string, { label: string; response: string }>>({});
  const [popEmoji, setPopEmoji] = useState<{ emoji: string; id: number } | null>(null);

  const questions: QuestionDef[] = [
    {
      id: 'q1',
      tag: 'Sticky Note 01',
      tagBg: 'bg-rose-500/20 border-rose-500/40 text-rose-300',
      tagText: 'Daily Disputes 🥊',
      rotation: -1.5,
      question: 'Who usually starts the argument? 😂',
      options: [
        {
          label: 'Definitely you 😌',
          response: 'Wow. Straight to the truth. Respect. 😂',
        },
        {
          label: 'Okay... maybe both 😂',
          response: 'Good answer. Nobody gets blamed today. 😌',
        },
      ],
    },
    {
      id: 'q2',
      tag: 'Sticky Note 02',
      tagBg: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
      tagText: 'Honesty Meter 🌡️',
      rotation: 1.2,
      question: 'Who is more annoying?',
      options: [
        {
          label: 'Me 😌',
          response: 'Very honest. I like that. 😂',
        },
        {
          label: 'My sister 😂',
          response: 'Of course you picked that answer. 😂',
        },
      ],
    },
    {
      id: 'q3',
      tag: 'Sticky Note 03',
      tagBg: 'bg-purple-500/20 border-purple-500/40 text-purple-300',
      tagText: 'The Golden Child 😇',
      rotation: -1,
      question: 'Who gets away with everything?',
      options: [
        {
          label: 'Me obviously 😎',
          response: 'That confidence is impressive. 😂',
        },
        {
          label: 'My sister 🙄',
          response: 'Finally... someone admitted it. 😂',
        },
      ],
    },
    {
      id: 'q4',
      tag: 'Sticky Note 04',
      tagBg: 'bg-amber-500/20 border-amber-500/40 text-amber-300',
      tagText: 'Peace & Quiet 🕊️',
      rotation: 1.8,
      question: 'Who would survive a whole day without arguing?',
      options: [
        {
          label: 'Me 😇',
          response: "That's the funniest answer here. 😂",
        },
        {
          label: 'Absolutely nobody 😂',
          response: 'Correct. We both know the truth. 😂',
        },
      ],
    },
    {
      id: 'q5',
      tag: 'Sticky Note 05',
      tagBg: 'bg-pink-500/20 border-pink-500/40 text-pink-300',
      tagText: 'Kitchen Mystery 🍫',
      rotation: -1.2,
      question: 'Who steals the snacks first?',
      options: [
        {
          label: 'Me immediately 😋',
          response: 'Zero guilt. Honestly iconic. 😂',
        },
        {
          label: 'My sister sneaking around 👀',
          response: 'We all know the snacks were gone in 5 minutes anyway. 😂',
        },
      ],
    },
    {
      id: 'q6',
      tag: 'Sticky Note 06',
      tagBg: 'bg-teal-500/20 border-teal-500/40 text-teal-300',
      tagText: 'Mirror Mirror 💅',
      rotation: 1.5,
      question: 'Who takes longer to get ready?',
      options: [
        {
          label: 'Me, perfection takes time 💁‍♀️',
          response: 'At least you own it! 😂',
        },
        {
          label: 'Definitely my sister ⏳',
          response: 'Family calendar delay officially blamed on her. 😂',
        },
      ],
    },
  ];

  const handleSelectOption = (qId: string, opt: { label: string; response: string }) => {
    setAnswers((prev) => ({ ...prev, [qId]: opt }));

    const emojis = ['😂', '😌', '🙄', '❤️', '✨', '🔥'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    setPopEmoji({ emoji: randomEmoji, id: Date.now() });
  };

  return (
    <section className="relative py-24 px-4 max-w-5xl mx-auto space-y-16 select-none">
      {/* Floating Emojis on Click */}
      <AnimatePresence>
        {popEmoji && (
          <motion.div
            key={popEmoji.id}
            initial={{ opacity: 1, y: 0, scale: 0.5 }}
            animate={{ opacity: 0, y: -60, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none fixed z-50 text-3xl"
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          >
            {popEmoji.emoji}
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION TITLE & SUBTITLE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-3"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-semibold tracking-widest uppercase text-roseGold-300 font-mono">
          <Laugh className="w-3.5 h-3.5 text-rose-400" />
          Chapter IV &bull; Sibling Truths
        </span>

        <h2 className="text-3xl sm:text-5xl font-serif text-white font-bold tracking-tight leading-tight">
          Okay, let&apos;s settle a few things... 😂
        </h2>

        <p className="text-champagne-300/85 text-sm sm:text-base font-serif italic max-w-lg mx-auto">
          &ldquo;Some very important questions that absolutely nobody asked.&rdquo;
        </p>

        <p className="text-xs text-gold-400/90 font-mono pt-1">
          {sisterName}, be honest... 😌
        </p>
      </motion.div>

      {/* PLAYFUL SCRAPBOOK-STYLE QUESTIONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {questions.map((q, idx) => {
          const currentAnswer = answers[q.id];

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, rotate: 0 }}
              style={{ rotate: `${q.rotation}deg` }}
              className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1C1226]/95 via-[#160B1E]/95 to-[#1C1226]/95 border-2 border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)] flex flex-col justify-between transition-transform duration-300 group hover:border-gold-400/40"
            >
              {/* Top Tag & Decorative Doodle */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${q.tagBg}`}
                >
                  {q.tagText}
                </span>
                <span className="text-sm opacity-60 group-hover:opacity-100 transition-opacity">
                  {idx % 2 === 0 ? '✨' : '💖'}
                </span>
              </div>

              {/* Question */}
              <div className="space-y-2 mb-6">
                <h3 className="text-xl sm:text-2xl font-serif text-white font-semibold leading-snug">
                  {q.question}
                </h3>
              </div>

              {/* Buttons / Options */}
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = currentAnswer?.label === opt.label;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt)}
                        className={`w-full py-3 px-3.5 rounded-2xl text-xs sm:text-sm font-serif font-medium transition-all duration-200 text-center flex items-center justify-center gap-1.5 active:scale-95 ${
                          isSelected
                            ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-lg shadow-rose-500/30 border border-white/30 font-bold scale-[1.02]'
                            : 'bg-white/5 hover:bg-white/10 text-champagne-200 border border-white/10 hover:border-white/20'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Response Bubble */}
                <AnimatePresence>
                  {currentAnswer && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.3 }}
                      className="p-3.5 rounded-2xl bg-charcoal-950/80 border border-gold-500/30 text-xs sm:text-sm text-gold-300 font-serif italic text-center shadow-inner mt-2"
                    >
                      &ldquo;{currentAnswer.response}&rdquo;
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* SMALL BROTHER COMMENT STICKY NOTE */}
      <motion.div
        initial={{ opacity: 0, rotate: -2, y: 20 }}
        whileInView={{ opacity: 1, rotate: -1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ rotate: 0 }}
        className="max-w-md mx-auto p-6 rounded-3xl bg-yellow-300 text-charcoal-950 shadow-2xl border-2 border-yellow-200 relative transition-transform duration-300"
      >
        <div className="w-10 h-3 bg-amber-900/20 rounded mx-auto -mt-8 mb-3" />
        <div className="space-y-1.5 font-serif text-center">
          <p className="text-xs uppercase tracking-widest text-amber-950 font-bold font-mono">
            Brother&apos;s Conclusion 📝
          </p>
          <p className="text-sm sm:text-base text-charcoal-900 font-medium leading-relaxed">
            &ldquo;Honestly, I shouldn&apos;t have asked these questions. 😂
            <br />
            But you answered them anyway.
            <br />
            <span className="font-bold">That tells me everything I need to know. 😌</span>&rdquo;
          </p>
        </div>
      </motion.div>

      {/* FINAL PLAYFUL SIBLING CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-charcoal-900/95 via-burgundy-950/90 to-charcoal-900/95 border-2 border-rose-500/40 shadow-2xl text-center max-w-2xl mx-auto space-y-4 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 text-4xl opacity-20 pointer-events-none">
          ❤️
        </div>

        <span className="inline-block text-xs uppercase tracking-widest text-gold-400 font-mono">
          Final Verdict
        </span>

        <h3 className="text-2xl sm:text-4xl font-serif text-white font-bold">
          Okay, that&apos;s enough questions. 😂
        </h3>

        <p className="text-base sm:text-xl text-champagne-200 font-serif font-light leading-relaxed">
          I already know you two too well.
          <br />
          Anyway... <span className="font-semibold text-roseGold-300">You&apos;re both stuck with me. ❤️</span>
        </p>

        <div className="pt-4 border-t border-white/10 flex flex-col items-center justify-center gap-2">
          <p className="text-xs sm:text-sm text-champagne-300/80 font-serif italic">
            &ldquo;Happy Raksha Bandhan 2026 from the brother you didn&apos;t choose. 😂&rdquo;
          </p>
          <div className="flex items-center gap-1 text-gold-400 animate-pulse mt-1">
            <Heart className="w-4 h-4 fill-current text-rose-500" />
            <span className="text-xs font-mono">Forever Bonded</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
