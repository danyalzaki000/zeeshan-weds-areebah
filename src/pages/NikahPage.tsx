import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INVITATION_DATA } from '../data/invitation';
import { OrnamentDivider, GoldRule } from '../components/BotanicalMotifs';
import { RevealItem, ActionButton } from '../components/MotionPrimitives';
import { ScratchCard } from '../components/ScratchCard';

interface NikahPageProps {
  isScratched: boolean;
  onScratchReveal: () => void;
  onBack: () => void;
  onNext: () => void;
}

function getCountdownText(targetIso: string): string {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  if (diff === 0) return 'The Reception day is here!';
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${days} days · ${hours} hrs · ${minutes} min · ${seconds} sec`;
}

export const NikahPage: React.FC<NikahPageProps> = ({
  isScratched,
  onScratchReveal,
  onBack,
  onNext,
}) => {
  const { nikah } = INVITATION_DATA;
  const [countdown, setCountdown] = useState(() =>
    getCountdownText(nikah.receptionTargetIso)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getCountdownText(nikah.receptionTargetIso));
    }, 1000);
    return () => clearInterval(id);
  }, [nikah.receptionTargetIso]);

  return (
    <div className="w-full flex flex-col items-center">
      <RevealItem delay={0.05}>
        <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#b89a61]">
          {nikah.kicker}
        </p>
      </RevealItem>

      <RevealItem delay={0.1}>
        <h1 className="font-script text-[40px] sm:text-[52px] text-[#762b3c] leading-[1.08] my-1">
          {nikah.title}
        </h1>
      </RevealItem>

      <RevealItem delay={0.16}>
        <blockquote className="font-body italic text-[14px] sm:text-[15.5px] leading-[1.35] text-[#7a4650] max-w-[380px] mx-auto mt-1 mb-2">
          {nikah.verse}
          <cite className="block not-italic font-display text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#9a7740] mt-1">
            {nikah.verseRef}
          </cite>
        </blockquote>
      </RevealItem>

      <RevealItem delay={0.22} className="w-full">
        <ScratchCard
          revealedText={nikah.date}
          promptText={nikah.scratchPrompt}
          isRevealed={isScratched}
          onReveal={onScratchReveal}
        />
      </RevealItem>

      <RevealItem delay={0.28}>
        <p className="font-body text-[17px] sm:text-[19px] text-[#93616a] my-0.5">{nikah.time}</p>
        <p className="font-display text-[10px] uppercase tracking-[0.24em] text-[#b89a61] mt-2">
          {nikah.venueLabel}
        </p>
        <p className="font-display font-semibold text-[16px] sm:text-[18px] text-[#762b3c] mt-0.5">
          {nikah.venue}
        </p>
      </RevealItem>

      <RevealItem delay={0.32} className="w-full">
        <GoldRule />
      </RevealItem>

      <AnimatePresence>
        {isScratched && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: 6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className="overflow-hidden my-1"
          >
            <span className="block font-display text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#9a7376] mb-0.5">
              {nikah.countdownCaption}
            </span>
            <strong className="font-display font-medium text-[16px] sm:text-[19px] text-[#9a7740]">
              {countdown}
            </strong>
          </motion.div>
        )}
      </AnimatePresence>

      <RevealItem delay={0.36}>
        <OrnamentDivider variant="floral" />
      </RevealItem>

      <RevealItem delay={0.42}>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <ActionButton variant="ghost" onClick={onBack}>
            Back
          </ActionButton>
          <ActionButton onClick={onNext}>{nikah.cta}</ActionButton>
        </div>
      </RevealItem>

      <p className="mt-5 font-display text-[10px] tracking-[0.28em] text-[#a77c79]">
        {nikah.progress}
      </p>
    </div>
  );
};
