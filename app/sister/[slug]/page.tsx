import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { getSisterPersonalizedData, getSisterProfileBySlug } from '@/lib/supabase/data';
import { SisterClientExperience } from './SisterClientExperience';

interface SisterPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: SisterPageProps): Promise<Metadata> {
  const profile = await getSisterProfileBySlug(params.slug);
  return {
    title: profile ? `For ${profile.display_name} ❤️ | Raksha Bandhan 2026` : 'For My Sister ❤️ | Raksha Bandhan 2026',
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function SisterPage({ params }: SisterPageProps) {
  const rawSlug = params.slug;
  const slug = rawSlug === 'sister-one' ? 'lucky' : rawSlug === 'sister-two' ? 'sonu' : rawSlug;

  // 1. Authenticate Session Cookie
  const session = await getSession();

  // 2. Strict Cross-Sister Authorization Gate:
  // If not logged in, or trying to view Sister B's page while logged in as Sister A,
  // immediately bounce to the /enter page with unauthorized security status.
  const sessionSlug = session?.slug === 'sister-one' ? 'lucky' : session?.slug === 'sister-two' ? 'sonu' : session?.slug;
  if (!session || sessionSlug !== slug) {
    redirect(`/enter?for=${slug}&error=unauthorized`);
  }

  // 3. Fetch Personalized Data scoped to sister_id (Row Level Security enforced)
  const sisterData = await getSisterPersonalizedData(session.sisterId);

  if (!sisterData) {
    notFound();
  }

  return <SisterClientExperience data={sisterData} />;
}
