'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowRight, Play } from 'lucide-react';

interface IntroVideoOverlayProps {
  isOpen: boolean;
  onComplete: () => void;
}

export default function IntroVideoOverlay({ isOpen, onComplete }: IntroVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFadingRef = useRef(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false);

  const finishIntro = () => {
    if (isFadingRef.current) return;
    isFadingRef.current = true;
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    setIsFading(true);
    setTimeout(() => {
      isFadingRef.current = false;
      setIsFading(false);
      setIsVideoReady(false);
      onComplete();
    }, 400);
  };

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      if (finishTimerRef.current) {
        clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
      return;
    }

    isFadingRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.playbackRate = 2.3;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setNeedsTapToPlay(true);
        });
      }
    }

    // Guarantees intro closes within ~2.6-3s total
    const safetyTimer = setTimeout(() => {
      finishIntro();
    }, 3000);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(safetyTimer);
      if (finishTimerRef.current) {
        clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleToggleMute = () => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTapPlay = () => {
    const vid = videoRef.current;
    if (vid) {
      vid.playbackRate = 2.3;
      vid.play().then(() => setNeedsTapToPlay(false)).catch(() => finishIntro());
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden transition-all duration-400 ease-out ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle Luxury Gold Ambient Spotlight Behind Logo Animation */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] max-w-[680px] h-[340px] bg-[#FACC15]/10 rounded-full blur-[130px] pointer-events-none animate-glow" />

      {/* Top Subtle Brand Coordinate & Minimal Controls */}
      <div className="absolute top-5 sm:top-7 left-5 right-5 sm:left-8 sm:right-8 z-20 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#9CA3AF] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15]" />
          <span>Warangal • Est. Café</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 flex items-center justify-center text-[#D1D5DB] hover:text-[#FACC15] transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#FACC15]" />}
          </button>

          <button
            onClick={finishIntro}
            className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-[#FACC15] border border-white/15 hover:border-[#FACC15] text-[#F9FAFB] hover:text-[#09090B] text-[11px] font-semibold tracking-widest uppercase flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
          >
            <span>Enter</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Seamless Full-Stage Video Canvas (Zero Box, Zero Borders — Melts Into Pure Black) */}
      <div className="relative z-10 w-full max-w-5xl px-2 sm:px-6 flex items-center justify-center">
        <div
          className={`relative w-full aspect-video transition-opacity duration-700 ${
            isVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <video
            ref={videoRef}
            src="/intro-video.mp4"
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onPlaying={() => {
              setIsVideoReady(true);
              if (videoRef.current) videoRef.current.playbackRate = 2.3;
              if (!finishTimerRef.current) {
                finishTimerRef.current = setTimeout(() => {
                  finishIntro();
                }, 2400);
              }
            }}
            onEnded={finishIntro}
            onError={finishIntro}
            className="w-full h-full object-contain mix-blend-lighten select-none pointer-events-none"
          />
          {/* Edge vignette mask so any rectangular edge disappears completely into pure black */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 58%, #000000 98%)',
            }}
          />
        </div>

        {/* Minimal pulsing golden line loader before first keyframe */}
        {!isVideoReady && !needsTapToPlay && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none">
            <div className="w-12 h-[2px] bg-[#FACC15]/30 overflow-hidden rounded-full">
              <div className="w-1/2 h-full bg-[#FACC15] animate-pulse rounded-full" />
            </div>
          </div>
        )}

        {/* Minimalist Play trigger if browser strict autoplay pauses it */}
        {needsTapToPlay && (
          <button
            onClick={handleTapPlay}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full border border-[#FACC15]/60 bg-[#FACC15]/10 text-[#FACC15] flex items-center justify-center hover:bg-[#FACC15] hover:text-black transition-all">
              <Play className="w-5 h-5 ml-0.5 fill-current" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D1D5DB]">
              Begin Experience
            </span>
          </button>
        )}
      </div>

      {/* Subtle Cinematic Bottom Signature */}
      <div className="absolute bottom-7 sm:bottom-9 left-4 right-4 z-20 flex flex-col items-center text-center pointer-events-none">
        <div className="w-10 h-[1px] bg-[#FACC15]/50 mb-3" />
        <p className="font-serif text-sm sm:text-base tracking-[0.22em] uppercase text-[#E5E7EB]/90">
          Every Cup Has A Story
        </p>
        <p className="font-telugu text-xs sm:text-sm text-[#FACC15]/85 mt-1">
          ప్రతి కప్పుది ఓ కథే...
        </p>
      </div>
    </div>
  );
}
