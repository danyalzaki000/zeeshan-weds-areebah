import React from 'react';
import { INVITATION_DATA } from '../data/invitation';
import { OrnamentDivider, GoldRule } from '../components/BotanicalMotifs';
import { RevealItem, ActionButton } from '../components/MotionPrimitives';
import { CursiveName } from '../components/CursiveName';

interface EndCardPageProps {
  onBack: () => void;
  onReplay: () => void;
}

export const EndCardPage: React.FC<EndCardPageProps> = ({ onBack, onReplay }) => {
  const { couple, bismillahArabic, endCard } = INVITATION_DATA;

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
        <OrnamentDivider variant="gold" />
      </RevealItem>

      <RevealItem delay={0.16}>
        <h1 className="font-script text-[36px] sm:text-[48px] text-[#762b3c] leading-[1.05]">
          {endCard.heading}
        </h1>
        <div className="font-script text-[42px] sm:text-[56px] text-[#762b3c] leading-[1.08] mt-1">
          {couple.groomShort}{' '}
          <span className="text-[#b89a61] text-[30px] sm:text-[38px]">&amp;</span>{' '}
          <CursiveName text={couple.brideShort} />
        </div>
      </RevealItem>

      <RevealItem delay={0.24} className="w-full">
        <GoldRule />
        <p className="font-body text-[17px] sm:text-[19px] leading-[1.35] text-[#512c35] max-w-[370px] mx-auto my-2">
          {endCard.copy}
        </p>
      </RevealItem>

      <RevealItem delay={0.3}>
        <p className="font-body italic text-[14px] sm:text-[15.5px] leading-[1.38] text-[#7a4650] max-w-[380px] mx-auto">
          {endCard.dua}
        </p>
      </RevealItem>

      <RevealItem delay={0.34}>
        <OrnamentDivider variant="floral" />
      </RevealItem>

      <RevealItem delay={0.38}>
        <p className="font-body text-[15px] sm:text-[16.5px] leading-[1.35] text-[#512c35]/90 max-w-[360px] mx-auto">
          {endCard.closing}
        </p>
        <p className="font-body text-[15px] sm:text-[16px] text-[#80535b] mt-3 leading-[1.35]">
          {endCard.signOff}
          <br />
          <strong className="font-semibold text-[#512c35]">
            {couple.groomShort} &amp; {couple.brideShort}
          </strong>
        </p>
      </RevealItem>

      <RevealItem delay={0.44}>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
          <ActionButton variant="ghost" onClick={onBack}>
            Back
          </ActionButton>
          <ActionButton variant="ghost" onClick={onReplay}>
            Replay invitation
          </ActionButton>
        </div>
      </RevealItem>

      <p className="mt-5 font-display text-[10px] tracking-[0.3em] text-[#a77c79]">
        {endCard.footer}
      </p>
    </div>
  );
};
