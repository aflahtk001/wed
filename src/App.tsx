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
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { WhatsAppRsvpSection } from './components/WhatsAppRsvpSection';
import { BotanicalBranchIcon } from './components/Icons';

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
        // 1. Staggered fade-up reveals for section headings, icons, and text blocks
        const revealGroups = gsap.utils.toArray<HTMLElement>('.reveal-group', container);
        revealGroups.forEach((group) => {
          const items = gsap.utils.toArray<HTMLElement>('.reveal-item', group);
          if (items.length === 0) return;

          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          });
        });

        // 3. SVG stroke-dashoffset animations for fine-line icons
        const drawSvgs = gsap.utils.toArray<SVGSVGElement>('svg.gsap-draw', container);
        drawSvgs.forEach((svg) => {
          const shapes = svg.querySelectorAll<SVGGeometryElement>(
            'path, circle, rect, line, polyline, polygon, ellipse'
          );
          if (shapes.length === 0) return;

          shapes.forEach((shape) => {
            try {
              const length = shape.getTotalLength();
              if (!Number.isFinite(length) || length <= 0) return;
              gsap.set(shape, {
                strokeDasharray: length,
                strokeDashoffset: length,
              });
            } catch {
              // Ignore non-geometry elements
            }
          });

          gsap.to(shapes, {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svg,
              start: 'top 86%',
              once: true,
            },
          });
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

      {/* Fixed, blurred, monochromatic full-screen background photograph for desktop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden bg-[#242321]"
      >
        <img
          src={WEDDING_CONFIG.heroImage}
          alt=""
          className="w-full h-full object-cover grayscale contrast-105 brightness-[0.55] blur-lg scale-110"
        />
        <div className="absolute inset-0 bg-[#2C2B29]/25" />
      </div>

      {/* Fixed, non-blocking 3D botanical leaves, golden dust, & hero wreath */}
      <ThreeCanvasOverlay />

      {/* Centered mobile-first invitation card container */}
      <main className="relative z-10 w-full max-w-[430px] mx-auto min-h-screen bg-[#F7F4EF] shadow-2xl overflow-x-clip">
        <HeroSection />
        <CountdownSection />
        <VisitorNoteSection />
        <ScheduleTimelineSection />
        <PhotoGallerySection />
        <WhatsAppRsvpSection />

        {/* Editorial Colophon Footer */}
        <footer className="paper-texture bg-[#F7F4EF] border-t border-[#2C2B29]/10 px-6 py-8 text-center">
          <div className="flex flex-col items-center gap-2 text-[#6E6A63]">
            <BotanicalBranchIcon className="w-7 h-7 text-[#7E8264]" />
            <p className="font-script text-2xl text-[#2C2B29]">
              {WEDDING_CONFIG.coupleNames}
            </p>
            <p className="font-sans text-[10px] tracking-[0.24em] uppercase">
              {WEDDING_CONFIG.displayDate} &middot; {WEDDING_CONFIG.locationSummary}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
