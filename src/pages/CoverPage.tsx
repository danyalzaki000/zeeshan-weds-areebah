import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_DATA } from '../data/invitation';
import { CursiveName } from '../components/CursiveName';

interface CoverPageProps {
  onOpenStart: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onOpenStart }) => {
  const [stage, setStage] = useState<'closed' | 'opening' | 'extracted'>('closed');
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');

    if (prefersReducedMotion) {
      setStage('extracted');
      setTimeout(onOpenStart, 350);
      return;
    }

    // Flap opens & card slides up out of the pocket; at 700ms it clears the lip (zIndex rises)
    setTimeout(() => {
      setStage('extracted');
    }, 700);

    // Let the guest admire the fully extracted card, then launch the 3s N & T left-to-right sweep
    setTimeout(() => {
      onOpenStart();
    }, 1850);
  };

  const isOpened = stage !== 'closed';

  return (
    <div className="w-full flex flex-col items-center justify-center pt-16 pb-6 sm:pt-20 sm:pb-8">
      {/* Envelope Stage */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Open wedding invitation"
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        className="group relative w-[min(86vw,360px)] h-[220px] sm:h-[245px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#b89a61] focus-visible:outline-offset-8"
        style={{ perspective: '1200px' }}
      >
        {/* Ambient Envelope Shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 -bottom-3 h-8 rounded-full bg-[#5a2935]/20 blur-xl transition-transform duration-700 group-hover:scale-105"
        />

        {/* Envelope Back */}
        <div
          className="absolute inset-0 rounded-[5px] border border-[#c4a16b]"
          style={{
            background: 'linear-gradient(135deg, #fff8f0 0%, #e8cdd0 100%)',
          }}
        />

        {/* Inner Invitation Card — slides completely out of the envelope! */}
        <motion.div
          initial={false}
          animate={
            stage === 'closed'
              ? { y: 0, scale: 0.96, opacity: 0.96 }
              : stage === 'opening'
                ? { y: -175, scale: 1, opacity: 1 }
                : { y: -185, scale: 1.04, opacity: 1 }
          }
          transition={{
            duration: 1.05,
            delay: stage === 'opening' ? 0.22 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            zIndex: stage === 'extracted' ? 10 : 2,
          }}
          className="absolute left-[6%] right-[6%] bottom-3 h-[84%] rounded-[3px] border border-[#c8ad80] bg-[#fffaf4] shadow-[0_14px_34px_rgba(90,41,53,0.18)] flex flex-col items-center justify-center px-4 text-center"
        >
          <span className="font-display text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#b89a61]">
            {INVITATION_DATA.cover.kicker}
          </span>
          <div className="font-script text-[32px] sm:text-[38px] text-[#762b3c] leading-tight my-1">
            {INVITATION_DATA.couple.groomShort}{' '}
            <span className="text-[#b89a61] text-[25px] sm:text-[30px]">&amp;</span>{' '}
            <CursiveName text={INVITATION_DATA.couple.brideShort} />
          </div>
          <span className="font-body text-[14px] sm:text-[16px] text-[#512c35]/85">
            {INVITATION_DATA.cover.subtitle}
          </span>
        </motion.div>

        {/* Envelope Front Pocket */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] rounded-[5px] border border-[#c4a16b]"
          style={{
            background: 'linear-gradient(145deg, #f7eae5 0%, #e7cbd0 100%)',
            clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        {/* Envelope Top Flap */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            rotateX: isOpened ? 180 : 0,
            zIndex: isOpened ? 1 : 4,
          }}
          transition={{
            duration: 0.85,
            ease: [0.25, 0.8, 0.25, 1],
          }}
          style={{
            transformOrigin: 'top center',
            background: 'linear-gradient(150deg, #fffaf2 0%, #e5c5ca 100%)',
            clipPath: 'polygon(0 0, 100% 0, 50% 59%)',
            filter: 'drop-shadow(0 3px 4px rgba(117, 64, 74, 0.16))',
          }}
          className="absolute inset-0 rounded-t-[5px]"
        />

        {/* Golden Z & A Monogram Wax Seal */}
        <motion.div
          initial={false}
          animate={
            isOpened
              ? { opacity: 0, scale: 0.82 }
              : { opacity: 1, scale: 1 }
          }
          whileHover={!isOpened && !prefersReducedMotion ? { scale: 1.05 } : undefined}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-[48%] z-[6] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            aria-label="Z and A golden floral monogram"
            className="relative h-[94px] w-[94px] sm:h-[106px] sm:w-[106px] rounded-full p-[3px] bg-gradient-to-br from-[#ead7b0] via-[#b89a61] to-[#8c6d36] shadow-[0_8px_22px_rgba(90,41,53,0.28)]"
          >
            <div
              className="relative h-full w-full rounded-full flex items-center justify-center overflow-hidden border border-[#f5e7c9]/70"
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, #fffdf8 0%, #f5e6cc 58%, #dfc392 100%)',
              }}
            >
              {/* Laurel wreath SVG */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#b89a61"
                  strokeWidth="0.9"
                  strokeDasharray="110 24"
                  strokeDashoffset="15"
                />
                <g fill="#9a7740" opacity="0.85">
                  <ellipse cx="22" cy="36" rx="4" ry="1.8" transform="rotate(-35 22 36)" />
                  <ellipse cx="18" cy="45" rx="4" ry="1.8" transform="rotate(-10 18 45)" />
                  <ellipse cx="20" cy="55" rx="4" ry="1.8" transform="rotate(18 20 55)" />
                  <ellipse cx="78" cy="64" rx="4" ry="1.8" transform="rotate(-35 78 64)" />
                  <ellipse cx="82" cy="55" rx="4" ry="1.8" transform="rotate(-10 82 55)" />
                  <ellipse cx="80" cy="45" rx="4" ry="1.8" transform="rotate(18 80 45)" />
                </g>
              </svg>
              <span className="relative z-10 font-script text-[26px] sm:text-[30px] text-[#762b3c] tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
                Z<span className="text-[#9a7740] text-[19px] sm:text-[21px] mx-0.5">&amp;</span>
                <CursiveName text="A" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tap-to-Open Cue */}
      <motion.button
        type="button"
        onClick={handleOpen}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: isOpened ? 0 : 1, y: isOpened ? -4 : 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="mt-8 inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#b89a61]/60 bg-[#fffaf4]/85 text-[#762b3c] font-display text-[10px] sm:text-[11px] uppercase tracking-[0.22em] shadow-[0_4px_14px_rgba(90,41,53,0.08)] hover:border-[#b89a61] hover:bg-[#fffaf4] transition-all cursor-pointer"
      >
        <span>{INVITATION_DATA.cover.actionLabel}</span>
      </motion.button>
    </div>
  );
};
