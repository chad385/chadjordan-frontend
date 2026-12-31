'use client';

import { useEffect, useRef, useState } from 'react';

type FilmStatus = 'pending' | 'ready' | 'playing' | 'ended';

export default function HeroFilm({
  src,
  poster,
  label,
  width,
  height,
  durationLabel,
  caption,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  durationLabel?: string;
  caption?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<FilmStatus>('pending');
  const playLabel = durationLabel
    ? `Play film · ${durationLabel.replace(/\s*seconds?/i, 's')}`
    : 'Play film';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;

    const showReady = () => {
      if (!cancelled) setStatus((current) => (current === 'playing' ? current : 'ready'));
    };

    const tryAutoplay = () => {
      if (media.matches) {
        video.pause();
        showReady();
        return;
      }

      const playAttempt = video.play();
      if (!playAttempt) {
        showReady();
        return;
      }

      playAttempt
        .then(() => {
          if (!cancelled) setStatus('playing');
        })
        .catch(() => {
          showReady();
        });
    };

    const onMotionChange = () => {
      if (media.matches) {
        video.pause();
        if (video.ended || video.currentTime === 0) {
          setStatus(video.ended ? 'ended' : 'ready');
        } else {
          setStatus('ready');
        }
        return;
      }

      if (video.paused && video.currentTime === 0 && !video.ended) {
        tryAutoplay();
      }
    };

    tryAutoplay();
    media.addEventListener('change', onMotionChange);
    return () => {
      cancelled = true;
      media.removeEventListener('change', onMotionChange);
    };
  }, []);

  const playFromStart = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    const playAttempt = video.play();
    if (!playAttempt) {
      setStatus('playing');
      return;
    }
    playAttempt
      .then(() => setStatus('playing'))
      .catch(() => setStatus('ready'));
  };

  const showControl = status === 'ready' || status === 'ended';
  const controlLabel = status === 'ended' ? 'Replay' : playLabel;
  const controlAriaLabel = status === 'ended' ? 'Replay film' : 'Play film';

  return (
    <figure className="bg-[color:#e8e4e2]">
      <div className="relative">
        <video
          ref={videoRef}
          className="block h-auto w-full"
          muted
          playsInline
          preload="auto"
          poster={poster}
          width={width}
          height={height}
          aria-label={label}
          onPlay={() => setStatus('playing')}
          onEnded={(event) => {
            event.currentTarget.pause();
            setStatus('ended');
          }}
        >
          <source src={src} type="video/mp4" />
        </video>
        {showControl ? (
          <button
            type="button"
            className="label absolute bottom-4 left-4 z-10 min-h-11 border border-[color:var(--ink)] bg-[color:rgba(244,243,238,0.94)] px-3 py-2 text-[color:var(--ink)] hover:bg-[color:var(--ink)] hover:text-[color:var(--offwhite)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
            aria-label={controlAriaLabel}
            onClick={playFromStart}
          >
            {controlLabel}
          </button>
        ) : null}
      </div>
      {caption ? <figcaption className="label px-5 py-3 lg:px-8">{caption}</figcaption> : null}
    </figure>
  );
}
