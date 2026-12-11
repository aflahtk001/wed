import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { RsvpCardIcon } from './Icons';

type AttendingStatus = 'Joyfully Accepts' | 'Regretfully Declines';

export const WhatsAppRsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [attendingStatus, setAttendingStatus] =
    useState<AttendingStatus>('Joyfully Accepts');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = guestName.trim();

    if (!trimmedName) {
      setError('Please enter your name before sending your RSVP.');
      return;
    }

    setError(null);

    const lines = [
      `Hello ${WEDDING_CONFIG.coupleNames}!`,
      `Wedding RSVP (${WEDDING_CONFIG.displayDate})`,
      `Guest Name: ${trimmedName}`,
      `Status: ${attendingStatus}`,
      ...(attendingStatus === 'Joyfully Accepts'
        ? [`Number of Guests: ${guestCount}`]
        : []),
    ];

    const encodedText = encodeURIComponent(lines.join('\n'));
    const whatsappUrl = `https://wa.me/${WEDDING_CONFIG.whatsappPhone}?text=${encodedText}`;
    setSubmittedUrl(whatsappUrl);

    window.location.assign(whatsappUrl);
  };

  return (
    <section
      aria-labelledby="rsvp-heading"
      className="paper-texture bg-[#F7F4EF] px-7 pt-10 pb-14 text-center"
    >
      <div className="reveal-group flex flex-col items-center">
        <div className="reveal-item mb-3">
          <RsvpCardIcon className="w-12 h-12 text-[#7E8264]" />
        </div>

        <p className="reveal-item font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-[#6E6A63]">
          KINDLY REPLY BY AUGUST 1ST
        </p>

        <h2
          id="rsvp-heading"
          className="reveal-item mt-2 font-serif italic text-[2.1rem] leading-tight text-[#2C2B29]"
        >
          Confirm Your Presence
        </h2>

        <p className="reveal-item mt-3 font-serif text-[1.02rem] leading-relaxed text-[#6E6A63] max-w-[320px]">
          Let us know if you will be joining our celebration in Tuscany.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="reveal-item mt-8 w-full text-left space-y-6"
        >
          {/* Guest Name */}
          <div>
            <label
              htmlFor="rsvp-guest-name"
              className="block font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-[#6E6A63] mb-2"
            >
              Guest Name
            </label>
            <input
              id="rsvp-guest-name"
              type="text"
              required
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., Elena & Marco Rossi"
              className="w-full min-h-[44px] px-4 py-2.5 bg-white/65 border border-[#2C2B29]/18 rounded-[2px] font-serif text-base text-[#2C2B29] placeholder:text-[#6E6A63]/55 focus:outline-none focus:border-[#7E8264] focus:ring-1 focus:ring-[#7E8264]"
            />
          </div>

          {/* Attending Status */}
          <div>
            <span className="block font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-[#6E6A63] mb-2">
              Attending Status
            </span>
            <div
              role="radiogroup"
              aria-label="Attending Status"
              className="grid grid-cols-2 gap-2.5"
            >
              {(['Joyfully Accepts', 'Regretfully Declines'] as const).map(
                (status) => {
                  const isSelected = attendingStatus === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setAttendingStatus(status)}
                      className={`min-h-[44px] px-3 py-2.5 rounded-[2px] border font-serif italic text-[0.98rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C2B29] ${
                        isSelected
                          ? 'bg-[#7E8264] border-[#7E8264] text-white shadow-sm'
                          : 'bg-white/55 border-[#2C2B29]/18 text-[#2C2B29] hover:border-[#7E8264]/60'
                      }`}
                    >
                      {status}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Number of Guests */}
          <div>
            <label
              htmlFor="rsvp-guest-count"
              className="block font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-[#6E6A63] mb-2"
            >
              Number of Guests
            </label>
            <div className="flex items-center justify-between bg-white/65 border border-[#2C2B29]/18 rounded-[2px] px-2 py-1">
              <button
                type="button"
                aria-label="Decrease number of guests"
                onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                disabled={attendingStatus === 'Regretfully Declines' || guestCount <= 1}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-lg text-[#2C2B29] disabled:opacity-35 hover:bg-[#7E8264]/10 rounded-[2px] transition-colors"
              >
                &minus;
              </button>
              <input
                id="rsvp-guest-count"
                type="number"
                min={1}
                max={10}
                value={attendingStatus === 'Regretfully Declines' ? 0 : guestCount}
                disabled={attendingStatus === 'Regretfully Declines'}
                onChange={(e) => {
                  const val = Number.parseInt(e.target.value, 10);
                  if (!Number.isNaN(val)) {
                    setGuestCount(Math.min(10, Math.max(1, val)));
                  }
                }}
                className="w-16 min-h-[44px] text-center bg-transparent font-serif text-xl text-[#2C2B29] focus:outline-none disabled:opacity-45 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                type="button"
                aria-label="Increase number of guests"
                onClick={() => setGuestCount((prev) => Math.min(10, prev + 1))}
                disabled={attendingStatus === 'Regretfully Declines' || guestCount >= 10}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-lg text-[#2C2B29] disabled:opacity-35 hover:bg-[#7E8264]/10 rounded-[2px] transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="font-sans text-xs text-[#8C3B32] text-center">
              {error}
            </p>
          )}

          {/* Submit button */}
          <div className="pt-2 text-center">
            <button
              type="submit"
              className="w-full min-h-[48px] px-8 py-3.5 rounded-full bg-[#7E8264] text-white font-sans text-xs font-medium tracking-widest uppercase shadow-sm hover:bg-[#686C51] active:scale-[0.99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C2B29] cursor-pointer"
            >
              RSVP VIA WHATSAPP
            </button>
          </div>

          {submittedUrl && (
            <p className="text-center font-sans text-[11px] text-[#6E6A63]">
              Opening WhatsApp&hellip;{' '}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#7E8264] hover:text-[#2C2B29]"
              >
                Tap here if not redirected
              </a>
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
