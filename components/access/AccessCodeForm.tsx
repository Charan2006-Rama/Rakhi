'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Lock, ArrowRight, Sparkles, Heart, AlertCircle, Eye, EyeOff, PartyPopper } from 'lucide-react';
import { SisterProfile } from '@/lib/supabase/data';
import { Button } from '@/components/ui/Button';
import confetti from 'canvas-confetti';

interface AccessCodeFormProps {
  profiles: SisterProfile[];
  initialSlug?: string;
}

export const AccessCodeForm: React.FC<AccessCodeFormProps> = ({ profiles, initialSlug }) => {
  const router = useRouter();

  // Normalize target sister slug from query param (/enter?for=lucky or /enter?for=sister-one)
  const targetSlug =
    initialSlug === 'sister-one' ? 'lucky' : initialSlug === 'sister-two' ? 'sonu' : initialSlug || 'lucky';

  const activeProfile = profiles.find((p) => p.slug === targetSlug) || profiles[0];
  const isLucky = targetSlug === 'lucky';

  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // 10th Attempt Surrender Celebration
  const [hasSurrendered, setHasSurrendered] = useState(false);

  // Moving Button State ("No, let me in 😤")
  const [dodgeCount, setDodgeCount] = useState(0);
  const [dodgeOffset, setDodgeOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dodgeButtonText, setDodgeButtonText] = useState('No, let me in 😤');

  const getWrongCodeMessage = (attempts: number) => {
    switch (attempts) {
      case 1:
        return 'Hmm... nope 😂';
      case 2:
        return 'Nice try. 😏';
      case 3:
        return 'You really thought that would work?';
      case 4:
        return "We're getting nowhere here, genius. 😂";
      case 5:
        return 'Should I call your brother?';
      case 6:
        return 'I AM your brother. Never mind. 😂';
      case 7:
        return 'Okay... this is becoming embarrassing.';
      case 8:
        return 'At this point even the Rakhi is disappointed. 😭';
      case 9:
        return 'One more. I believe in you. Sort of.';
      default:
        return 'FINE!!! 😂 You have suffered enough.';
    }
  };

  const triggerSurrenderCelebration = () => {
    setHasSurrendered(true);

    // Emoji Confetti Shower
    const scalar = 3;
    const emojiConfetti = confetti.shapeFromText({ text: '😂' });
    const heartConfetti = confetti.shapeFromText({ text: '❤️' });
    const cryConfetti = confetti.shapeFromText({ text: '😭' });
    const partyConfetti = confetti.shapeFromText({ text: '🎉' });
    const rollConfetti = confetti.shapeFromText({ text: '🙄' });

    confetti({
      shapes: [emojiConfetti, heartConfetti, cryConfetti, partyConfetti, rollConfetti],
      scalar,
      particleCount: 40,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  // Moving Button Dodge Logic (max 3 dodges)
  const handleDodge = () => {
    if (dodgeCount >= 3) return;

    const nextCount = dodgeCount + 1;
    setDodgeCount(nextCount);

    if (nextCount === 1) {
      setDodgeOffset({ x: (Math.random() > 0.5 ? 1 : -1) * 75, y: (Math.random() > 0.5 ? 1 : -1) * 35 });
      setDodgeButtonText('Catch me 😏');
    } else if (nextCount === 2) {
      setDodgeOffset({ x: (Math.random() > 0.5 ? 1 : -1) * 85, y: (Math.random() > 0.5 ? 1 : -1) * 45 });
      setDodgeButtonText('Almost 😂');
    } else if (nextCount === 3) {
      setDodgeOffset({ x: 0, y: 0 });
      setDodgeButtonText('Okay okay!');
    }
  };

  // Submit Access Code
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessCode.trim()) {
      setErrorMessage("Type your secret code first, genius 😂");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          slug: targetSlug,
          accessCode: accessCode.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push(`/sister/${targetSlug}`);
        router.refresh();
      } else {
        const nextAttempts = attemptCount + 1;
        setAttemptCount(nextAttempts);

        if (nextAttempts >= 10) {
          triggerSurrenderCelebration();
        } else {
          setErrorMessage(getWrongCodeMessage(nextAttempts));
        }
      }
    } catch {
      setErrorMessage('Network paused for a moment. Try again! 😂');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSurrenderEnter = () => {
    setAttemptCount(0);
    setHasSurrendered(false);
    setErrorMessage('Ask your brother for the secret key! 😂❤️');
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        animate={attemptCount >= 10 ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-charcoal-900/90 border border-white/10 p-8 sm:p-10 shadow-card-luxury backdrop-blur-2xl space-y-6 text-center"
      >
        {/* Header Icon */}
        <div className="inline-flex items-center justify-center p-3.5 rounded-2xl bg-gold-500/10 text-gold-400 border border-gold-500/20">
          <Lock className="w-6 h-6" />
        </div>

        {/* Personalized Sister Header */}
        {!hasSurrendered ? (
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-serif text-champagne-100 font-normal">
              {isLucky ? 'Ahhh... Lucky is here. 😌' : "Look who finally arrived... Sonu. 😂"}
            </h2>
            <p className="text-sm text-champagne-300/80 font-light">
              {isLucky
                ? "Okay, okay. Don't get too excited. I made something for you."
                : 'Yes, this is actually for you.'}
            </p>
            <p className="text-xs uppercase tracking-widest text-gold-400/90 font-mono pt-1">
              {isLucky ? "Prove that you're actually Lucky 😌" : "Make sure you're actually you 😂"}
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-3"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-mono">
              <PartyPopper className="w-3.5 h-3.5" /> 10 Attempts Surrendered!
            </span>
            <h2 className="text-3xl font-serif text-gold-300 font-bold">
              FINE!!! 😂
            </h2>
            <p className="text-sm text-champagne-200 font-light">
              You&apos;ve suffered enough.
            </p>
            <p className="text-base text-champagne-100 font-serif font-medium">
              Okay okay!!! You win. 😂 Come inside, {activeProfile?.display_name} ❤️
            </p>
          </motion.div>
        )}

        {/* Normal Access Code Form */}
        {!hasSurrendered ? (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="relative">
              <label htmlFor="accessCode" className="sr-only">
                Your secret code...
              </label>
              <div className="relative flex items-center">
                <KeyRound className="absolute left-4 w-5 h-5 text-gold-400/80 pointer-events-none" />
                <input
                  id="accessCode"
                  type={showCode ? 'text' : 'password'}
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Your secret code..."
                  disabled={isLoading}
                  autoComplete="off"
                  className="w-full bg-charcoal-950/80 border border-white/15 focus:border-gold-400/80 rounded-2xl pl-12 pr-12 py-3.5 text-sm sm:text-base text-champagne-100 placeholder-champagne-500/60 focus:outline-none focus:ring-2 focus:ring-gold-400/30 transition-all"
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

            {/* Playful Wrong Code Reaction */}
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
                  <span>Let me in &rarr;</span>
                </span>
              )}
            </Button>
          </form>
        ) : (
          <div className="pt-3">
            <Button
              onClick={handleSurrenderEnter}
              variant="gold"
              size="lg"
              disabled={isLoading}
              className="w-full shadow-gold-glow animate-pulse-glow"
            >
              <span>Enter Sanctuary ❤️ &rarr;</span>
            </Button>
          </div>
        )}

        {/* Playful Moving Button Tease after 3+ failed attempts */}
        {attemptCount >= 3 && !hasSurrendered && (
          <div className="pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs text-champagne-300 font-serif italic">
              &ldquo;Maybe I should just leave you outside...&rdquo;
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setErrorMessage('Good girl. Try typing your code again! 😂')}
                className="text-xs text-champagne-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 transition-colors"
              >
                Okay, I&apos;ll behave 😇
              </button>

              <motion.button
                type="button"
                animate={{ x: dodgeOffset.x, y: dodgeOffset.y }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                onMouseEnter={handleDodge}
                onTouchStart={handleDodge}
                onClick={handleDodge}
                className="text-xs text-roseGold-300 px-4 py-2 rounded-full bg-crimson-950/60 border border-crimson-500/40 transition-colors"
              >
                {dodgeButtonText}
              </motion.button>
            </div>
          </div>
        )}

        <div className="pt-2 text-center">
          <p className="text-[11px] text-champagne-400/60 font-mono flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-gold-400" />
            Private Sanctuary &bull; Exclusively for {activeProfile?.display_name}
          </p>
        </div>
      </motion.div>
    </div>
  );
};
