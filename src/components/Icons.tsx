import React from 'react';

interface IconProps {
  className?: string;
  draw?: boolean;
}

const getDrawClass = (draw?: boolean, extra = '') =>
  `${draw ? 'gsap-draw' : ''} ${extra}`.trim();

/** Small botanical branch for the hero & colophon footer */
export const BotanicalBranchIcon: React.FC<IconProps> = ({
  className = 'w-10 h-10',
  draw = false,
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={getDrawClass(draw, className)}
    aria-hidden="true"
  >
    <path d="M12 36C18 28 26 20 36 12" />
    <path d="M18 29C14 27 12 23 14 19C18 20 20 24 18 29Z" />
    <path d="M24 23C25 18 28 15 32 16C31 20 28 23 24 23Z" />
    <path d="M22 26C27 26 30 29 29 33C25 32 22 29 22 26Z" />
    <path d="M30 17C32 13 35 11 38 11C38 14 35 17 30 17Z" />
  </svg>
);

/** Minimalist envelope with small wax heart seal for Visitor Note */
export const HeartEnvelopeIcon: React.FC<IconProps> = ({
  className = 'w-11 h-11 text-[#823D46]',
  draw = true,
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={getDrawClass(draw, className)}
    aria-hidden="true"
  >
    <rect x="6" y="12" width="36" height="24" rx="2" />
    <path d="M6 14L24 27L42 14" />
    <path d="M6 34L17 24" />
    <path d="M42 34L31 24" />
    <path d="M24 22.8C22.8 21.4 20.5 21.6 20.2 23.4C19.9 25 22 26.8 24 28.4C26 26.8 28.1 25 27.8 23.4C27.5 21.6 25.2 21.4 24 22.8Z" />
  </svg>
);

/** Fine-line botanical arch icon for Nikkah / Ceremony block */
export const ChapelArchIcon: React.FC<IconProps> = ({
  className = 'w-12 h-12 text-[#9E4E58]',
  draw = true,
}) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={getDrawClass(draw, className)}
    aria-hidden="true"
  >
    <path d="M10 48H46" />
    <path d="M15 48V27C15 19.5 20.8 14 28 14C35.2 14 41 19.5 41 27V48" />
    <path d="M21 48V31C21 26.8 24.1 23.5 28 23.5C31.9 23.5 35 26.8 35 31V48" />
    <path d="M28 8V14" />
    <circle cx="28" cy="6.5" r="1.5" />
    <path d="M11 33C8 31 7 28 9 25C12 26 13 29 11 33Z" />
    <path d="M45 33C48 31 49 28 47 25C44 26 43 29 45 33Z" />
  </svg>
);

/** Fine-line celebratory lantern & botanical icon for Reception block */
export const ReceptionLanternIcon: React.FC<IconProps> = ({
  className = 'w-12 h-12 text-[#9E4E58]',
  draw = true,
}) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={getDrawClass(draw, className)}
    aria-hidden="true"
  >
    <path d="M28 8V13" />
    <path d="M22 15C22 13 24.5 12 28 12C31.5 12 34 13 34 15" />
    <path d="M19 19H37L34 40H22L19 19Z" />
    <path d="M19 19L23 15H33L37 19" />
    <path d="M20 40H36" />
    <path d="M23 40L21 45H35L33 40" />
    <path d="M28 25C26.5 27.5 26.5 30 28 32.5C29.5 30 29.5 27.5 28 25Z" />
  </svg>
);

/** Fine-line clinking champagne coupes for Reception block */
export const ChampagneGlassesIcon: React.FC<IconProps> = ({
  className = 'w-12 h-12 text-[#9E4E58]',
  draw = true,
}) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={getDrawClass(draw, className)}
    aria-hidden="true"
  >
    {/* Left coupe */}
    <path d="M12 18L24 14L23 24C22.4 27.6 19.2 29.8 15.8 29C12.4 28.2 10.6 24.8 11.4 21.4L12 18Z" />
    <path d="M16.2 29.2L13 43" />
    <path d="M8.5 42L17.5 44.2" />
    {/* Right coupe */}
    <path d="M44 18L32 14L33 24C33.6 27.6 36.8 29.8 40.2 29C43.6 28.2 45.4 24.8 44.6 21.4L44 18Z" />
    <path d="M39.8 29.2L43 43" />
    <path d="M47.5 42L38.5 44.2" />
    {/* Sparkle / clink */}
    <path d="M28 7V11" />
    <path d="M23.5 9.5L25.5 12" />
    <path d="M32.5 9.5L30.5 12" />
  </svg>
);

/** Thin horizontal hairline divider with crossed botanical sprigs */
export const BotanicalHairlineDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`gsap-divider flex items-center justify-center gap-4 w-full my-8 ${className}`}
    aria-hidden="true"
  >
    <span className="gsap-divider-line origin-right h-px flex-1 bg-[#3B2328]/15" />
    <svg
      viewBox="0 0 40 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="gsap-draw w-10 h-5 text-[#9E4E58] shrink-0"
    >
      <path d="M6 16C14 13 22 9 33 4" />
      <path d="M34 16C26 13 18 9 7 4" />
      <path d="M13 13C11 10 12 7 15 8C15 11 14 12 13 13Z" />
      <path d="M27 13C29 10 28 7 25 8C25 11 26 12 27 13Z" />
    </svg>
    <span className="gsap-divider-line origin-left h-px flex-1 bg-[#3B2328]/15" />
  </div>
);

/** Minimalist timeline icons (strokeWidth="1.2") */
export const TimelineIcon: React.FC<{
  type: 'arrival' | 'ceremony' | 'toast' | 'dinner' | 'party';
  className?: string;
}> = ({ type, className = 'w-5 h-5 text-[#9E4E58]' }) => {
  switch (type) {
    case 'arrival':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`gsap-draw ${className}`}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12L15 14" />
        </svg>
      );
    case 'ceremony':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`gsap-draw ${className}`}
          aria-hidden="true"
        >
          <circle cx="9.5" cy="13" r="5" />
          <circle cx="14.5" cy="13" r="5" />
          <path d="M12 4.5L13.5 6.5L12 8.5L10.5 6.5Z" />
        </svg>
      );
    case 'toast':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`gsap-draw ${className}`}
          aria-hidden="true"
        >
          <path d="M7 4H17L16 10.5C15.6 13 13.9 14.5 12 14.5C10.1 14.5 8.4 13 8 10.5L7 4Z" />
          <path d="M12 14.5V20" />
          <path d="M8.5 20H15.5" />
        </svg>
      );
    case 'dinner':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`gsap-draw ${className}`}
          aria-hidden="true"
        >
          <circle cx="12" cy="13" r="6.5" />
          <circle cx="12" cy="13" r="3.5" />
          <path d="M4.5 5.5V18.5" />
          <path d="M19.5 5.5V18.5" />
        </svg>
      );
    case 'party':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`gsap-draw ${className}`}
          aria-hidden="true"
        >
          <path d="M9 17.5V6.5L19 4.5V15.5" />
          <circle cx="6.5" cy="17.5" r="2.5" />
          <circle cx="16.5" cy="15.5" r="2.5" />
        </svg>
      );
  }
};

/** Fine-line wax-sealed card / quill icon for WhatsApp RSVP section */
export const RsvpCardIcon: React.FC<IconProps> = ({
  className = 'w-11 h-11 text-[#9E4E58]',
  draw = true,
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={getDrawClass(draw, className)}
    aria-hidden="true"
  >
    <rect x="8" y="11" width="32" height="26" rx="2" />
    <path d="M14 19H28" />
    <path d="M14 24H24" />
    <path d="M14 29H21" />
    <circle cx="32" cy="27" r="4.5" />
    <path d="M30 31L29 36L32 34L35 36L34 31" />
  </svg>
);
