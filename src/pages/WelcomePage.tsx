import React from 'react';
import { INVITATION_DATA } from '../data/invitation';
import { OrnamentDivider, GoldRule } from '../components/BotanicalMotifs';
import { RevealItem, ActionButton } from '../components/MotionPrimitives';
import { CursiveName } from '../components/CursiveName';

interface WelcomePageProps {
  onNext: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onNext }) => {
  const { couple, welcome } = INVITATION_DATA;

  return (
    <div className="w-full flex flex-col items-center">
      <RevealItem delay={0.05}>
        <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#b89a61]">
          {welcome.kicker}
        </p>
      </RevealItem>

      <RevealItem delay={0.1}>
        <OrnamentDivider variant="gold" />
      </RevealItem>

      <RevealItem delay={0.15}>
        <h1 className="font-script text-[38px] sm:text-[52px] text-[#762b3c] leading-[1.08] my-1">
          {welcome.heading}
        </h1>
      </RevealItem>

      <RevealItem delay={0.2}>
        <p className="font-body text-[17px] sm:text-[19px] leading-[1.35] text-[#512c35] max-w-[380px] mx-auto my-2">
          {welcome.intro}
        </p>
      </RevealItem>

      <RevealItem delay={0.26} className="my-1.5">
        <div className="font-body text-[14.5px] sm:text-[16px] leading-[1.4] text-[#5d3a42]">
          <span className="block font-script text-[33px] sm:text-[42px] text-[#762b3c] leading-[1.12]">
            {couple.groomFull}
          </span>
          <span>{couple.groomRelation}</span>
          <br />
          <span>{couple.groomAddress}</span>

          <div className="my-1.5 italic text-[#b89a61] text-[15px] sm:text-[17px]">with</div>

          <span className="block font-script text-[33px] sm:text-[42px] text-[#762b3c] leading-[1.12]">
            <CursiveName text={couple.brideFull} />
          </span>
          <span>{couple.brideRelation}</span>
          <br />
          <span>{couple.brideAddress}</span>
        </div>
      </RevealItem>

      <RevealItem delay={0.32} className="w-full">
        <GoldRule />
        <blockquote className="font-body italic text-[14px] sm:text-[15.5px] leading-[1.35] text-[#7a4650] max-w-[380px] mx-auto">
          {welcome.verse}
          <cite className="block not-italic font-display text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#9a7740] mt-1">
            {welcome.verseRef}
          </cite>
        </blockquote>
      </RevealItem>

      <RevealItem delay={0.38}>
        <p className="font-body text-[15px] sm:text-[16.5px] leading-[1.35] text-[#512c35]/90 max-w-[360px] mx-auto mt-3 mb-4">
          {welcome.closing}
        </p>
      </RevealItem>

      <RevealItem delay={0.44}>
        <ActionButton onClick={onNext}>{welcome.cta}</ActionButton>
      </RevealItem>
    </div>
  );
};
