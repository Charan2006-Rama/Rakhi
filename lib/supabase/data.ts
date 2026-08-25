import fs from 'fs';
import path from 'path';
import { createAdminClient } from './admin';
import { verifyAccessCode } from '@/lib/auth/hash';

/**
 * Automatically detects real photograph files placed in public/images/{slug}/
 * Matches .jpg, .jpeg, .png, .webp, .gif, .avif
 */
export function getLocalImagesForSister(slug: string): string[] {
  try {
    const normalized =
      slug === 'sister-one' ? 'lucky' : slug === 'sister-two' ? 'sonu' : slug;
    const dir = path.join(process.cwd(), 'public', 'images', normalized);
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir);
      const imageFiles = files
        .filter((file) => /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(file))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      return imageFiles.map((file) => `/images/${normalized}/${file}`);
    }
  } catch (err) {
    console.warn(`Could not read local images for ${slug}:`, err);
  }
  return [];
}

/**
 * Automatically detects real family photograph placed in public/images/shared/
 */
export function getSharedFamilyImage(): string {
  try {
    const dir = path.join(process.cwd(), 'public', 'images', 'shared');
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir);
      const familyFile = files.find((file) => /(family|photo-02)/i.test(file));
      if (familyFile) {
        return `/images/shared/${familyFile}`;
      }
      const anyImage = files.find((file) => /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(file));
      if (anyImage) {
        return `/images/shared/${anyImage}`;
      }
    }
  } catch (err) {
    console.warn('Could not read shared family image:', err);
  }
  return '/images/shared/photo-02.jpg';
}

export interface SisterProfile {
  id: string;
  slug: string;
  display_name: string;
  nickname: string;
  theme_tone: 'elegant' | 'playful';
  accent_color: string;
}

export interface SisterMessage {
  id: string;
  sister_id: string;
  scene_key: 'beginning' | 'emotional_peak' | 'envelope' | 'rakhi_message' | 'final_surprise';
  title?: string;
  content: string;
  subtext?: string;
}

export interface SisterMemory {
  id: string;
  sister_id: string;
  image_url: string;
  caption: string;
  subtext?: string;
  memory_date?: string;
  location?: string;
  sort_order: number;
}

export interface AppreciationCard {
  id: string;
  sister_id: string;
  title: string;
  text: string;
  icon: string;
  sort_order: number;
}

export interface ChaosItem {
  id: string;
  sister_id: string;
  headline: string;
  text: string;
  badge: string;
  sort_order: number;
}

export interface CompleteSisterData {
  profile: SisterProfile;
  messages: Record<string, SisterMessage>;
  memories: SisterMemory[];
  appreciationCards: AppreciationCard[];
  chaosItems: ChaosItem[];
}

// Built-in Profiles for Lucky and Sonu
export const SEED_PROFILES: SisterProfile[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    slug: 'lucky',
    display_name: 'Lucky',
    nickname: 'Drama Queen 💅',
    theme_tone: 'playful',
    accent_color: '#EC4899',
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    slug: 'sonu',
    display_name: 'Sonu',
    nickname: 'Chill Queen 😎',
    theme_tone: 'playful',
    accent_color: '#F59E0B',
  },
];

// Stored bcrypt hashes corresponding to 'nenu-cheppanu' (Lucky) and 'naaku-teliyadu' (Sonu)
export const SEED_CREDENTIALS: Record<string, string[]> = {
  // Lucky: "nenu-cheppanu"
  '11111111-1111-1111-1111-111111111111': [
    '$2a$10$K1TmP.tmi9Yp8521v62bhuQ0VPofZkcGI6ahZfpvkCzoDXiznsenW',
  ],
  // Sonu: "naaku-teliyadu"
  '22222222-2222-2222-2222-222222222222': [
    '$2a$10$FowDj4W8xiH1brtI8ZQQfOACmteh9yTlWOSJgobgPdwB6liMHbU2O',
  ],
};

const SEED_MESSAGES: SisterMessage[] = [
  // Lucky (Sister 1)
  {
    id: 'm1-1',
    sister_id: '11111111-1111-1111-1111-111111111111',
    scene_key: 'beginning',
    title: 'You made it. 😂',
    content: "Welcome to your personal corner of the internet. ❤️\n\nI made this because buying a card felt too easy... and saying nice things out loud felt too embarrassing. 😂\n\nSo please, enjoy the drama.",
    subtext: 'Created by your slightly dramatic brother ❤️',
  },
  {
    id: 'm1-2',
    scene_key: 'emotional_peak',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: 'Okay, enough jokes for a minute.',
    content: "You're my sister.\n\nWe've annoyed each other.\nWe've laughed together.\nWe've probably blamed each other for things we both did. 😂\n\nBut through all of it... I'm genuinely proud to have you in my life.\n\n(Don't screenshot this part. I have a reputation to maintain. 😂❤️)",
    subtext: 'Always your brother ❤️',
  },
  {
    id: 'm1-3',
    sister_id: '11111111-1111-1111-1111-111111111111',
    scene_key: 'envelope',
    title: 'Open this when you miss me.',
    content: "Hey Lucky...\n\nIf you're reading this because you miss me, just remember...\nI'm probably missing you too.\n\nEven if I'd never admit it out loud. 😂\n\nWhatever happens, you've always got someone in your corner.\nEven when you're being dramatic. ❤️",
    subtext: 'Your 24/7 brother hotline ❤️',
  },
  {
    id: 'm1-4',
    sister_id: '11111111-1111-1111-1111-111111111111',
    scene_key: 'rakhi_message',
    title: 'Okay, serious moment.',
    content: "This may be a digital Rakhi... but the person behind it is very real. ❤️\n\nAnd unfortunately for you... you're stuck with me as your brother. 😂\n\nHappy Raksha Bandhan 2026, Lucky ❤️",
    subtext: 'Happy Raksha Bandhan 2026, Lucky ❤️',
  },
  {
    id: 'm1-5',
    sister_id: '11111111-1111-1111-1111-111111111111',
    scene_key: 'final_surprise',
    title: 'One last thing...',
    content: "I'm glad you're my sister.\n\nEven when you're annoying.\n\nEspecially when you're annoying. 😂\n\nHappy Raksha Bandhan 2026, Lucky ❤️\n\n— Your brothers,\n\nRama Charan & Koushik",
    subtext: 'Always your brothers ❤️',
  },

  // Sonu (Sister 2)
  {
    id: 'm2-1',
    sister_id: '22222222-2222-2222-2222-222222222222',
    scene_key: 'beginning',
    title: "Sonu... Look who's here. 😂",
    content: "Yes, this whole thing is actually for you.\n\nI know. I'm shocked too.\n\nWelcome to your little corner of the internet. ❤️\n\nI figured making a whole website was easier than trying to say all this normally. Because obviously. 😂",
    subtext: 'Partner in crime since day one 💛',
  },
  {
    id: 'm2-2',
    sister_id: '22222222-2222-2222-2222-222222222222',
    scene_key: 'emotional_peak',
    title: 'Okay, enough jokes for a minute.',
    content: "You're my sister.\n\nWe've annoyed each other.\nWe've laughed together.\nWe've probably blamed each other for things we both did. 😂\n\nBut through all of it... I'm genuinely proud to have you in my life.\n\n(Don't screenshot this part. I have a reputation to maintain. 😂💛)",
    subtext: 'Always your brothers 💛',
  },
  {
    id: 'm2-3',
    sister_id: '22222222-2222-2222-2222-222222222222',
    scene_key: 'envelope',
    title: 'Open this when you miss me.',
    content: "Hey Sonu...\n\nIf you're reading this because you miss me, just remember...\nI'm probably missing you too.\n\nEven if I'd never admit it out loud. 😂\n\nWhatever life throws at you, you've always got me in your corner.\nDon't hesitate to reach out — even if you just need to complain about something random. ❤️",
    subtext: 'Your 24/7 brother hotline 💛',
  },
  {
    id: 'm2-4',
    sister_id: '22222222-2222-2222-2222-222222222222',
    scene_key: 'rakhi_message',
    title: 'Okay, serious moment.',
    content: "This may be a digital Rakhi... but the person behind it is very real. ❤️\n\nAnd unfortunately for you... you're stuck with me as your brother. 😂\n\nHappy Raksha Bandhan 2026, Sonu 💛",
    subtext: 'Happy Raksha Bandhan 2026, Sonu 💛',
  },
  {
    id: 'm2-5',
    sister_id: '22222222-2222-2222-2222-222222222222',
    scene_key: 'final_surprise',
    title: 'One last thing...',
    content: "I'm glad you're my sister.\n\nEven when you're annoying.\n\nEspecially when you're annoying. 😂\n\nHappy Raksha Bandhan 2026, Sonu 💛\n\n— Your brothers,\n\nRama Charan & Koushik",
    subtext: 'Always your brothers 💛',
  },
];

const SEED_MEMORIES: SisterMemory[] = [
  // Lucky (Sister 1) - Exactly 4 Memories
  {
    id: 'mem-l1',
    sister_id: '11111111-1111-1111-1111-111111111111',
    image_url: '/images/memories/lucky-sea-orange.jpg',
    caption: 'Okay... this picture actually turned out really nice. ❤️',
    subtext: 'Yes, Lucky, you can keep this one. I approve. 😂',
    memory_date: 'One beautiful day ❤️',
    location: 'By the Sea',
    sort_order: 1,
  },
  {
    id: 'mem-l2',
    sister_id: '11111111-1111-1111-1111-111111111111',
    image_url: '/images/memories/family-14-01-2023.png',
    caption: "One of those simple days I'll always remember. ❤️",
    subtext: "All of us together... and somehow nobody was fighting. 😂",
    memory_date: '14-01-2023',
    location: 'Home',
    sort_order: 2,
  },
  {
    id: 'mem-l3',
    sister_id: '11111111-1111-1111-1111-111111111111',
    image_url: '/images/memories/lucky-pink-dress.png',
    caption: 'We looked normal here. Impressive.',
    subtext: 'Actually a really great picture. ❤️',
    memory_date: '—',
    location: '—',
    sort_order: 3,
  },
  {
    id: 'mem-l4',
    sister_id: '11111111-1111-1111-1111-111111111111',
    image_url: '/images/memories/sisters-raksha-bandhan.png',
    caption: 'Two sisters, one beautiful memory. ❤️',
    subtext: "You both look innocent here... I'm not convinced. 😂",
    memory_date: 'Raksha Bandhan',
    location: 'Home',
    sort_order: 4,
  },

  // Sonu (Sister 2) - Exactly 4 Memories
  {
    id: 'mem-s1',
    sister_id: '22222222-2222-2222-2222-222222222222',
    image_url: '/images/memories/sonu-sea.jpg',
    caption: 'Okay... this picture actually turned out really nice. ❤️',
    subtext: 'Yes, Sonu, you can keep this one. I approve. 😂',
    memory_date: 'One beautiful day ❤️',
    location: 'By the Sea',
    sort_order: 1,
  },
  {
    id: 'mem-s2',
    sister_id: '22222222-2222-2222-2222-222222222222',
    image_url: '/images/memories/family-14-01-2023.png',
    caption: 'One photo, so many memories. ❤️',
    subtext: 'Everyone looking innocent... suspicious. 😂',
    memory_date: '14-01-2023',
    location: 'Home',
    sort_order: 2,
  },
  {
    id: 'mem-s3',
    sister_id: '22222222-2222-2222-2222-222222222222',
    image_url: '/images/memories/sonu-maroon-gown.jpg',
    caption: 'We looked normal here. Impressive.',
    subtext: 'Actually a really great picture. ❤️',
    memory_date: '—',
    location: '—',
    sort_order: 3,
  },
  {
    id: 'mem-s4',
    sister_id: '22222222-2222-2222-2222-222222222222',
    image_url: '/images/memories/sisters-raksha-bandhan.png',
    caption: 'One of my favourite pictures of you both. ❤️',
    subtext: 'Okay, this one actually deserves to be saved. 😂',
    memory_date: 'Raksha Bandhan',
    location: 'Home',
    sort_order: 4,
  },
];

const SEED_APPRECIATION: AppreciationCard[] = [
  // Lucky (Sister 1)
  {
    id: 'app-l1',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: "You're actually pretty awesome.",
    text: "Don't let this information go to your head. 😌",
    icon: 'sparkles',
    sort_order: 1,
  },
  {
    id: 'app-l2',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: 'I do miss you sometimes.',
    text: "Don't make this awkward. 😂 (Yes, I admitted it.)",
    icon: 'heart',
    sort_order: 2,
  },
  {
    id: 'app-l3',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: "I'm actually proud of you.",
    text: 'Okay... moving on before this gets embarrassing. 😂',
    icon: 'shield',
    sort_order: 3,
  },
  {
    id: 'app-l4',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: "I wouldn't trade you for anyone.",
    text: 'Okay, maybe I would trade you for unlimited biryani. Just kidding. 😂❤️',
    icon: 'sun',
    sort_order: 4,
  },
  {
    id: 'app-l5',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: "Sometimes you're actually right.",
    text: "Don't screenshot this. 😂",
    icon: 'smile',
    sort_order: 5,
  },
  {
    id: 'app-l6',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: "I know I don't always say it...",
    text: "...but I'm always rooting for you. ❤️",
    icon: 'heart',
    sort_order: 6,
  },
  {
    id: 'app-l7',
    sister_id: '11111111-1111-1111-1111-111111111111',
    title: "Even when you annoy me...",
    text: "...I'd still choose you as my sister. (Don't tell Sonu I said that. 😂)",
    icon: 'sparkles',
    sort_order: 7,
  },

  // Sonu (Sister 2)
  {
    id: 'app-s1',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: "You're actually pretty awesome.",
    text: "Don't let this information go to your head. 😌",
    icon: 'sparkles',
    sort_order: 1,
  },
  {
    id: 'app-s2',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: 'I do miss you sometimes.',
    text: "Don't make this awkward. 😂 (Yes, I admitted it.)",
    icon: 'heart',
    sort_order: 2,
  },
  {
    id: 'app-s3',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: "I'm actually proud of you.",
    text: 'Okay... moving on before this gets embarrassing. 😂',
    icon: 'shield',
    sort_order: 3,
  },
  {
    id: 'app-s4',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: "I wouldn't trade you for anyone.",
    text: 'Okay, maybe I would trade you for unlimited biryani. Just kidding. 😂💛',
    icon: 'sun',
    sort_order: 4,
  },
  {
    id: 'app-s5',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: "Sometimes you're actually right.",
    text: "Don't screenshot this. 😂",
    icon: 'smile',
    sort_order: 5,
  },
  {
    id: 'app-s6',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: "I know I don't always say it...",
    text: "...but I'm always rooting for you. 💛",
    icon: 'heart',
    sort_order: 6,
  },
  {
    id: 'app-s7',
    sister_id: '22222222-2222-2222-2222-222222222222',
    title: "Even when you annoy me...",
    text: "...I'd still choose you as my sister. (Don't tell Lucky I said that. 😂)",
    icon: 'sparkles',
    sort_order: 7,
  },
];

const SEED_CHAOS: ChaosItem[] = [
  // Lucky
  {
    id: 'ch-l1',
    sister_id: '11111111-1111-1111-1111-111111111111',
    headline: 'Who started the argument?',
    text: 'Definitely you. Incorrect, but I respect the confidence! 😂',
    badge: 'Case #01',
    sort_order: 1,
  },
  {
    id: 'ch-l2',
    sister_id: '11111111-1111-1111-1111-111111111111',
    headline: 'Who is more annoying?',
    text: "I'm choosing neither. I enjoy living. 😂",
    badge: 'Case #02',
    sort_order: 2,
  },
  {
    id: 'ch-l3',
    sister_id: '11111111-1111-1111-1111-111111111111',
    headline: 'Who is the favourite child?',
    text: 'Correct answer: me. 😌 (Unfortunately, I am not eligible. 😂)',
    badge: 'Case #03',
    sort_order: 3,
  },

  // Sonu
  {
    id: 'ch-s1',
    sister_id: '22222222-2222-2222-2222-222222222222',
    headline: 'Who started the argument?',
    text: 'Definitely you. Incorrect, but I respect the confidence! 😂',
    badge: 'Case #01',
    sort_order: 1,
  },
  {
    id: 'ch-s2',
    sister_id: '22222222-2222-2222-2222-222222222222',
    headline: 'Who is more annoying?',
    text: "I'm choosing neither. I enjoy living. 😂",
    badge: 'Case #02',
    sort_order: 2,
  },
  {
    id: 'ch-s3',
    sister_id: '22222222-2222-2222-2222-222222222222',
    headline: 'Who is the favourite child?',
    text: 'Correct answer: me. 😌 (Unfortunately, I am not eligible. 😂)',
    badge: 'Case #03',
    sort_order: 3,
  },
];

/**
 * Fetch public sister profiles
 */
export async function getSisterProfiles(): Promise<SisterProfile[]> {
  const admin = createAdminClient();
  if (admin) {
    try {
      const { data, error } = await admin.from('sister_profiles').select('*').order('created_at', { ascending: true });
      if (!error && data && data.length > 0) {
        return data as SisterProfile[];
      }
    } catch (e) {
      console.warn('Falling back to seed profiles:', e);
    }
  }
  return SEED_PROFILES;
}

/**
 * Find profile by slug or slug alias
 */
export async function getSisterProfileBySlug(slug: string): Promise<SisterProfile | null> {
  const normalizedSlug =
    slug === 'sister-one' ? 'lucky' : slug === 'sister-two' ? 'sonu' : slug;

  const profiles = await getSisterProfiles();
  return profiles.find((p) => p.slug === normalizedSlug) || null;
}

/**
 * Authenticate sister access code on server-side
 */
export async function verifySisterCredentials(
  slug: string,
  plainAccessCode: string
): Promise<{ success: boolean; profile?: SisterProfile }> {
  const profile = await getSisterProfileBySlug(slug);
  if (!profile) {
    return { success: false };
  }

  const admin = createAdminClient();
  if (admin) {
    try {
      const { data, error } = await admin
        .from('sister_credentials')
        .select('access_code_hash')
        .eq('sister_id', profile.id)
        .single();

      if (!error && data?.access_code_hash) {
        const matches = await verifyAccessCode(plainAccessCode, data.access_code_hash);
        if (matches) {
          return { success: true, profile };
        }
      }
    } catch (e) {
      console.warn('Falling back to seed credentials check:', e);
    }
  }

  // Seed credentials fallback
  const storedHashes = SEED_CREDENTIALS[profile.id] || [];
  for (const hash of storedHashes) {
    const matches = await verifyAccessCode(plainAccessCode, hash);
    if (matches) {
      return { success: true, profile };
    }
  }

  return { success: false };
}

/**
 * Fetch personalized content for the authorized sister (RLS enforced)
 */
export async function getSisterPersonalizedData(sisterId: string): Promise<CompleteSisterData | null> {
  const profile = SEED_PROFILES.find((p) => p.id === sisterId);
  if (!profile) return null;

  const admin = createAdminClient();

  const localImages = getLocalImagesForSister(profile.slug);
  const sharedFamilyImg = getSharedFamilyImage();

  if (admin) {
    try {
      const [pRes, mRes, memRes, appRes, chRes] = await Promise.all([
        admin.from('sister_profiles').select('*').eq('id', sisterId).single(),
        admin.from('messages').select('*').eq('sister_id', sisterId),
        admin.from('memories').select('*').eq('sister_id', sisterId).order('sort_order', { ascending: true }),
        admin.from('appreciation_cards').select('*').eq('sister_id', sisterId).order('sort_order', { ascending: true }),
        admin.from('chaos_items').select('*').eq('sister_id', sisterId).order('sort_order', { ascending: true }),
      ]);

      if (!pRes.error && pRes.data) {
        const messagesMap: Record<string, SisterMessage> = {};
        (mRes.data || []).forEach((msg: SisterMessage) => {
          messagesMap[msg.scene_key] = msg;
        });

        const rawMemories = (memRes.data || []) as SisterMemory[];
        let sisterIndex = 0;
        const enrichedMemories = rawMemories.map((mem) => {
          if (mem.id.includes('family') || mem.sort_order === 2) {
            return {
              ...mem,
              image_url: sharedFamilyImg,
            };
          }
          const sisterImg = localImages[sisterIndex];
          sisterIndex++;
          return {
            ...mem,
            image_url: sisterImg || mem.image_url,
          };
        });

        return {
          profile: pRes.data as SisterProfile,
          messages: messagesMap,
          memories: enrichedMemories,
          appreciationCards: (appRes.data || []) as AppreciationCard[],
          chaosItems: (chRes.data || []) as ChaosItem[],
        };
      }
    } catch (e) {
      console.warn('Supabase fetch failed, utilizing seed dataset:', e);
    }
  }

  // Fallback to rich seed dataset
  const messagesMap: Record<string, SisterMessage> = {};
  SEED_MESSAGES.filter((m) => m.sister_id === sisterId).forEach((msg) => {
    messagesMap[msg.scene_key] = msg;
  });

  const memories = SEED_MEMORIES.filter((m) => m.sister_id === sisterId);

  return {
    profile,
    messages: messagesMap,
    memories,
    appreciationCards: SEED_APPRECIATION.filter((a) => a.sister_id === sisterId),
    chaosItems: SEED_CHAOS.filter((c) => c.sister_id === sisterId),
  };
}
