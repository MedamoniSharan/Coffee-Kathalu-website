'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Volume2, VolumeX, ArrowRight, Play, Loader2 } from 'lucide-react';
import { CAFE_INFO } from '@/data/coffeeData';

interface IntroVideoOverlayProps {
  isOpen: boolean;
  onComplete: () => void;
}

export default function IntroVideoOverlay({ isOpen, onComplete }: IntroVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false);

  const finishIntro = () => {
    if (isFading) return;
    setIsFading(true);
    setTimeout(() => {
      setIsFading(false);
      setIsVideoReady(false);
      setProgress(0);
      onComplete();
    }, 450);
  };

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }

    // Lock background scrolling while intro overlay is open
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setNeedsTapToPlay(true);
        });
      }
    }

    // Fallback auto-exit timer if video stalls on slow connections (9s max)
    const safetyTimer = setTimeout(() => {
      finishIntro();
    }, 9500);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(safetyTimer);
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

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (vid && vid.duration > 0) {
      setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
    }
  };

  const handleTapPlay = () => {
    const vid = videoRef.current;
    if (vid) {
      vid.play().then(() => setNeedsTapToPlay(false)).catch(() => finishIntro());
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#09090B] flex flex-col items-center justify-center p-4 sm:p-6 transition-opacity duration-500 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Golden Yellow Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#FACC15]/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        {/* Brand Top Header */}
        <div className="mb-4 sm:mb-6 flex flex-col items-center text-center">
          <div className="relative h-10 w-36 sm:h-12 sm:w-44 mb-2">
            <Image
              src={CAFE_INFO.logoEnglish}
              alt="Coffee Kathalu Café"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p className="font-serif text-base sm:text-xl font-bold text-[#F9FAFB] tracking-wide">
            Every Cup Has A Story
          </p>
        </div>

        {/* 16:9 Framed Cinema Video Container */}
        <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden bg-black border-2 border-[#FACC15]/45 shadow-[0_24px_70px_-12px_rgba(250,204,21,0.28)]">
          <video
            ref={videoRef}
            src="/intro-video.mp4"
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onPlaying={() => setIsVideoReady(true)}
            onEnded={finishIntro}
            onError={finishIntro}
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-contain bg-black"
          />

          {/* Subtle Branded Loader while buffering on first open */}
          {!isVideoReady && !needsTapToPlay && (
            <div className="absolute inset-0 bg-[#09090B] flex flex-col items-center justify-center gap-2.5 pointer-events-none">
              <Loader2 className="w-7 h-7 text-[#FACC15] animate-spin" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#9CA3AF]">
                Brewing Experience...
              </span>
            </div>
          )}

          {/* Tap-to-play fallback overlay if browser blocked autoplay */}
          {needsTapToPlay && (
            <button
              onClick={handleTapPlay}
              className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#FACC15] text-[#09090B] flex items-center justify-center shadow-xl">
                <Play className="w-7 h-7 ml-1 fill-current" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Tap to Play Intro
              </span>
            </button>
          )}

          {/* Bottom Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15">
            <div
              className="h-full bg-[#FACC15] transition-all duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Controls Footer */}
        <div className="w-full mt-4 sm:mt-5 flex items-center justify-between gap-3">
          <button
            onClick={handleToggleMute}
            className="px-4 py-2 rounded-full bg-[#181A20] hover:bg-[#22252D] border border-[#2E323D] text-[#F9FAFB] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-[#9CA3AF]" />
                <span>Unmute Sound</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-[#FACC15]" />
                <span>Sound On</span>
              </>
            )}
          </button>

          <button
            onClick={finishIntro}
            className="px-5 sm:px-6 py-2.5 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <span>Skip Intro</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
