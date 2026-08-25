'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

interface MusicPlayerProps {
  audioSrc?: string;
  trackTitle?: string;
  artist?: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  audioSrc = '/audio/raksha-bandhan.mp3',
  trackTitle = 'Rakhi Theme — Soulful Strings',
  artist = 'Acoustic Melody',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Web Audio Synth ambient chime generator fallback if local mp3 is absent
  const synthAudioContextRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startSynthChimes = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!synthAudioContextRef.current) {
        synthAudioContextRef.current = new AudioCtx();
      }
      const ctx = synthAudioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Pentatonic soothing chime notes (Hz)
      const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];

      const playChime = () => {
        if (!isPlaying && synthIntervalRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        const note = notes[Math.floor(Math.random() * notes.length)];
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, ctx.currentTime);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.2);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 4.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 4.6);
      };

      playChime();
      synthIntervalRef.current = setInterval(playChime, 3000);
    } catch (e) {
      console.warn('Web Audio Ambient fallback unavailable:', e);
    }
  };

  const stopSynthChimes = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynthChimes();
      setIsPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // If file fails or not found, trigger the soothing ambient synth
            startSynthChimes();
            setIsPlaying(true);
          });
      } else {
        startSynthChimes();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    return () => {
      stopSynthChimes();
    };
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
      />

      {/* Floating Bottom-Right Soundtrack Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="flex items-center gap-3 bg-charcoal-900/90 border border-gold-500/30 backdrop-blur-xl px-4 py-2.5 rounded-full shadow-gold-glow"
            >
              {/* Animated Equalizer Bars */}
              <div className="flex items-end gap-1 h-4 w-5">
                {[1, 2, 3, 4].map((bar) => (
                  <motion.div
                    key={bar}
                    animate={
                      isPlaying
                        ? { height: ['20%', '100%', '40%', '80%', '20%'] }
                        : { height: '20%' }
                    }
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: bar * 0.15,
                      ease: 'easeInOut',
                    }}
                    className="w-1 bg-gold-400 rounded-full"
                  />
                ))}
              </div>

              {/* Track Title */}
              <div className="text-left pr-2">
                <p className="text-xs font-medium text-champagne-100 max-w-[140px] truncate">
                  {trackTitle}
                </p>
                <p className="text-[10px] text-champagne-400/70">{artist}</p>
              </div>

              {/* Mute toggle */}
              <button
                onClick={toggleMute}
                className="p-1.5 rounded-full hover:bg-white/10 text-champagne-300 transition-colors"
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Trigger Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (!isPlaying) {
              togglePlay();
              setIsExpanded(true);
            } else {
              setIsExpanded(!isExpanded);
            }
          }}
          aria-label={isPlaying ? 'Audio playing menu' : 'Start background music'}
          className={`relative p-3.5 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center ${
            isPlaying
              ? 'bg-gradient-to-r from-burgundy-700 to-crimson-600 text-gold-300 border border-gold-400/50 shadow-gold-glow'
              : 'bg-charcoal-900/90 text-champagne-300 border border-white/20 hover:border-gold-400 hover:text-white'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" onClick={(e) => { e.stopPropagation(); togglePlay(); }} />
          ) : (
            <Music className="w-5 h-5 animate-pulse" />
          )}

          {!isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
};
