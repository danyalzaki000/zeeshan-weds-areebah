import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const LOOP_START_SECONDS = 0;
const LOOP_END_SECONDS = 65; // 1:05

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const userMutedRef = useRef(false);

  const tryPlay = useCallback(async (): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return false;
    try {
      audio.muted = false;
      audio.volume = 0.55;
      if (audio.currentTime >= LOOP_END_SECONDS) {
        audio.currentTime = LOOP_START_SECONDS;
      }
      await audio.play();
      setIsPlaying(true);
      setIsMuted(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;
    audio.muted = false;

    const handleTimeUpdate = () => {
      if (audio.currentTime >= LOOP_END_SECONDS) {
        audio.currentTime = LOOP_START_SECONDS;
        if (!audio.paused && !userMutedRef.current) {
          audio.play().catch(() => {});
        }
      }
    };

    const handleEnded = () => {
      if (userMutedRef.current) return;
      audio.currentTime = LOOP_START_SECONDS;
      audio.play().catch(() => {});
    };

    const handleCanPlay = () => {
      if (!userMutedRef.current && audio.paused) {
        tryPlay();
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('canplaythrough', handleCanPlay);

    // Attempt unmuted autoplay immediately on load
    tryPlay();

    // Keep gesture listeners attached until playback actually starts (handles iOS Safari touchend/click)
    const handleGesture = async () => {
      if (userMutedRef.current) return;
      if (!audio.paused) {
        cleanupGestures();
        return;
      }
      const started = await tryPlay();
      if (started) {
        cleanupGestures();
      }
    };

    const cleanupGestures = () => {
      window.removeEventListener('click', handleGesture, true);
      window.removeEventListener('touchend', handleGesture, true);
      window.removeEventListener('pointerdown', handleGesture, true);
      window.removeEventListener('keydown', handleGesture, true);
    };

    window.addEventListener('click', handleGesture, true);
    window.addEventListener('touchend', handleGesture, true);
    window.addEventListener('pointerdown', handleGesture, true);
    window.addEventListener('keydown', handleGesture, true);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('canplaythrough', handleCanPlay);
      cleanupGestures();
    };
  }, [tryPlay]);

  const toggleAudio = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && !isMuted) {
      userMutedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      setIsMuted(true);
    } else {
      userMutedRef.current = false;
      setIsMuted(false);
      await tryPlay();
    }
  };

  const showActive = !isMuted;

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/wedding-instrumental.mp3"
        preload="auto"
        autoPlay
        playsInline
      />
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={showActive ? 'Mute background music' : 'Play background music'}
        title={showActive ? 'Mute music' : 'Play music'}
        className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#b89a61]/65 bg-[#fffaf4]/90 backdrop-blur-sm text-[#762b3c] shadow-[0_4px_14px_rgba(90,41,53,0.12)] hover:border-[#b89a61] hover:bg-[#fffaf4] transition-all cursor-pointer"
      >
        {showActive ? (
          <Volume2 className="w-4 h-4 text-[#762b3c]" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#95636b]" aria-hidden="true" />
        )}
        <span className="hidden sm:inline font-display text-[9.5px] uppercase tracking-[0.16em]">
          {showActive ? 'Music On' : 'Music Off'}
        </span>
      </button>
    </>
  );
};
