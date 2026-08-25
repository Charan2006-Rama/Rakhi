import { Metadata } from 'next';
import { getSisterProfiles } from '@/lib/supabase/data';
import { PlayfulEntryExperience } from '@/components/access/PlayfulEntryExperience';
import { ParticlesBackground } from '@/components/ui/ParticlesBackground';
import { Sparkles, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Okay... Which One Is You? 😏 | Lucky & Sonu ❤️',
  robots: {
    index: false,
    follow: false,
  },
};

interface EnterPageProps {
  searchParams: {
    for?: string;
    error?: string;
  };
}

export default async function EnterPage({ searchParams }: EnterPageProps) {
  const profiles = await getSisterProfiles();
  const initialSlug = searchParams.for || undefined;
  const isUnauthorized = searchParams.error === 'unauthorized';
  const isSonuRoomAttempt = initialSlug === 'sonu' || initialSlug === 'sister-two';

  return (
    <main className="relative min-h-screen flex flex-col justify-between items-center py-8 px-4 bg-gradient-to-b from-[#0F0814] via-[#160B1E] to-[#0A050D] overflow-hidden select-none">
      <ParticlesBackground color="rose" count={50} />

      {/* Central Content */}
      <div className="relative z-10 w-full max-w-5xl my-auto py-4">
        {/* Playful Wrong Sister Refusal Message */}
        {isUnauthorized && (
          <div className="mb-6 max-w-md mx-auto p-5 rounded-3xl bg-crimson-950/95 border border-crimson-500/50 text-roseGold-200 text-sm flex items-center gap-3.5 backdrop-blur-xl shadow-2xl">
            <ShieldAlert className="w-7 h-7 text-crimson-400 flex-shrink-0" />
            <div>
              <p className="font-serif text-base font-medium text-white">
                {isSonuRoomAttempt
                  ? "Oops! That's not your room 😭"
                  : 'Wrong turn, Sonu! 😂'}
              </p>
              <p className="text-xs text-roseGold-300/90 mt-1 font-light leading-relaxed">
                {isSonuRoomAttempt
                  ? 'Your surprise is in your own room. Head back to Lucky! ❤️'
                  : 'What I hid for you is on your side. Head back to Sonu! ❤️'}
              </p>
            </div>
          </div>
        )}

        <PlayfulEntryExperience profiles={profiles} initialSlug={initialSlug} />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-4 text-center text-xs text-champagne-400/40 font-mono">
        Made with mischief &amp; eternal love for Lucky and Sonu ❤️
      </footer>
    </main>
  );
}
