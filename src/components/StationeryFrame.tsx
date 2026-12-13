import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CornerFloral } from './BotanicalMotifs';

interface StationeryFrameProps {
  children: React.ReactNode;
  direction: number; // +1 forward, -1 backward
  pageKey: string;
}

export const StationeryFrame: React.FC<StationeryFrameProps> = ({
  children,
  direction,
  pageKey,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const pageVariants = prefersReducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          opacity: 0,
          rotateY: dir >= 0 ? 18 : -18,
          x: dir >= 0 ? 36 : -36,
          scale: 0.975,
        }),
        center: {
          opacity: 1,
          rotateY: 0,
          x: 0,
          scale: 1,
        },
        exit: (dir: number) => ({
          opacity: 0,
          rotateY: dir >= 0 ? -24 : 24,
          x: dir >= 0 ? -42 : 42,
          scale: 0.965,
        }),
      };

  return (
    <motion.section
      key={pageKey}
      custom={direction}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        duration: prefersReducedMotion ? 0.25 : 0.68,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        transformOrigin: direction >= 0 ? 'left center' : 'right center',
        willChange: 'transform, opacity',
      }}
      className="relative w-full max-w-[510px] min-h-[min(660px,calc(100dvh-28px))] rounded-[4px] border border-[#c8ad80]/80 bg-gradient-to-br from-[#fffdf9] via-[#fffaf4] to-[#faebe9] shadow-[0_24px_60px_-15px_rgba(90,41,53,0.16),0_6px_20px_-4px_rgba(90,41,53,0.08)] flex flex-col items-center justify-center text-center px-5 py-8 sm:px-8 sm:py-10 overflow-hidden"
    >
      {/* Cotton paper fine grain overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.032] mix-blend-multiply"
      >
        <filter id="paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-grain)" />
      </svg>

      {/* Inner double-hairline gold filigree border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[9px] sm:inset-[12px] rounded-[2px] border border-[#b89a61]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[13px] sm:inset-[16px] rounded-[1px] border border-[#b89a61]/22"
      />

      {/* Corner botanical accents */}
      <CornerFloral className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 w-8 h-8 sm:w-10 sm:h-10" />
      <CornerFloral className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 rotate-[35deg]" />

      {/* Dynamic paper-turn spine highlight during transition */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.25 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#d8b8be]/25 via-transparent to-transparent"
        />
      )}

      {/* Card content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center">
        {children}
      </div>
    </motion.section>
  );
};
