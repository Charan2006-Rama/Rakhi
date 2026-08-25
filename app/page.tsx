import { Metadata } from 'next';
import { getSisterProfiles } from '@/lib/supabase/data';
import { PlayfulEntryExperience } from '@/components/access/PlayfulEntryExperience';
import { ParticlesBackground } from '@/components/ui/ParticlesBackground';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Okay... Which One Is You? 😏 | Lucky & Sonu ❤️',
  description: 'A colorful, playful Raksha Bandhan 2026 gift made by a brother for his two sisters: Lucky and Sonu.',
};

export default async function HomePage() {
  const profiles = await getSisterProfiles();

  return (
    <main className="relative min-h-screen flex flex-col justify-between items-center py-8 px-4 bg-gradient-to-b from-[#0F0814] via-[#160B1E] to-[#0A050D] overflow-hidden select-none">
      {/* Background Ambient Warm/Rose Particles */}
      <ParticlesBackground color="rose" count={50} />

      {/* Warm Ambient Glow Backdrops */}
      <div className="pointer-events-none fixed -top-32 left-1/4 w-[600px] h-[500px] rounded-full bg-rose-600/15 blur-[150px]" />
      <div className="pointer-events-none fixed -top-32 right-1/4 w-[600px] h-[500px] rounded-full bg-yellow-500/15 blur-[150px]" />

      {/* Central Playful Entry Experience */}
      <div className="relative z-10 w-full max-w-5xl my-auto py-4">
        <PlayfulEntryExperience profiles={profiles} />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-4 text-center text-xs text-champagne-400/40 font-mono">
        Made with mischief &amp; eternal love for Lucky and Sonu ❤️
      </footer>
    </main>
  );
}
