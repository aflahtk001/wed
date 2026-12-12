import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { WEDDING_CONFIG } from './data/weddingData';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { MusicPlayer, type MusicPlayerHandle } from './components/MusicPlayer';
import { ThreeCanvasOverlay } from './components/ThreeCanvasOverlay';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { VisitorNoteSection } from './components/VisitorNoteSection';
import { ScheduleTimelineSection } from './components/ScheduleTimelineSection';
import { WhatsAppRsvpSection } from './components/WhatsAppRsvpSection';
import { BotanicalBranchIcon, BotanicalHairlineDivider } from './components/Icons';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const musicPlayerRef = useRef<MusicPlayerHandle>(null);
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);

  // Trigger hero entrance & refresh ScrollTrigger right as the envelope opens
  useGSAP(
    () => {
      if (!isEnvelopeOpened) return;
      const container = containerRef.current;
      if (!container) return;

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroItems = gsap.utils.toArray<HTMLElement>('.hero-animate', container);
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      });

      return () => {
        window.cancelAnimationFrame(rafId);
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [isEnvelopeOpened] }
  );

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 0. Continuous scroll parallax & reverse fade for Hero section
        const heroSection = container.querySelector<HTMLElement>('.hero-section');
        const heroImg = container.querySelector<HTMLElement>('.hero-parallax-img');
        const heroTop = container.querySelector<HTMLElement>('.hero-parallax-top');
        const heroBottom = container.querySelector<HTMLElement>('.hero-parallax-bottom');

        if (heroSection && heroImg) {
          gsap.fromTo(
            heroImg,
            { yPercent: 0, scale: 1 },
            {
              yPercent: 10,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (heroSection && heroTop) {
          gsap.fromTo(
            heroTop,
            { y: 0, opacity: 1 },
            {
              y: -24,
              opacity: 0.1,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: '65% top',
                scrub: 0.25,
              },
            }
          );
        }

        if (heroSection && heroBottom) {
          gsap.fromTo(
            heroBottom,
            { y: 0, opacity: 1 },
            {
              y: -32,
              opacity: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: '85% top',
                scrub: 0.25,
              },
            }
          );
        }

        // 1. Bidirectional fade/slide reveal for every text block, icon wrapper, button, and form field
        const revealItems = gsap.utils.toArray<HTMLElement>('.reveal-item', container);
        revealItems.forEach((item) => {
          gsap.fromTo(
            item,
            { y: 22, opacity: 0, scale: 0.985 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.72,
              ease: 'power2.out',
              overwrite: 'auto',
              scrollTrigger: {
                trigger: item,
                start: 'top 93%',
                end: 'bottom 7%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });

        // 2. Botanical hairline dividers expand from center and collapse in reverse on scroll up
        const dividers = gsap.utils.toArray<HTMLElement>('.gsap-divider', container);
        dividers.forEach((divider) => {
          const lines = divider.querySelectorAll<HTMLElement>('.gsap-divider-line');
          if (lines.length === 0) return;

          gsap.fromTo(
            lines,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.8,
              ease: 'power2.out',
              overwrite: 'auto',
              scrollTrigger: {
                trigger: divider,
                start: 'top 93%',
                end: 'bottom 7%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });

        // 3. SVG stroke-dashoffset animations for fine-line icons (draw down, un-draw on reverse)
        const drawSvgs = gsap.utils.toArray<SVGSVGElement>('svg.gsap-draw', container);
        drawSvgs.forEach((svg) => {
          const shapes = Array.from(
            svg.querySelectorAll<SVGGeometryElement>(
              'path, circle, rect, line, polyline, polygon, ellipse'
            )
          );
          if (shapes.length === 0) return;

          const lengths = shapes.map((shape) => {
            try {
              const length = shape.getTotalLength();
              if (!Number.isFinite(length) || length <= 0) return 0;
              gsap.set(shape, {
                strokeDasharray: length,
                strokeDashoffset: length,
              });
              return length;
            } catch {
              return 0;
            }
          });

          gsap.fromTo(
            shapes,
            {
              strokeDashoffset: (index: number) => lengths[index] ?? 0,
            },
            {
              strokeDashoffset: 0,
              duration: 1.05,
              stagger: 0.06,
              ease: 'power2.out',
              overwrite: 'auto',
              scrollTrigger: {
                trigger: svg,
                start: 'top 93%',
                end: 'bottom 7%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });

        // 4. Progressive vertical line drawing down the schedule timeline
        const timelineTrack = container.querySelector<HTMLElement>('.timeline-track');
        const progressLine = container.querySelector<HTMLElement>(
          '.timeline-progress-line'
        );
        if (timelineTrack && progressLine) {
          gsap.fromTo(
            progressLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: timelineTrack,
                start: 'top 76%',
                end: 'bottom 68%',
                scrub: 0.35,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative min-h-screen w-full">
      <MusicPlayer ref={musicPlayerRef} />

      {!isEnvelopeOpened && (
        <EnvelopeIntro
          onOpenStart={() => musicPlayerRef.current?.playFromGesture()}
          onOpened={() => setIsEnvelopeOpened(true)}
        />
      )}

      {/* Fixed, blurred, warm blush-toned full-screen background photograph for desktop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden bg-[#2B1B1F]"
      >
        <img
          src={WEDDING_CONFIG.heroImage}
          alt=""
          className="w-full h-full object-cover saturate-110 contrast-105 brightness-[0.42] blur-xl scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1B1F]/55 via-[#542D34]/35 to-[#2B1B1F]/70" />
      </div>

      {/* Fixed, non-blocking 3D botanical leaves, golden dust, & hero wreath */}
      <ThreeCanvasOverlay />

      {/* Centered mobile-first invitation card container */}
      <main className="relative z-10 w-full max-w-[430px] mx-auto min-h-screen bg-[#FBF5F1] shadow-[0_25px_70px_rgba(24,12,15,0.55)] overflow-x-clip">
        <HeroSection />
        {WEDDING_CONFIG.targetIsoDate && <CountdownSection />}
        <VisitorNoteSection />
        <ScheduleTimelineSection />
        <div className="paper-texture bg-[#FBF5F1] px-7">
          <BotanicalHairlineDivider className="my-0" />
        </div>
        <WhatsAppRsvpSection />

        {/* Editorial Colophon Footer */}
        <footer className="paper-texture bg-[#FBF5F1] border-t border-[#3B2328]/10 px-6 pt-8 pb-20 text-center">
          <div className="reveal-group flex flex-col items-center gap-2 text-[#6D4B52]">
            <div className="reveal-item">
              <BotanicalBranchIcon draw className="w-7 h-7 text-[#9E4E58]" />
            </div>
            <p className="reveal-item font-script text-2xl text-[#3B2328]">
              {WEDDING_CONFIG.coupleNames}
            </p>
            <p className="reveal-item font-sans text-[10px] tracking-[0.24em] uppercase">
              {WEDDING_CONFIG.displayDate
                ? `${WEDDING_CONFIG.displayDate} · ${WEDDING_CONFIG.locationSummary}`
                : WEDDING_CONFIG.locationSummary}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
