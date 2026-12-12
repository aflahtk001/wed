import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { BotanicalBranchIcon } from './Icons';
import { TornPaperDivider } from './TornPaperDivider';

export const HeroSection: React.FC = () => {
  return (
    <header className="hero-section relative w-full min-h-[88vh] sm:min-h-[740px] flex flex-col justify-between overflow-hidden bg-[#2B1B1F] text-[#FFF9F5]">
      {/* Full-bleed vertical portrait with gentle scroll parallax */}
      <img
        src={WEDDING_CONFIG.heroImage}
        alt={`${WEDDING_CONFIG.coupleNames} wedding portrait`}
        className="hero-parallax-img absolute inset-0 w-full h-full object-cover object-center will-change-transform"
      />

      {/* Top & bottom velvet plum-rose scrims keep text crisp while preserving the bright pastel portrait */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(43,23,28,0.58)_0%,rgba(43,23,28,0.14)_18%,transparent_32%,transparent_44%,rgba(48,25,31,0.54)_58%,rgba(43,23,28,0.82)_70%,rgba(38,20,25,0.96)_86%,rgba(38,20,25,0.98)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_42%,rgba(43,23,28,0.28)_100%)]"
      />

      {/* Top invitation label */}
      <div className="hero-parallax-top relative z-10 pt-12 px-6 text-center will-change-transform">
        <p className="hero-animate inline-block px-4 py-1.5 rounded-full bg-[#2B171C]/55 backdrop-blur-sm border border-[#FBF5F1]/25 font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-[#FFF9F5] shadow-sm">
          {WEDDING_CONFIG.heroSubtitle}
        </p>
      </div>

      {/* Bottom hero lockup: script names, date, and warm rose-champagne botanical branch */}
      <div className="hero-parallax-bottom relative z-10 px-6 pb-10 pt-24 flex flex-col items-center text-center will-change-transform">
        <h1 className="hero-animate font-script text-[3.6rem] sm:text-[4rem] leading-[1.08] font-normal text-[#FFF9F5] drop-shadow-[0_2px_18px_rgba(24,10,14,0.8)]">
          {WEDDING_CONFIG.coupleNames}
        </h1>

        {WEDDING_CONFIG.displayDate ? (
          <div className="hero-animate mt-3 flex items-center gap-3 text-[#FCEEE8]">
            <span className="h-px w-7 bg-[#F0C1AE]/75" aria-hidden="true" />
            <p className="font-serif italic text-lg tracking-[0.18em]">
              {WEDDING_CONFIG.displayDate}
            </p>
            <span className="h-px w-7 bg-[#F0C1AE]/75" aria-hidden="true" />
          </div>
        ) : (
          <div className="hero-animate mt-3 h-px w-16 bg-[#F0C1AE]/80" aria-hidden="true" />
        )}

        <p className="hero-animate mt-2.5 font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-[#FCEEE8] drop-shadow-[0_1px_6px_rgba(24,10,14,0.55)]">
          {WEDDING_CONFIG.locationSummary}
        </p>

        <div className="hero-animate mt-5 text-[#F3C6B6] drop-shadow-[0_1px_6px_rgba(24,10,14,0.45)]">
          <BotanicalBranchIcon className="w-10 h-10" />
        </div>
      </div>

      {/* Bottom torn-paper transition into warm blush-cream paper */}
      <div className="relative z-10">
        <TornPaperDivider fill="#FBF5F1" position="bottom" variant={1} />
      </div>
    </header>
  );
};
