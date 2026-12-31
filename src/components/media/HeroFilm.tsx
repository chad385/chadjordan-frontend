'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroFilm({
  src,
  poster,
  label,
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowMotion(!media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !allowMotion) return;
    video.play().catch(() => {
      // Autoplay can be blocked; the poster remains visible.
    });
  }, [allowMotion]);

  if (!allowMotion) {
    return (
      <figure className="bg-[color:#e8e4e2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt={label} width={width} height={height} className="block h-auto w-full" />
      </figure>
    );
  }

  return (
    <figure className="bg-[color:#e8e4e2]">
      <video
        ref={videoRef}
        className="block h-auto w-full"
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={poster}
        aria-label={label}
        onEnded={(event) => {
          event.currentTarget.pause();
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
    </figure>
  );
}
