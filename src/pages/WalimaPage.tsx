import React from 'react';
import { MapPin } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitation';
import { OrnamentDivider, GoldRule } from '../components/BotanicalMotifs';
import { RevealItem, ActionButton } from '../components/MotionPrimitives';

interface WalimaPageProps {
  onBack: () => void;
  onNext: () => void;
}

export const WalimaPage: React.FC<WalimaPageProps> = ({ onBack, onNext }) => {
  const { walima } = INVITATION_DATA;

  return (
    <div className="w-full flex flex-col items-center">
      <RevealItem delay={0.05}>
        <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#b89a61]">
          {walima.kicker}
        </p>
      </RevealItem>

      <RevealItem delay={0.1}>
        <h1 className="font-script text-[40px] sm:text-[52px] text-[#762b3c] leading-[1.08] my-1">
          {walima.title}
        </h1>
      </RevealItem>

      <RevealItem delay={0.14}>
        <OrnamentDivider variant="gold" />
      </RevealItem>

      <RevealItem delay={0.18}>
        <blockquote className="font-body italic text-[13.5px] sm:text-[15px] leading-[1.35] text-[#7a4650] max-w-[380px] mx-auto">
          {walima.verse}
          <cite className="block not-italic font-display text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#9a7740] mt-1">
            {walima.verseRef}
          </cite>
        </blockquote>
      </RevealItem>

      <RevealItem delay={0.24} className="w-full">
        <GoldRule />
        <div className="font-display text-[20px] sm:text-[24px] leading-[1.28] text-[#762b3c]">
          <div>{walima.day}</div>
          <div>{walima.date}</div>
        </div>
        <p className="font-body text-[17px] sm:text-[19px] text-[#93616a] mt-1">{walima.time}</p>
      </RevealItem>

      <RevealItem delay={0.3}>
        <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#b89a61] mt-3">
          {walima.venueLabel}
        </p>
        <h2 className="font-display font-semibold text-[18px] sm:text-[21px] leading-[1.2] text-[#762b3c] my-1">
          {walima.venueLine1}
          {walima.venueLine2 && (
            <>
              <br />
              {walima.venueLine2}
            </>
          )}
        </h2>
        <p className="font-body text-[14px] sm:text-[15.5px] leading-[1.32] text-[#512c35]/90 max-w-[370px] mx-auto">
          {walima.addressLine1}
          <br />
          {walima.addressLine2}
        </p>

        <a
          href={walima.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 rounded-[2px] border border-[#b89a61] bg-[#fffaf4] text-[#762b3c] font-display text-[10px] uppercase tracking-[0.14em] hover:bg-[#faf0ee] transition-colors"
        >
          <MapPin className="w-3.5 h-3.5 text-[#9c5260]" aria-hidden="true" />
          <span>Get directions</span>
        </a>
      </RevealItem>

      <RevealItem delay={0.34}>
        <p className="font-body text-[14.5px] sm:text-[16px] text-[#80535b] mt-3 leading-[1.35]">
          {walima.regardsLine1}
          <br />
          <strong className="font-semibold text-[#512c35]">{walima.regardsLine2}</strong>
        </p>
      </RevealItem>

      <RevealItem delay={0.38}>
        <OrnamentDivider variant="floral" />
      </RevealItem>

      <RevealItem delay={0.42}>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
          <ActionButton variant="ghost" onClick={onBack}>
            Back
          </ActionButton>
          <ActionButton onClick={onNext}>{walima.cta}</ActionButton>
        </div>
      </RevealItem>

      <p className="mt-4 font-display text-[10px] tracking-[0.28em] text-[#a77c79]">
        {walima.progress}
      </p>
    </div>
  );
};
