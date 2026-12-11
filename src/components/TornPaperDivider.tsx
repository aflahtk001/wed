import React from 'react';

interface TornPaperDividerProps {
  fill?: string;
  position?: 'top' | 'bottom';
  variant?: 1 | 2 | 3;
  className?: string;
}

const TORN_PATHS: Record<1 | 2 | 3, string> = {
  1: 'M0,40 L0,22 L12,24 L24,17 L37,22 L49,14 L63,21 L76,12 L91,19 L104,11 L118,20 L132,14 L147,23 L161,15 L176,21 L190,12 L205,20 L219,14 L234,22 L248,13 L263,20 L277,15 L292,23 L306,12 L321,19 L335,13 L350,21 L364,15 L379,22 L393,14 L408,20 L420,16 L430,21 L430,40 Z',
  2: 'M0,40 L0,18 L15,23 L29,14 L44,20 L58,12 L73,22 L87,15 L102,24 L117,13 L131,20 L146,12 L160,21 L175,15 L189,23 L204,14 L218,21 L233,12 L247,20 L262,15 L276,22 L291,13 L305,21 L320,14 L334,22 L349,15 L363,20 L378,12 L392,21 L407,15 L420,22 L430,18 L430,40 Z',
  3: 'M0,40 L0,21 L14,15 L28,22 L42,13 L56,20 L71,14 L85,22 L99,13 L114,21 L128,15 L143,23 L157,14 L172,21 L186,12 L201,19 L215,14 L230,22 L244,13 L259,20 L273,15 L288,23 L302,14 L317,21 L331,12 L346,19 L360,15 L375,22 L389,14 L404,21 L418,16 L430,22 L430,40 Z',
};

const TORN_EDGE_LINE_PATHS: Record<1 | 2 | 3, string> = {
  1: 'M0,22 L12,24 L24,17 L37,22 L49,14 L63,21 L76,12 L91,19 L104,11 L118,20 L132,14 L147,23 L161,15 L176,21 L190,12 L205,20 L219,14 L234,22 L248,13 L263,20 L277,15 L292,23 L306,12 L321,19 L335,13 L350,21 L364,15 L379,22 L393,14 L408,20 L420,16 L430,21',
  2: 'M0,18 L15,23 L29,14 L44,20 L58,12 L73,22 L87,15 L102,24 L117,13 L131,20 L146,12 L160,21 L175,15 L189,23 L204,14 L218,21 L233,12 L247,20 L262,15 L276,22 L291,13 L305,21 L320,14 L334,22 L349,15 L363,20 L378,12 L392,21 L407,15 L420,22 L430,18',
  3: 'M0,21 L14,15 L28,22 L42,13 L56,20 L71,14 L85,22 L99,13 L114,21 L128,15 L143,23 L157,14 L172,21 L186,12 L201,19 L215,14 L230,22 L244,13 L259,20 L273,15 L288,23 L302,14 L317,21 L331,12 L346,19 L360,15 L375,22 L389,14 L404,21 L418,16 L430,22',
};

/**
 * Reusable deckle / torn-paper edge divider for transitioning between
 * photography and paper sections without hard horizontal cuts.
 */
export const TornPaperDivider: React.FC<TornPaperDividerProps> = ({
  fill = '#F7F4EF',
  position = 'bottom',
  variant = 1,
  className = '',
}) => {
  const isTop = position === 'top';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${
        isTop ? 'rotate-180 -mb-px' : '-mt-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 430 40"
        preserveAspectRatio="none"
        className="block w-full h-7 sm:h-8 drop-shadow-[0_-1px_2px_rgba(44,43,41,0.08)]"
      >
        {/* Subtle deckle paper fiber shadow just behind the tear */}
        <path
          d={TORN_EDGE_LINE_PATHS[variant]}
          fill="none"
          stroke="rgba(44, 43, 41, 0.14)"
          strokeWidth="1.5"
          transform="translate(0, -1)"
        />
        <path d={TORN_PATHS[variant]} fill={fill} />
      </svg>
    </div>
  );
};
