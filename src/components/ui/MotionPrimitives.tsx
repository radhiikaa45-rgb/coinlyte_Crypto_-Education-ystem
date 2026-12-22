import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Smooth compositor-only scroll reveal that keeps content readable
 * and respects prefers-reduced-motion automatically via MotionConfig.
 */
export function Reveal({ children, className = '', delay = 0, yOffset = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Minimal geometric COINLYTE prism emblem in crisp blue and white.
 */
export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="clPrismGrad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <polygon
        points="16,2 28,9 28,23 16,30 4,23 4,9"
        stroke="url(#clPrismGrad)"
        strokeWidth="1.75"
        fill="rgba(37,99,235,0.14)"
      />
      <polygon
        points="16,7.5 23,16 16,24.5 9,16"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        fill="rgba(96,165,250,0.2)"
      />
      <line x1="16" y1="2" x2="16" y2="7.5" stroke="#FFFFFF" strokeWidth="1.25" />
      <line x1="16" y1="24.5" x2="16" y2="30" stroke="#60A5FA" strokeWidth="1.25" />
    </svg>
  );
}

/**
 * COINLYTE two-tone wordmark styled in crisp white and electric blue.
 */
export function BrandWordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-semibold tracking-[0.14em] whitespace-nowrap ${className}`}>
      <span className="text-white">COIN</span>
      <span className="text-blue-400">LYTE</span>
    </span>
  );
}
