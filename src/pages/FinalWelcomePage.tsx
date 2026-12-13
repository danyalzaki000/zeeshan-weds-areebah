import React from 'react';
import { INVITATION_DATA } from '../data/invitation';
import { OrnamentDivider, GoldRule } from '../components/BotanicalMotifs';
import { RevealItem, ActionButton } from '../components/MotionPrimitives';
import { CursiveName } from '../components/CursiveName';

interface FinalWelcomePageProps {
  onBack: () => void;
  onNext: () => void;
}

export const FinalWelcomePage: React.FC<FinalWelcomePageProps> = ({ onBack, onNext }) => {
  const { couple, bismillahArabic, finalWelcome } = INVITATION_DATA;

  return (
    <div className="w-full flex flex-col items-center">
      <RevealItem delay={0.05}>
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-[18px] sm:text-[22px] text-[#8b4552] leading-[1.6] mb-1"
        >
          {bismillahArabic}
        </p>
      </RevealItem>

      <RevealItem delay={0.1}>
        <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#b89a61]">
          {finalWelcome.kicker}
        </p>
      </RevealItem>

      <RevealItem delay={0.14}>
        <OrnamentDivider variant="gold" />
      </RevealItem>

      <RevealItem delay={0.18}>
        <h1 className="font-script text-[36px] sm:text-[48px] text-[#762b3c] leading-[1.05]">
          {finalWelcome.heading}
        </h1>
        <div className="font-script text-[40px] sm:text-[54px] text-[#762b3c] leading-[1.08] mt-1">
          {couple.groomShort}{' '}
          <span className="text-[#b89a61] text-[30px] sm:text-[38px]">&amp;</span>{' '}
          <CursiveName text={couple.brideShort} />
        </div>
      </RevealItem>

      <RevealItem delay={0.24} className="w-full">
        <GoldRule />
        <p className="font-body text-[17px] sm:text-[19px] leading-[1.35] text-[#512c35] max-w-[370px] mx-auto my-2">
          {finalWelcome.copy}
        </p>
      </RevealItem>

      <RevealItem delay={0.3}>
        <blockquote className="font-body italic text-[14px] sm:text-[15.5px] leading-[1.35] text-[#7a4650] max-w-[380px] mx-auto">
          {finalWelcome.dua}
          <cite className="block not-italic font-display text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#9a7740] mt-1">
            {finalWelcome.duaRef}
          </cite>
        </blockquote>
      </RevealItem>

      <RevealItem delay={0.34}>
        <OrnamentDivider variant="floral" />
      </RevealItem>

      <RevealItem delay={0.38}>
        <p className="font-body text-[15px] sm:text-[16.5px] leading-[1.35] text-[#512c35]/90 max-w-[360px] mx-auto">
          {finalWelcome.closing}
        </p>
        <p className="font-body text-[15px] sm:text-[16px] text-[#80535b] mt-2.5 leading-[1.35]">
          {finalWelcome.signOff}
          <br />
          <strong className="font-semibold text-[#512c35]">
            {couple.groomShort} &amp; {couple.brideShort}
          </strong>
        </p>
      </RevealItem>

      <RevealItem delay={0.44}>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          <ActionButton variant="ghost" onClick={onBack}>
            Back
          </ActionButton>
          <ActionButton variant="ghost" onClick={onNext}>
            {finalWelcome.cta}
          </ActionButton>
        </div>
      </RevealItem>

      <p className="mt-4 font-display text-[9.5px] sm:text-[10px] tracking-[0.22em] text-[#a77c79]">
        {finalWelcome.progress}
      </p>
    </div>
  );
};
