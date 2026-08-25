'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  accentColor?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  accentColor,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-medium',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-burgundy-700 via-crimson-700 to-burgundy-800 text-champagne-100 shadow-burgundy-glow hover:brightness-110 border border-burgundy-500/30',
    gold:
      'bg-gradient-to-r from-gold-600 via-gold-500 to-gold-700 text-charcoal-950 font-semibold shadow-gold-glow hover:brightness-110 border border-gold-300/50',
    secondary:
      'bg-charcoal-800/80 text-champagne-200 border border-white/10 hover:bg-charcoal-700/80 backdrop-blur-md',
    outline:
      'bg-transparent text-champagne-200 border border-champagne-400/40 hover:bg-white/5 hover:border-champagne-300',
    ghost: 'bg-transparent text-champagne-300 hover:text-white hover:bg-white/5',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400/50 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
