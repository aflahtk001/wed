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
  const { bride, groom } = WEDDING_CONFIG;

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
      className="relative bg-[#F4DFDE] text-[#3B2328]"
    >
      {/* Top torn edge transitioning from blush cream into dusty rose linen */}
      <TornPaperDivider fill="#FBF5F1" position="top" variant={2} />

      <div className="paper-texture px-8 py-12 text-center">
        <div className="flex flex-col items-center">
          <div className="reveal-group flex flex-col items-center">
            <div className="reveal-item mb-4">
              <HeartEnvelopeIcon className="w-11 h-11 text-[#823D46]" />
            </div>

            <h2
              id="visitor-note-heading"
              className="reveal-item font-sans text-[11px] font-medium tracking-[0.26em] uppercase text-[#3B2328]"
            >
              BRIDE &amp; GROOM
            </h2>

            <div
              className="reveal-item mt-2 h-px w-10 bg-[#9E4E58]/60"
              aria-hidden="true"
            />
          </div>

          {/* Scrubbed letter-by-letter reveal container */}
          <div ref={letterContainerRef} className="w-full mt-7 space-y-6">
            <div>
              <p className="font-script text-[2.25rem] leading-tight text-[#3B2328]">
                <span className="sr-only">{bride.name}</span>
                <span aria-hidden="true">
                  {renderSplitLetters(bride.name, { preserveLigatures: true })}
                </span>
              </p>
              <p className="mt-1 font-serif text-[1.08rem] leading-relaxed text-[#52353B]">
                <span className="sr-only">{bride.parents}</span>
                <span aria-hidden="true">{renderSplitLetters(bride.parents)}</span>
              </p>
            </div>

            <p
              className="reveal-item font-serif italic text-xl text-[#9E4E58]"
              aria-hidden="true"
            >
              &amp;
            </p>

            <div>
              <p className="font-script text-[2.25rem] leading-tight text-[#3B2328]">
                <span className="sr-only">{groom.name}</span>
                <span aria-hidden="true">
                  {renderSplitLetters(groom.name, { preserveLigatures: true })}
                </span>
              </p>
              <p className="mt-1 font-serif text-[1.08rem] leading-relaxed text-[#52353B]">
                <span className="sr-only">{groom.parents}</span>
                <span aria-hidden="true">{renderSplitLetters(groom.parents)}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom torn edge transitioning back into warm blush cream */}
      <TornPaperDivider fill="#FBF5F1" position="bottom" variant={3} />
    </section>
  );
};
