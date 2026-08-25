import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const serif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'For My Two Forever Sisters ❤️ | Happy Raksha Bandhan 2026',
  description:
    'A cinematic, interactive Raksha Bandhan 2026 gift website celebrating eternal sibling bonds, timeless memories, and heartfelt love.',
  keywords: ['Raksha Bandhan 2026', 'Raksha Bandhan', 'Sisters', 'Gift', 'Rakhi', 'Memories'],
  openGraph: {
    title: 'For My Two Forever Sisters ❤️ | Raksha Bandhan 2026',
    description: 'A private interactive sanctuary celebrating our bond.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} dark`}>
      <body className="bg-charcoal-950 text-champagne-100 min-h-screen antialiased flex flex-col justify-between">
        {children}
      </body>
    </html>
  );
}
