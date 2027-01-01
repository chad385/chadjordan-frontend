'use client';

import { useEffect, useRef, useState } from 'react';

type FilmStatus = 'pending' | 'ready' | 'playing' | 'ended';

export default function HeroFilm({
  src,
  poster,
  label,
  width,
  height,
  caption,
  returnToPoster = false,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  caption?: string;
  returnToPoster?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<FilmStatus>('pending');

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
  const controlLabel = status === 'ended' ? 'Replay' : 'Play film';
  const controlAriaLabel = status === 'ended' ? 'Replay film' : 'Play film';
  const showPosterOverlay = returnToPoster && status !== 'playing';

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
        {returnToPoster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            width={width}
            height={height}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity ${
              showPosterOverlay ? 'opacity-100 duration-[400ms]' : 'opacity-0 duration-0'
            }`}
          />
        ) : null}
      </div>
      {caption || showControl ? (
        <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-2 lg:px-8">
          {showControl ? (
            <button
              type="button"
              className="label inline-flex min-h-11 min-w-11 items-center border border-[color:var(--ink)] bg-transparent px-3 text-[color:var(--ink)] hover:bg-[color:var(--ink)] hover:text-[color:var(--offwhite)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
              aria-label={controlAriaLabel}
              onClick={playFromStart}
            >
              {controlLabel}
            </button>
          ) : null}
          {caption ? <span className="label">{caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
