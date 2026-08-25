export interface SisterThemeConfig {
  slug: string;
  displayName: string;
  nickname: string;
  themeTone: 'elegant' | 'playful';
  colors: {
    accent: string;
    accentGlow: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    gradient: string;
  };
  animation: {
    staggerDelay: number;
    revealDuration: number;
    floatIntensity: number;
  };
  music: {
    title: string;
    artist: string;
    audioSrc: string;
  };
  sectionConfig: {
    showBeginning: boolean;
    showMemories: boolean;
    showAppreciation: boolean;
    showChaos: boolean;
    showEmotionalPeak: boolean;
    showRakhi: boolean;
    showEnvelope: boolean;
    showFinalSurprise: boolean;
  };
}

export const SISTERS_CONFIG: Record<string, SisterThemeConfig> = {
  lucky: {
    slug: 'lucky',
    displayName: 'Lucky',
    nickname: 'Lucky',
    themeTone: 'elegant',
    colors: {
      accent: '#D4436A',
      accentGlow: 'rgba(212, 67, 106, 0.45)',
      border: 'rgba(212, 67, 106, 0.28)',
      badgeBg: 'rgba(212, 67, 106, 0.15)',
      badgeText: '#FFB0C7',
      gradient: 'from-burgundy-950 via-charcoal-900 to-black',
    },
    animation: {
      staggerDelay: 0.25,
      revealDuration: 0.9,
      floatIntensity: 1.0,
    },
    music: {
      title: 'Rakhi Theme — Soulful Strings',
      artist: 'Acoustic Reflection',
      audioSrc: '/audio/raksha-bandhan.mp3',
    },
    sectionConfig: {
      showBeginning: true,
      showMemories: true,
      showAppreciation: true,
      showChaos: true,
      showEmotionalPeak: true,
      showRakhi: true,
      showEnvelope: true,
      showFinalSurprise: true,
    },
  },
  sonu: {
    slug: 'sonu',
    displayName: 'Sonu',
    nickname: 'Sonu / Sunshine',
    themeTone: 'playful',
    colors: {
      accent: '#F5C518',
      accentGlow: 'rgba(245, 197, 24, 0.45)',
      border: 'rgba(245, 197, 24, 0.28)',
      badgeBg: 'rgba(245, 197, 24, 0.15)',
      badgeText: '#FFE680',
      gradient: 'from-[#171007] via-charcoal-900 to-black',
    },
    animation: {
      staggerDelay: 0.18,
      revealDuration: 0.7,
      floatIntensity: 1.4,
    },
    music: {
      title: 'Rakhi Theme — Golden Joy',
      artist: 'Festive Acoustic Melody',
      audioSrc: '/audio/raksha-bandhan.mp3',
    },
    sectionConfig: {
      showBeginning: true,
      showMemories: true,
      showAppreciation: true,
      showChaos: true,
      showEmotionalPeak: true,
      showRakhi: true,
      showEnvelope: true,
      showFinalSurprise: true,
    },
  },
};

// Aliases for backwards-compatibility
SISTERS_CONFIG['sister-one'] = SISTERS_CONFIG['lucky'];
SISTERS_CONFIG['sister-two'] = SISTERS_CONFIG['sonu'];

export function getSisterConfig(slug: string): SisterThemeConfig {
  return SISTERS_CONFIG[slug] || SISTERS_CONFIG['lucky'];
}
