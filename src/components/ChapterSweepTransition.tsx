import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { OrnamentDivider } from './BotanicalMotifs';
import { CursiveName } from './CursiveName';

interface ChapterSweepTransitionProps {
  active: boolean;
}

export const ChapterSweepTransition: React.FC<ChapterSweepTransitionProps> = ({ active }) => {
  const prefersReducedMotion = useReducedMotion();

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden flex items-center justify-center"
    >
      {/* Left-to-right 3-second satin blush-ivory sweep */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { x: '-105%' }}
        animate={
          prefersReducedMotion
            ? { opacity: [0, 1, 1, 0] }
            : { x: ['-105%', '0%', '0%', '105%'] }
        }
        transition={{
          duration: prefersReducedMotion ? 0.5 : 3.0,
          times: prefersReducedMotion ? [0, 0.25, 0.75, 1] : [0, 0.34, 0.66, 1],
          ease: [0.65, 0, 0.35, 1],
        }}
        style={{
          background:
            'linear-gradient(115deg, #f5e1e4 0%, #fffaf4 48%, #edd3d7 100%)',
          willChange: 'transform, opacity',
        }}
        className="absolute inset-0 border-x border-[#b89a61]/60 shadow-[0_0_60px_rgba(90,41,53,0.18)] flex items-center justify-center"
      >
        {/* Subtle inner gold frame during the sweep */}
        <div className="absolute inset-5 sm:inset-10 border border-[#b89a61]/35 pointer-events-none" />

        {/* Centered N & T Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.45,
            delay: prefersReducedMotion ? 0 : 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 flex flex-col items-center text-center px-6"
        >
          <span className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#b89a61] mb-2">
            Wedding Invitation
          </span>
          <div className="font-script text-[62px] sm:text-[84px] text-[#762b3c] leading-none">
            Z <span className="text-[#b89a61] text-[48px] sm:text-[64px]">&amp;</span>{' '}
            <CursiveName text="A" />
          </div>
          <OrnamentDivider variant="gold" className="mt-3" />
        </motion.div>
      </motion.div>
    </div>
  );
};
