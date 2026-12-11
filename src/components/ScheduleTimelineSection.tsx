import React from 'react';
import { WEDDING_CONFIG, type ScheduleEvent } from '../data/weddingData';
import {
  BotanicalHairlineDivider,
  ChampagneGlassesIcon,
  ChapelArchIcon,
  TimelineIcon,
} from './Icons';

const EventDetailBlock: React.FC<{
  event: ScheduleEvent;
  icon: React.ReactNode;
}> = ({ event, icon }) => (
  <div className="reveal-group flex flex-col items-center text-center">
    <div className="reveal-item mb-3">{icon}</div>

    <h2 className="reveal-item font-serif italic text-[2.1rem] leading-tight text-[#2C2B29]">
      {event.title}
    </h2>

    <p className="reveal-item mt-2 font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#7E8264]">
      {event.time}
    </p>

    <p className="reveal-item mt-3 font-serif text-[1.25rem] font-medium text-[#2C2B29]">
      {event.venue}
    </p>

    <p className="reveal-item mt-0.5 font-sans text-xs tracking-[0.14em] uppercase text-[#6E6A63]">
      {event.city}
    </p>

    <p className="reveal-item mt-2 font-serif italic text-[0.95rem] text-[#6E6A63]">
      {event.addressNote}
    </p>

    <div className="reveal-item mt-6">
      <a
        href={event.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${event.title} location details for ${event.venue} on Google Maps`}
        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-8 py-3 rounded-full bg-[#7E8264] text-white font-sans text-xs font-medium tracking-widest uppercase shadow-sm hover:bg-[#686C51] active:scale-[0.99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C2B29]"
      >
        VIEW DETAILS
      </a>
    </div>
  </div>
);

export const ScheduleTimelineSection: React.FC = () => {
  const { ceremony, reception, timeline } = WEDDING_CONFIG;

  return (
    <section
      aria-label="Wedding Schedule and Day Timeline"
      className="paper-texture bg-[#F7F4EF] px-7 pt-10 pb-14"
    >
      {/* Ceremony & Reception Blocks */}
      <EventDetailBlock
        event={ceremony}
        icon={<ChapelArchIcon className="w-14 h-14 text-[#7E8264]" />}
      />

      <BotanicalHairlineDivider className="my-11" />

      <EventDetailBlock
        event={reception}
        icon={<ChampagneGlassesIcon className="w-14 h-14 text-[#7E8264]" />}
      />

      <BotanicalHairlineDivider className="my-12" />

      {/* Vertical Day Timeline */}
      <div className="reveal-group">
        <div className="text-center mb-10">
          <p className="reveal-item font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-[#6E6A63]">
            ORDER OF CELEBRATIONS
          </p>
          <h3 className="reveal-item mt-2 font-serif italic text-[1.9rem] text-[#2C2B29]">
            The Day&rsquo;s Rhythm
          </h3>
        </div>

        <div className="timeline-track relative pl-2 pr-1">
          {/* Subtle static guide line + GSAP ScrollTrigger progressive line */}
          <div
            aria-hidden="true"
            className="absolute left-[23px] top-4 bottom-4 w-px bg-[#7E8264]/20"
          />
          <div
            aria-hidden="true"
            className="timeline-progress-line absolute left-[23px] top-4 bottom-4 w-px bg-[#7E8264] origin-top"
          />

          <ol className="space-y-8">
            {timeline.map((item) => (
              <li
                key={item.id}
                className="reveal-item relative flex items-start gap-5"
              >
                {/* Olive sage node & minimalist icon */}
                <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-[#F7F4EF] border border-[#7E8264]/50 shrink-0 mt-0.5 shadow-[0_0_0_4px_#F7F4EF]">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1px] top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#7E8264]"
                  />
                  <TimelineIcon type={item.icon} className="w-4 h-4 text-[#7E8264]" />
                </div>

                <div className="flex-1 pt-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-serif text-[1.3rem] leading-snug text-[#2C2B29]">
                      {item.label}
                    </h4>
                    <span className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-[#7E8264] shrink-0">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-1 font-serif italic text-[0.98rem] leading-relaxed text-[#6E6A63]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
