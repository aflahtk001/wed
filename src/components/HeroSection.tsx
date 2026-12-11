import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { BotanicalBranchIcon } from './Icons';
import { TornPaperDivider } from './TornPaperDivider';

export const HeroSection: React.FC = () => {
  return (
    <header className="relative w-full min-h-[88vh] sm:min-h-[740px] flex flex-col justify-between overflow-hidden bg-[#2C2B29] text-white">
      {/* Full-bleed vertical portrait */}
      <img
        src={WEDDING_CONFIG.heroImage}
        alt={`${WEDDING_CONFIG.coupleNames} portrait in a Tuscan olive grove at sunset`}
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      {/* Warm editorial sunset gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#2C2B29]/55 via-[#5c432b]/20 to-[#2C2B29]/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(44,43,41,0.42)_100%)]"
      />

      {/* Top invitation label */}
      <div className="relative z-10 pt-14 px-6 text-center">
        <p className="hero-animate font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-white/90 drop-shadow-sm">
          {WEDDING_CONFIG.heroSubtitle}
        </p>
      </div>

      {/* Bottom hero lockup: script names, date, and white botanical branch */}
      <div className="relative z-10 px-6 pb-10 pt-24 flex flex-col items-center text-center">
        <h1 className="hero-animate font-script text-[3.6rem] sm:text-[4rem] leading-[1.08] font-normal text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
          {WEDDING_CONFIG.coupleNames}
        </h1>

        <div className="hero-animate mt-3 flex items-center gap-3 text-white/90">
          <span className="h-px w-7 bg-white/55" aria-hidden="true" />
          <p className="font-serif italic text-lg tracking-[0.18em]">
            {WEDDING_CONFIG.displayDate}
          </p>
          <span className="h-px w-7 bg-white/55" aria-hidden="true" />
        </div>

        <p className="hero-animate mt-1.5 font-sans text-[10px] tracking-[0.26em] uppercase text-white/80">
          {WEDDING_CONFIG.locationSummary}
        </p>

        <div className="hero-animate mt-5 text-white/90">
          <BotanicalBranchIcon className="w-10 h-10" />
        </div>
      </div>

      {/* Bottom torn-paper transition into warm alabaster paper */}
      <div className="relative z-10">
        <TornPaperDivider fill="#F7F4EF" position="bottom" variant={1} />
      </div>
    </header>
  );
};
