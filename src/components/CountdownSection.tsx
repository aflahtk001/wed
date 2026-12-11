import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(WEDDING_CONFIG.targetIsoDate)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_CONFIG.targetIsoDate));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      aria-labelledby="countdown-heading"
      className="paper-texture bg-[#F7F4EF] px-6 pt-8 pb-12 text-center"
    >
      <div className="reveal-group">
        <p
          id="countdown-heading"
          className="reveal-item font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-[#6E6A63]"
        >
          COUNTING DOWN TO FOREVER
        </p>
        <h2 className="reveal-item mt-2 font-serif italic text-[1.7rem] text-[#2C2B29]">
          Until We Say &ldquo;I Do&rdquo;
        </h2>

        <div
          role="timer"
          aria-live="off"
          className="reveal-item mt-7 grid grid-cols-4 gap-2 border-y border-[#2C2B29]/12 py-6"
        >
          {units.map((unit, idx) => (
            <div
              key={unit.label}
              className={`flex flex-col items-center justify-center ${
                idx < units.length - 1 ? 'border-r border-[#2C2B29]/10' : ''
              }`}
            >
              <span className="font-serif text-[2.25rem] sm:text-[2.5rem] leading-none font-normal text-[#2C2B29] tabular-nums">
                {unit.value}
              </span>
              <span className="mt-2 font-sans text-[9px] font-medium tracking-[0.2em] uppercase text-[#6E6A63]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
