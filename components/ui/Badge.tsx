'use client';

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'rose' | 'charcoal' | 'accent';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gold',
  className = '',
}) => {
  const styles = {
    gold: 'bg-gold-500/10 text-gold-300 border-gold-500/20',
    rose: 'bg-burgundy-500/15 text-roseGold-300 border-burgundy-500/25',
    charcoal: 'bg-charcoal-800/60 text-champagne-300 border-white/10',
    accent: 'bg-white/10 text-white border-white/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium tracking-wide uppercase rounded-full border backdrop-blur-sm ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
