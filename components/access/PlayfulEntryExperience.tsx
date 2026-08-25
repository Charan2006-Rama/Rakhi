'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, KeyRound, Lock, AlertCircle, Eye, EyeOff, PartyPopper } from 'lucide-react';
import { SisterProfile } from '@/lib/supabase/data';
import { Button } from '@/components/ui/Button';
import confetti from 'canvas-confetti';

interface PlayfulEntryExperienceProps {
  profiles: SisterProfile[];
  initialSlug?: string;
}

export const PlayfulEntryExperience: React.FC<PlayfulEntryExperienceProps> = ({
  profiles,
  initialSlug,
}) => {
  const router = useRouter();

  const normalizedInitial =
    initialSlug === 'sister-one' ? 'lucky' : initialSlug === 'sister-two' ? 'sonu' : initialSlug;

  const [selectedSister, setSelectedSister] = useState<'lucky' | 'sonu' | null>(
    normalizedInitial === 'lucky' ? 'lucky' : normalizedInitial === 'sonu' ? 'sonu' : null
  );

  // Flow Phases:
  // 'cards' -> The beautiful colorful opening with string lights, sticky notes, Lucky & Sonu cards
  // 'verify' -> "WAIT... 😳 Are you actually Lucky / Sonu?" + the moving "Yes, obviously 😎" button
  // 'code' -> "One last little thing... Tell me your secret code. 😌"
  // 'success' -> Golden celebration & navigation
  const [phase, setPhase] = useState<'cards' | 'verify' | 'code' | 'success'>(
    normalizedInitial ? 'verify' : 'cards'
  );

  // Moving Button State (approx 10 dodges, NO counter displayed)
  const [dodgeCount, setDodgeCount] = useState(0);
  const [dodgePos, setDodgePos] = useState<{ x: number; y: number; rotate: number }>({ x: 0, y: 0, rotate: 0 });
  const [floatingMessage, setFloatingMessage] = useState<string | null>(null);

  // Access Code State
  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isLucky = selectedSister === 'lucky';

  // Playful teaser messages during dodge (no numbers, no counters)
  const teaseMessages = [
    'Almost 😂',
    'Too slow 😌',
    'Nice try!',
    'Not yet 😂',
    'Catch me!',
    'Wait wait...',
    'Okay, calm down 😂',
    "You're really determined.",
    'Just a bit more...',
  ];

  // Select Sister from the cards
  const handleSelectSister = (sister: 'lucky' | 'sonu') => {
    setSelectedSister(sister);
    setPhase('verify');
    setDodgeCount(0);
    setDodgePos({ x: 0, y: 0, rotate: 0 });
    setFloatingMessage(null);
    setErrorMessage(null);
  };

  // Moving "Yes, obviously 😎" Button Dodge Logic (10 dodges before stopping)
  const handleButtonDodge = () => {
    if (dodgeCount >= 10) return;

    const nextCount = dodgeCount + 1;
    setDodgeCount(nextCount);

    if (nextCount < 10) {
      // Pick random teaser text
      const msg = teaseMessages[Math.floor(Math.random() * teaseMessages.length)];
      setFloatingMessage(msg);

      // Safe bounded movements (within ±85px X and ±40px Y) to guarantee 100% mobile safety
      const randX = (Math.random() * 2 - 1) * 85;
      const randY = (Math.random() * 2 - 1) * 40;
      const randRotate = (Math.random() * 2 - 1) * 8;

      setDodgePos({ x: randX, y: randY, rotate: randRotate });
    } else {
      // 10th dodge reached: Button settles permanently!
      setDodgePos({ x: 0, y: 0, rotate: 0 });
      setFloatingMessage(null);
    }
  };

  // When the user clicks the "Yes, obviously 😎" button
  const handleVerifyButtonClick = () => {
    if (dodgeCount < 10) {
      handleButtonDodge();
    } else {
      // Button has stopped moving! Advance to secret code screen
      setPhase('code');
    }
  };

  // Submit Access Code
  const handleSubmitCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessCode.trim()) {
      setErrorMessage('Tell me your secret code first! 😂');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: selectedSister,
          accessCode: accessCode.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setPhase('success');

        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: isLucky
            ? ['#D4436A', '#F5C518', '#FFE480', '#FAF6EE']
            : ['#F5C518', '#FFE480', '#D4436A', '#FAF6EE'],
        });

        setTimeout(() => {
          router.push(`/sister/${selectedSister}`);
          router.refresh();
        }, 1800);
      } else {
        const nextAttempts = attemptCount + 1;
        setAttemptCount(nextAttempts);

        if (nextAttempts === 1) {
          setErrorMessage("Hmm... that's not it. 😂");
        } else if (nextAttempts === 2) {
          setErrorMessage('Think harder.');
        } else {
          setErrorMessage('I know you know this. 😌');
        }
      }
    } catch {
      setErrorMessage('Network paused for a second. Try again! 😂');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center select-none">
      {/* Decorative String Lights across top */}
      <div className="absolute -top-10 left-0 right-0 flex justify-between items-center px-4 pointer-events-none opacity-80 z-20">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-1 h-2 bg-amber-900/60" />
            <motion.div
              animate={{
                opacity: [0.6, 1, 0.6],
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{
                duration: 2 + (i % 3) * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`w-3.5 h-4 rounded-full blur-[0.5px] shadow-lg ${
                i % 3 === 0
                  ? 'bg-amber-300 shadow-amber-300/80'
                  : i % 3 === 1
                  ? 'bg-rose-400 shadow-rose-400/80'
                  : 'bg-yellow-300 shadow-yellow-300/80'
              }`}
            />
          </div>
        ))}
      </div>

      {/* PHASE 1: THE COLORFUL SISTER CARDS OPENING PAGE */}
      {phase === 'cards' && (
        <motion.div
          key="phase-cards"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="w-full space-y-8 pt-4"
        >
          {/* Header Title with Sticky Notes */}
          <div className="relative flex flex-col items-center text-center px-4">
            {/* Left Sticky Note */}
            <motion.div
              initial={{ rotate: -8, opacity: 0 }}
              animate={{ rotate: -6, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="hidden md:block absolute -top-2 left-2 lg:left-8 w-44 p-3.5 rounded-lg bg-rose-400 text-charcoal-950 shadow-xl border border-rose-300 font-sans text-left z-10"
            >
              <div className="w-8 h-2.5 bg-rose-900/30 rounded-sm mx-auto -mt-4 mb-1" />
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-950">
                WARNING:
              </p>
              <p className="text-xs font-medium leading-snug mt-0.5">
                May cause embarrassing childhood memories 🤪
              </p>
            </motion.div>

            {/* Right Sticky Note */}
            <motion.div
              initial={{ rotate: 8, opacity: 0 }}
              animate={{ rotate: 6, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="hidden md:block absolute -top-2 right-2 lg:right-8 w-44 p-3.5 rounded-lg bg-yellow-300 text-charcoal-950 shadow-xl border border-yellow-200 font-sans text-left z-10"
            >
              <div className="w-8 h-2.5 bg-amber-900/30 rounded-sm mx-auto -mt-4 mb-1" />
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-950">
                P.S.
              </p>
              <p className="text-xs font-medium leading-snug mt-0.5">
                I love you both equally. Don&apos;t fight. 💕
              </p>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-3 max-w-xl mx-auto z-10">
              <span className="inline-block text-xs uppercase tracking-widest text-roseGold-300 font-mono">
                ✨ Shhh... top secret! 🤫
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-white font-bold leading-tight tracking-tight drop-shadow-md">
                Okay... Which One Is You? 😏
              </h1>
              <p className="text-sm sm:text-base text-champagne-200/90 font-serif italic max-w-lg mx-auto">
                &ldquo;Two sisters. Two surprises. One slightly annoying brother. 😂&rdquo;
              </p>
            </div>
          </div>

          {/* THE TWO SISTER CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 px-4 max-w-4xl mx-auto">
            {/* LUCKY CARD */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-charcoal-900/95 via-burgundy-950/90 to-charcoal-900/95 border-2 border-rose-500/50 shadow-[0_0_30px_rgba(212,67,106,0.25)] flex flex-col justify-between text-center overflow-hidden group"
            >
              {/* Card Header Doodles */}
              <div className="absolute top-4 left-4 text-xs font-mono text-rose-300 flex items-center gap-1">
                <span>👑</span>
              </div>
              <div className="absolute top-4 right-4 text-xs text-rose-300/80 font-serif italic">
                Drama Queen 💅
              </div>

              <div className="space-y-4 pt-2">
                {/* Avatar */}
                <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-rose-500 to-pink-300 p-1 shadow-lg shadow-rose-500/40">
                  <div className="w-full h-full rounded-full bg-charcoal-950 flex items-center justify-center overflow-hidden text-4xl sm:text-5xl">
                    👧🏻
                  </div>
                </div>

                {/* Ribbon Title */}
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    TEAM LUCKY
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif text-white font-bold tracking-tight">
                    Lucky <span className="text-rose-400">♡</span>
                  </h2>
                </div>

                {/* Playful Stats */}
                <div className="py-2 space-y-1 text-xs sm:text-sm text-champagne-200 font-sans font-medium">
                  <p>Drama level: <span className="text-rose-300 font-bold">98%</span></p>
                  <p>Attitude level: <span className="text-rose-300 font-bold">110%</span></p>
                  <p>Sweetness level: <span className="text-rose-300 font-bold">1000% 😌</span></p>
                </div>

                {/* Subtext description */}
                <div className="p-3 rounded-2xl bg-charcoal-950/70 border border-white/5 text-xs text-champagne-300/80 font-serif italic">
                  &ldquo;If you&apos;re Lucky, this room is all yours. Don&apos;t make me doubt. 😉&rdquo;
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => handleSelectSister('lucky')}
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 hover:from-rose-500 hover:to-pink-500 text-white font-serif font-semibold text-sm sm:text-base shadow-lg shadow-rose-600/40 border border-rose-300/40 flex items-center justify-center gap-2 transition-all group-hover:scale-105"
                >
                  <span>Enter Lucky&apos;s Room</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>

            {/* SONU CARD */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-charcoal-900/95 via-[#1A1308]/90 to-charcoal-900/95 border-2 border-yellow-500/50 shadow-[0_0_30px_rgba(245,197,24,0.25)] flex flex-col justify-between text-center overflow-hidden group"
            >
              {/* Card Header Doodles */}
              <div className="absolute top-4 left-4 text-xs font-mono text-yellow-300 flex items-center gap-1">
                <span>⭐</span>
              </div>
              <div className="absolute top-4 right-4 text-xs text-yellow-300/80 font-serif italic">
                Chill Queen 😎
              </div>

              <div className="space-y-4 pt-2">
                {/* Avatar */}
                <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-yellow-500 to-amber-300 p-1 shadow-lg shadow-yellow-500/40">
                  <div className="w-full h-full rounded-full bg-charcoal-950 flex items-center justify-center overflow-hidden text-4xl sm:text-5xl">
                    👧🏽
                  </div>
                </div>

                {/* Ribbon Title */}
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                    TEAM SONU
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif text-white font-bold tracking-tight">
                    Sonu <span className="text-yellow-400">♡</span>
                  </h2>
                </div>

                {/* Playful Stats */}
                <div className="py-2 space-y-1 text-xs sm:text-sm text-champagne-200 font-sans font-medium">
                  <p>Chill level: <span className="text-yellow-300 font-bold">99%</span></p>
                  <p>Innocence level: <span className="text-yellow-300 font-bold">5% 😇</span></p>
                  <p>Fun level: <span className="text-yellow-300 font-bold">Overloaded 😂</span></p>
                </div>

                {/* Subtext description */}
                <div className="p-3 rounded-2xl bg-charcoal-950/70 border border-white/5 text-xs text-champagne-300/80 font-serif italic">
                  &ldquo;If you&apos;re Sonu, this room is specially for you. No sharing allowed! 😎&rdquo;
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => handleSelectSister('sonu')}
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 hover:from-amber-400 hover:to-yellow-400 text-charcoal-950 font-serif font-bold text-sm sm:text-base shadow-lg shadow-yellow-500/40 border border-yellow-300/40 flex items-center justify-center gap-2 transition-all group-hover:scale-105"
                >
                  <span>Enter Sonu&apos;s Room</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Playful Ghost Banner */}
          <div className="max-w-xl mx-auto p-4 rounded-2xl bg-charcoal-900/80 border border-white/10 flex items-center justify-center gap-4 text-xs text-champagne-300/90 font-serif">
            <span className="text-2xl">👻</span>
            <span>Pick wisely... after all, I can be moody today. 😏</span>
            <span className="hidden sm:inline border-l border-white/10 pl-4 text-roseGold-300">
              Enter the right room, or I&apos;ll roast you. 🔥
            </span>
          </div>
        </motion.div>
      )}

      {/* PHASE 2: FUNNY VERIFICATION SCREEN & MOVING "Yes, obviously 😎" BUTTON */}
      {phase === 'verify' && (
        <motion.div
          key="phase-verify"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg mx-auto rounded-3xl bg-charcoal-900/95 border-2 border-white/15 p-8 sm:p-12 shadow-2xl backdrop-blur-2xl text-center space-y-6"
        >
          {/* Header */}
          <div className="space-y-3">
            <motion.span
              initial={{ scale: 0.8 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8 }}
              className="inline-block text-4xl mb-1"
            >
              😳
            </motion.span>
            <h2 className="text-2xl sm:text-3xl font-serif text-gold-300 font-bold uppercase tracking-wide">
              WAIT... 😳
            </h2>
            <h3 className="text-2xl sm:text-4xl font-serif text-white font-normal leading-relaxed">
              Are you actually {isLucky ? 'Lucky' : 'Sonu'}?
            </h3>
            <p className="text-base sm:text-lg text-champagne-200 font-serif font-light">
              Like... <span className="font-semibold italic">THE</span> {isLucky ? 'Lucky' : 'Sonu'}?
            </p>
            <p className="text-xs sm:text-sm text-champagne-300/80 font-serif italic pt-1">
              &ldquo;The one who is supposed to be reading this? 😂&rdquo;
            </p>
          </div>

          {/* Moving Button Playful Joke Area */}
          <div className="pt-6 relative min-h-[140px] flex flex-col items-center justify-center">
            {/* Floating Teaser Text */}
            <AnimatePresence>
              {floatingMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -10, scale: 1.05 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute -top-2 text-xs font-mono text-gold-300 font-semibold px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/40"
                >
                  {floatingMessage}
                </motion.div>
              )}
            </AnimatePresence>

            {/* If the button has finished dodging, show victory text */}
            {dodgeCount >= 10 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-1 mb-4"
              >
                <p className="text-base sm:text-lg font-serif text-gold-300 font-bold">
                  Okay okay... you win. 😂
                </p>
                <p className="text-sm font-serif text-champagne-100">
                  Come in, {isLucky ? 'Lucky ❤️' : 'Sonu ❤️'}
                </p>
              </motion.div>
            )}

            {/* ONLY ONE VISIBLE BUTTON: "Yes, obviously 😎" */}
            <motion.div
              animate={{
                x: dodgePos.x,
                y: dodgePos.y,
                rotate: dodgePos.rotate,
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              <button
                type="button"
                onMouseEnter={handleButtonDodge}
                onTouchStart={handleButtonDodge}
                onClick={handleVerifyButtonClick}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 hover:from-amber-400 hover:to-yellow-400 text-charcoal-950 font-serif font-bold text-base shadow-xl shadow-yellow-500/40 border-2 border-yellow-200 cursor-pointer transition-transform duration-150 active:scale-95"
              >
                Yes, obviously 😎
              </button>
            </motion.div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setPhase('cards');
                setSelectedSister(null);
              }}
              className="text-[11px] text-champagne-400/60 hover:text-gold-300 font-mono transition-colors"
            >
              &larr; Back to cards
            </button>
          </div>
        </motion.div>
      )}

      {/* PHASE 3: THE ACTUAL ACCESS CODE FORM */}
      {phase === 'code' && (
        <motion.div
          key="phase-code"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto rounded-3xl bg-charcoal-900/95 border-2 border-white/15 p-8 sm:p-10 shadow-2xl backdrop-blur-2xl space-y-6"
        >
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-mono">
              One last little thing...
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-normal">
              Tell me your secret code. 😌
            </h2>
            <p className="text-xs text-champagne-300/80 font-light">
              For {isLucky ? 'Lucky' : 'Sonu'} ❤️
            </p>
          </div>

          <form onSubmit={handleSubmitCode} className="space-y-4 pt-2">
            <div className="relative">
              <label htmlFor="secretCode" className="sr-only">
                Enter it here...
              </label>
              <div className="relative flex items-center">
                <KeyRound className="absolute left-4 w-5 h-5 text-gold-400/80 pointer-events-none" />
                <input
                  id="secretCode"
                  type={showCode ? 'text' : 'password'}
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Enter it here..."
                  disabled={isLoading}
                  autoComplete="off"
                  className="w-full bg-charcoal-950/80 border border-white/20 focus:border-gold-400 rounded-2xl pl-12 pr-12 py-3.5 text-sm sm:text-base text-champagne-100 placeholder-champagne-500/60 focus:outline-none focus:ring-2 focus:ring-gold-400/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowCode(!showCode)}
                  className="absolute right-4 text-champagne-400 hover:text-white focus:outline-none"
                  aria-label={showCode ? 'Hide secret key' : 'Show secret key'}
                >
                  {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-champagne-400" />}
                </button>
              </div>
            </div>

            {/* Error Feedback */}
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3.5 rounded-2xl bg-crimson-950/90 border border-crimson-500/40 text-roseGold-200 text-xs flex items-center gap-2 text-left"
                >
                  <AlertCircle className="w-4 h-4 text-crimson-400 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={isLoading}
              className="w-full mt-2 shadow-gold-glow"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-charcoal-950 border-t-transparent animate-spin" />
                  <span>Checking... 😂</span>
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <span>Let me in ❤️</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => {
                setPhase('cards');
                setSelectedSister(null);
              }}
              className="text-[11px] text-champagne-400/60 hover:text-gold-300 font-mono transition-colors"
            >
              &larr; Back to cards
            </button>
          </div>
        </motion.div>
      )}

      {/* PHASE 4: SUCCESSFUL ACCESS TRANSITION */}
      {phase === 'success' && (
        <motion.div
          key="phase-success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 max-w-md mx-auto text-center"
        >
          <div className="p-8 rounded-3xl bg-charcoal-900/90 border border-gold-500/40 shadow-gold-glow backdrop-blur-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-serif text-white font-normal">
              Welcome, {isLucky ? 'Lucky ❤️' : 'Sonu 💛'}
            </h2>
            <p className="text-base text-gold-300 font-serif italic">
              Your little surprise starts now.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};
