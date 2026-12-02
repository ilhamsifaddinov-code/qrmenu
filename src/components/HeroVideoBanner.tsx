import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface HeroVideoBannerProps {
  lang: Language;
  onScrollToMenu: () => void;
}

export const HeroVideoBanner: React.FC<HeroVideoBannerProps> = ({
  lang,
  onScrollToMenu,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const t = translations[lang] || translations.qr;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted flag is explicitly applied for iOS Safari & Android autoplay
    video.defaultMuted = true;
    video.muted = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (video.paused || !isPlaying) {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      }
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label={t.heroTitle || 'Cake Bumer'}
      className="relative w-full aspect-[16/10] max-h-[220px] sm:max-h-[260px] md:max-h-[280px] rounded-2xl overflow-hidden border border-[#EAE0D4] shadow-[0_6px_22px_rgba(46,30,23,0.10)] bg-gradient-to-br from-[#2E1E17] via-[#593727] to-[#A9563C]"
    >
      {/* Background Video with mobile autoplay attributes & poster fallback */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          src="/hero-video.mp4"
          poster="/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setVideoFailed(true);
            setIsPlaying(false);
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <img
          src="/hero-poster.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
      )}

      {/* Subtle warm decorative glow when media is loading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#C0684C]/25 blur-2xl"
      />

      {/* Warm espresso-to-transparent scrim for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2E1E17]/90 via-[#2E1E17]/35 to-[#2E1E17]/15"
      />

      {/* Top-right Pause / Play Button */}
      {!videoFailed && (
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? t.heroPauseVideo : t.heroPlayVideo}
          aria-pressed={!isPlaying}
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-20 w-9 h-9 rounded-full bg-[#2E1E17]/45 hover:bg-[#2E1E17]/70 backdrop-blur-md border border-[#FAF5EF]/25 text-[#FAF5EF] flex items-center justify-center transition active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF5EF]"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
          )}
        </button>
      )}

      {/* Bottom Headline & Smooth Scroll Menu CTA */}
      <div className="relative z-10 h-full flex items-end justify-between gap-3 px-3.5 sm:px-5 pb-3.5 sm:pb-4 pt-10">
        <div className="min-w-0">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F5C6AA] mb-0.5 drop-shadow-xs">
            CAKE BUMER
          </p>
          <h2 className="font-serif font-bold text-[#FAF5EF] text-base sm:text-xl md:text-2xl leading-tight drop-shadow-xs line-clamp-2">
            {t.heroTitle}
          </h2>
          <p className="hidden sm:block text-xs text-[#F1EAE0]/90 mt-1 truncate">
            {t.heroSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onScrollToMenu}
          className="shrink-0 inline-flex items-center gap-1.5 bg-[#C0684C] hover:bg-[#A9563C] active:scale-95 text-white font-semibold text-xs sm:text-sm px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-md border border-[#FAF5EF]/20 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF5EF]"
        >
          <span>{t.heroMenuBtn}</span>
          <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
