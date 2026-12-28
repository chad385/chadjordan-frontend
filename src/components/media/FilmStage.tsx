import type { FilmAsset } from '@/lib/work';

type FilmStageProps = {
  film: FilmAsset;
  caption?: string;
  id?: string;
  onDark?: boolean;
};

export default function FilmStage({ film, caption, id, onDark = false }: FilmStageProps) {
  const portrait = film.aspect === 'portrait';

  return (
    <figure id={id} className={id ? 'scroll-mt-24' : undefined}>
      <div
        className={`film-stage ${portrait ? 'mx-auto w-full max-w-[420px]' : 'w-full'}`}
        style={{ aspectRatio: portrait ? '9 / 16' : '16 / 9' }}
      >
        <video
          className="h-full w-full object-contain bg-[color:var(--charcoal)]"
          controls
          playsInline
          preload="metadata"
          poster={film.poster}
          aria-label={film.label}
        >
          <source src={film.src} type="video/mp4" />
        </video>
      </div>
      <figcaption className={`mt-3 text-sm ${onDark ? 'text-white/75' : 'text-[color:var(--text-muted)]'}`}>
        {caption ?? `${film.label} · ${film.durationLabel}`}
      </figcaption>
    </figure>
  );
}
