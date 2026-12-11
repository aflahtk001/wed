import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { WEDDING_CONFIG } from '../data/weddingData';

export interface MusicPlayerHandle {
  /** Must be called synchronously inside a user click/tap handler to satisfy browser autoplay rules */
  playFromGesture: () => void;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle>((_, ref) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const clearFade = () => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  };

  const fadeVolumeTo = useCallback((target: number, onComplete?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();

    const step = target > audio.volume ? 0.04 : -0.06;
    fadeIntervalRef.current = window.setInterval(() => {
      if (!audioRef.current) {
        clearFade();
        return;
      }
      const next = audioRef.current.volume + step;
      if ((step > 0 && next >= target) || (step < 0 && next <= target)) {
        audioRef.current.volume = target;
        clearFade();
        onComplete?.();
      } else {
        audioRef.current.volume = Math.max(0, Math.min(1, next));
      }
    }, 45);
  }, []);

  const startPlayback = useCallback(
    (respectUserPause: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (respectUserPause && userPausedRef.current) return;
      if (!audio.paused) {
        setIsPlaying(true);
        return;
      }

      audio.volume = 0.05;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            fadeVolumeTo(0.55);
          })
          .catch(() => {
            // Browser blocked pre-interaction autoplay; will start on envelope click
            setIsPlaying(false);
          });
      }
    },
    [fadeVolumeTo]
  );

  useImperativeHandle(
    ref,
    () => ({
      playFromGesture: () => {
        if (userPausedRef.current) return;
        startPlayback(true);
      },
    }),
    [startPlayback]
  );

  // Attempt subtle autoplay on load if the browser permits it
  useEffect(() => {
    startPlayback(true);
    return () => {
      clearFade();
    };
  }, [startPlayback]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && !audio.paused) {
      userPausedRef.current = true;
      fadeVolumeTo(0, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      userPausedRef.current = false;
      startPlayback(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={WEDDING_CONFIG.musicSrc}
        loop
        preload="auto"
        aria-hidden="true"
      />

      {/* Floating Pause/Play toggle pinned at bottom-right inside the 430px column */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 flex justify-end pointer-events-none z-45">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isPlaying}
          className="pointer-events-auto min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-full bg-[#F7F4EF]/88 backdrop-blur-md border border-[#2C2B29]/15 text-[#2C2B29] shadow-sm hover:bg-[#F7F4EF] transition-colors flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E8264]"
        >
          {/* Fine-line musical note / pause indicator */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 text-[#7E8264] shrink-0"
            aria-hidden="true"
          >
            <path d="M9 17.5V6.5L19 4.5V15.5" />
            <circle cx="6.5" cy="17.5" r="2.2" />
            <circle cx="16.5" cy="15.5" r="2.2" />
            {!isPlaying && <path d="M4 4L20 20" className="text-[#6E6A63]" />}
          </svg>

          <span className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-[#2C2B29]">
            {isPlaying ? 'PAUSE' : 'MUSIC'}
          </span>

          {/* Subtle equalizer bars when playing */}
          <span aria-hidden="true" className="flex items-end gap-[2px] h-3 w-3 justify-center">
            <span
              className={`w-[1.5px] rounded-full bg-[#7E8264] transition-all duration-300 ${
                isPlaying ? 'h-3 animate-pulse' : 'h-1 opacity-45'
              }`}
            />
            <span
              className={`w-[1.5px] rounded-full bg-[#7E8264] transition-all duration-300 ${
                isPlaying ? 'h-2 animate-pulse [animation-delay:150ms]' : 'h-1 opacity-45'
              }`}
            />
            <span
              className={`w-[1.5px] rounded-full bg-[#7E8264] transition-all duration-300 ${
                isPlaying ? 'h-2.5 animate-pulse [animation-delay:300ms]' : 'h-1 opacity-45'
              }`}
            />
          </span>
        </button>
      </div>
    </>
  );
});

MusicPlayer.displayName = 'MusicPlayer';
