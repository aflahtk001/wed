import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { HeartEnvelopeIcon } from './Icons';
import { TornPaperDivider } from './TornPaperDivider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function renderSplitLetters(
  text: string,
  options?: { preserveLigatures?: boolean }
) {
  const words = text.split(' ');
  const charClass = options?.preserveLigatures
    ? 'scroll-char inline'
    : 'scroll-char inline-block';

  return words.map((word, wordIdx) => (
    <React.Fragment key={`${wordIdx}-${word}`}>
      <span className="inline-block whitespace-nowrap">
        {Array.from(word).map((char, charIdx) => (
          <span key={charIdx} className={charClass}>
            {char}
          </span>
        ))}
      </span>
      {wordIdx < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
}

export const VisitorNoteSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const letterContainerRef = useRef<HTMLDivElement>(null);
  const { heading, paragraphs, signature } = WEDDING_CONFIG.visitorNote;

  useGSAP(
    () => {
      const container = letterContainerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const chars = gsap.utils.toArray<HTMLElement>('.scroll-char', container);
        if (chars.length === 0) return;

        gsap.fromTo(
          chars,
          { opacity: 0, y: 4 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 84%',
              end: 'bottom 58%',
              scrub: 0.25,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="visitor-note-heading"
      className="relative bg-[#DCE2E6] text-[#2C2B29]"
    >
      {/* Top torn edge transitioning from alabaster into slate blue */}
      <TornPaperDivider fill="#F7F4EF" position="top" variant={2} />

      <div className="paper-texture px-8 py-12 text-center">
        <div className="flex flex-col items-center">
          <div className="reveal-group flex flex-col items-center">
            <div className="reveal-item mb-4">
              <HeartEnvelopeIcon className="w-11 h-11 text-[#2C2B29]" />
            </div>

            <h2
              id="visitor-note-heading"
              className="reveal-item font-sans text-[11px] font-medium tracking-[0.26em] uppercase text-[#2C2B29]"
            >
              {heading}
            </h2>

            <div
              className="reveal-item mt-2 h-px w-10 bg-[#7E8264]/70"
              aria-hidden="true"
            />
          </div>

          {/* Scrubbed letter-by-letter reveal container */}
          <div ref={letterContainerRef} className="w-full">
            <div className="mt-6 space-y-4 font-serif text-[1.12rem] leading-[1.7] text-[#2C2B29]/90">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>
                  <span className="sr-only">{paragraph}</span>
                  <span aria-hidden="true">{renderSplitLetters(paragraph)}</span>
                </p>
              ))}
            </div>

            <p className="mt-6 font-script text-[1.95rem] leading-tight text-[#2C2B29]">
              <span className="sr-only">{signature}</span>
              <span aria-hidden="true">
                {renderSplitLetters(signature, { preserveLigatures: true })}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom torn edge transitioning back into warm alabaster */}
      <TornPaperDivider fill="#F7F4EF" position="bottom" variant={3} />
    </section>
  );
};
