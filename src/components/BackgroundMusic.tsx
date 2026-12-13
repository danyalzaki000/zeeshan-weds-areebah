import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const LOOP_START_SECONDS = 0;
const LOOP_END_SECONDS = 65; // 1:05

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userMutedRef = useRef(false);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;
    try {
      if (audio.currentTime >= LOOP_END_SECONDS) {
        audio.currentTime = LOOP_START_SECONDS;
      }
      await audio.play();
      setIsPlaying(true);
    } catch {
      // Autoplay blocked until first user gesture
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;

    const handleTimeUpdate = () => {
      if (audio.currentTime >= LOOP_END_SECONDS) {
        audio.currentTime = LOOP_START_SECONDS;
        if (!audio.paused) {
          audio.play().catch(() => {});
        }
      }
    };

    const handleEnded = () => {
      audio.currentTime = LOOP_START_SECONDS;
      audio.play().catch(() => {});
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    // Attempt autoplay immediately
    tryPlay();

    // Fallback: start on first user gesture (e.g. tapping the envelope)
    const handleFirstGesture = () => {
      if (!userMutedRef.current && audio.paused) {
        tryPlay();
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [tryPlay]);

  const toggleAudio = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userMutedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      await tryPlay();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/wedding-instrumental.mp3"
        preload="auto"
      />
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute music' : 'Play music'}
        className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#b89a61]/65 bg-[#fffaf4]/90 backdrop-blur-sm text-[#762b3c] shadow-[0_4px_14px_rgba(90,41,53,0.12)] hover:border-[#b89a61] hover:bg-[#fffaf4] transition-all cursor-pointer"
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-[#762b3c]" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#95636b]" aria-hidden="true" />
        )}
        <span className="hidden sm:inline font-display text-[9.5px] uppercase tracking-[0.16em]">
          {isPlaying ? 'Music On' : 'Music Off'}
        </span>
      </button>
    </>
  );
};
