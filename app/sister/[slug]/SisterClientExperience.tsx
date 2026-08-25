'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CompleteSisterData } from '@/lib/supabase/data';
import { getSisterConfig } from '@/config/sisters.config';
import { ParticlesBackground } from '@/components/ui/ParticlesBackground';
import { SceneBeginning } from '@/components/story/SceneBeginning';
import { MemoryGallery } from '@/components/gallery/MemoryGallery';
import { SceneNeverSayEnough } from '@/components/story/SceneNeverSayEnough';
import { SceneChaos } from '@/components/story/SceneChaos';
import { SceneEmotionalPeak } from '@/components/story/SceneEmotionalPeak';
import { InteractiveRakhi } from '@/components/rakhi/InteractiveRakhi';
import { OpenWhenYouMissMe } from '@/components/envelope/OpenWhenYouMissMe';
import { MusicPlayer } from '@/components/music/MusicPlayer';
import { OneLastThing } from '@/components/finalSurprise/OneLastThing';
import { Sparkles, Heart, LogOut, Lock, ChevronDown, Smile } from 'lucide-react';

interface SisterClientExperienceProps {
  data: CompleteSisterData;
}

export const SisterClientExperience: React.FC<SisterClientExperienceProps> = ({ data }) => {
  const router = useRouter();
  const { profile, messages, memories, appreciationCards, chaosItems } = data;
  const config = getSisterConfig(profile.slug);

  // Inactivity / Idle Easter Egg State
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    let idleTimer: NodeJS.Timeout;

    const resetTimer = () => {
      setIsIdle(false);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setIsIdle(true);
      }, 45000); // 45 seconds idle
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('scroll', resetTimer);
    window.addEventListener('touchstart', resetTimer);
    window.addEventListener('keydown', resetTimer);

    idleTimer = setTimeout(() => setIsIdle(true), 45000);

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('touchstart', resetTimer);
      window.removeEventListener('keydown', resetTimer);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push(`/enter?for=${profile.slug}`);
      router.refresh();
    } catch {
      router.push(`/enter?for=${profile.slug}`);
    }
  };

  return (
    <div
      className={`relative min-h-screen selection:bg-[${config.colors.accent}] bg-gradient-to-b ${config.colors.gradient}`}
    >
      {/* Background ambient particles tailored to sister theme */}
      <ParticlesBackground
        color={profile.theme_tone === 'playful' ? 'gold' : 'rose'}
        count={50}
      />

      {/* Ambient glowing radial backdrop */}
      <div
        className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[140px] opacity-25"
        style={{ backgroundColor: config.colors.accent }}
      />

      {/* Floating Header Navigation */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-charcoal-950/60 border-b border-white/10 px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-full bg-white/5 text-gold-400 border border-white/10">
              <Heart className="w-4 h-4 fill-current" />
            </span>
            <span className="font-serif text-sm sm:text-base font-medium text-champagne-100">
              For {profile.display_name} ❤️
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className="hidden sm:inline-flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border font-mono"
              style={{
                backgroundColor: config.colors.badgeBg,
                color: config.colors.badgeText,
                borderColor: config.colors.border,
              }}
            >
              <Lock className="w-3 h-3" /> Private Sanctuary
            </span>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs text-champagne-300 hover:text-white px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors font-serif"
              aria-label="Lock sanctuary and exit"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock Room 🚪</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Welcome Banner */}
      <section className="relative pt-24 pb-16 px-4 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-widest mb-6 font-mono"
          style={{
            backgroundColor: config.colors.badgeBg,
            color: config.colors.badgeText,
            borderColor: config.colors.border,
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Made for {profile.display_name} Only ❤️</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif text-champagne-100 font-normal leading-tight"
        >
          For You,{' '}
          <span
            className="italic font-medium"
            style={{ color: config.colors.accent }}
          >
            {profile.display_name} ❤️
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-champagne-300/90 text-base sm:text-xl font-serif max-w-2xl mt-6 italic"
        >
          &ldquo;A tiny Raksha Bandhan 2026 surprise from your favourite brother.&rdquo;
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1, duration: 0.8 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
          }}
          className="mt-12 flex flex-col items-center gap-1.5 text-xs font-mono text-gold-400/80 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight * 0.8, behavior: 'smooth' })}
        >
          <span>Scroll. I promise it gets better.</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* Main Story Flow */}
      <main className="space-y-16 sm:space-y-24">
        {/* Scene 1: The Beginning */}
        {config.sectionConfig.showBeginning && messages.beginning && (
          <SceneBeginning
            sisterName={profile.display_name}
            title={messages.beginning.title}
            content={messages.beginning.content}
            subtext={messages.beginning.subtext}
            accentColor={config.colors.accent}
          />
        )}

        {/* Scene 2: Memories Gallery */}
        {config.sectionConfig.showMemories && memories.length > 0 && (
          <MemoryGallery memories={memories} sisterName={profile.display_name} />
        )}

        {/* Scene 3: Things I Won't Admit Out Loud */}
        {config.sectionConfig.showAppreciation && appreciationCards.length > 0 && (
          <SceneNeverSayEnough
            cards={appreciationCards}
            sisterName={profile.display_name}
          />
        )}

        {/* Scene 4: Sibling Drama & Interactive Questions */}
        {config.sectionConfig.showChaos && chaosItems.length > 0 && (
          <SceneChaos items={chaosItems} sisterName={profile.display_name} />
        )}

        {/* Scene 5: Real Talk (Emotional Peak) */}
        {config.sectionConfig.showEmotionalPeak && messages.emotional_peak && (
          <SceneEmotionalPeak
            sisterName={profile.display_name}
            title={messages.emotional_peak.title}
            content={messages.emotional_peak.content}
            subtext={messages.emotional_peak.subtext}
          />
        )}

        {/* Interactive Digital Rakhi */}
        {config.sectionConfig.showRakhi && (
          <InteractiveRakhi
            sisterName={profile.display_name}
            accentColor={config.colors.accent}
            themeTone={profile.theme_tone}
          />
        )}

        {/* Open When You Miss Me Envelope */}
        {config.sectionConfig.showEnvelope && messages.envelope && (
          <OpenWhenYouMissMe
            sisterName={profile.display_name}
            letterContent={messages.envelope.content}
            subtext={messages.envelope.subtext}
            accentColor={config.colors.accent}
          />
        )}

        {/* Final Surprise Reveal */}
        {config.sectionConfig.showFinalSurprise && messages.final_surprise && (
          <OneLastThing
            sisterName={profile.display_name}
            finalMessage={messages.final_surprise.content}
            subtext={messages.final_surprise.subtext}
            themeTone={profile.theme_tone}
          />
        )}
      </main>

      {/* Ambient Background Music Controller */}
      <MusicPlayer
        audioSrc={config.music.audioSrc}
        trackTitle={config.music.title}
        artist={config.music.artist}
      />

      {/* Inactivity Easter Egg Banner */}
      <AnimatePresence>
        {isIdle && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-charcoal-900/95 border border-gold-500/40 text-xs shadow-2xl backdrop-blur-md flex items-center gap-3 text-champagne-100"
          >
            <Smile className="w-5 h-5 text-gold-400 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gold-300">You still there? 👀</p>
              <p className="text-champagne-300/80 text-[11px]">I knew you&apos;d get distracted. 😂</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 text-center text-xs text-champagne-400/50 border-t border-white/5 mt-20 font-serif">
        <p>Made with mischief &amp; eternal love for Lucky and Sonu ❤️</p>
        <p className="mt-1 text-[11px] font-mono">Happy Raksha Bandhan 2026 ❤️</p>
      </footer>
    </div>
  );
};
