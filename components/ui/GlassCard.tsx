'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'subtle' | 'elevated' | 'glow';
  accentBorder?: string;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'elevated',
  accentBorder,
  className = '',
  ...props
}) => {
  const variantStyles = {
    subtle: 'bg-charcoal-900/60 border-white/5 backdrop-blur-md',
    elevated: 'bg-charcoal-900/80 border-white/10 backdrop-blur-xl shadow-card-luxury',
    glow: 'bg-charcoal-900/90 border-gold-500/20 backdrop-blur-2xl shadow-gold-glow',
  };

  return (
    <motion.div
      style={accentBorder ? { borderColor: accentBorder } : undefined}
      className={`rounded-2xl border p-6 transition-all duration-300 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
