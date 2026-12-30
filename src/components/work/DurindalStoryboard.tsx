import {
  DURINDAL_BOARD_SHOTS,
  boardShotLabel,
  pictureDescription,
} from '@/lib/durindal-storyboard';

export default function DurindalStoryboard() {
  return (
    <section
      id="manifesto"
      className="band-dark scroll-mt-24 border-b border-[color:var(--hairline-dark)] px-5 py-14 md:py-16"
    >
      <div className="mx-auto min-w-0 max-w-[1440px]">
        <p className="label">Manifesto</p>
        <h2 className="display mt-3 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)] text-[color:var(--offwhite)] [text-wrap:balance]">
          The Manifesto, shot by shot
        </h2>
        <p className="mt-6 max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
          I wrote and directed a second, 90-second film that makes the case for MOSAIC through words on screen. These
          19 frames show how I planned it, with the on-screen text, picture and sound for each shot.
        </p>

        <div className="mt-10 grid gap-px bg-[color:var(--hairline-dark)] md:grid-cols-2 lg:grid-cols-3">
          {DURINDAL_BOARD_SHOTS.map((shot) => (
            <article key={shot.shot} className="flex min-w-0 flex-col bg-[color:var(--ink)]">
              <div className="bg-[color:var(--charcoal)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/media/durindal/storyboard/${shot.file}`}
                  alt={pictureDescription(shot.picture)}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 border-t border-[color:var(--hairline-dark)] p-4 md:p-5">
                <p className="label">{boardShotLabel(shot)}</p>
                <div>
                  <p className="label">Super</p>
                  <p className="mt-2 whitespace-pre-line text-[1.08rem] leading-snug text-[color:var(--offwhite)]">
                    {shot.super}
                  </p>
                </div>
                <dl className="mt-auto space-y-2 pt-1">
                  <div>
                    <dt className="label">Pic</dt>
                    <dd className="mt-1 text-[0.82rem] leading-relaxed text-[color:rgba(244,243,238,0.62)]">
                      {pictureDescription(shot.picture)}
                    </dd>
                  </div>
                  <div>
                    <dt className="label">Sfx</dt>
                    <dd className="mt-1 text-[0.82rem] leading-relaxed text-[color:rgba(244,243,238,0.62)]">
                      {shot.sound}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border border-[color:var(--hairline-dark)] px-5 py-8 md:px-8 md:py-10">
          <p className="label">Script</p>
          <h3 className="display mt-3 max-w-[18ch] text-[clamp(1.8rem,3.4vw,2.8rem)] text-[color:var(--offwhite)]">
            The full script
          </h3>
          <div className="mt-8 max-w-[46ch] space-y-5">
            {DURINDAL_BOARD_SHOTS.map((shot) => (
              <p
                key={`script-${shot.shot}`}
                className="whitespace-pre-line text-[1.12rem] leading-relaxed text-[color:var(--offwhite)]"
              >
                {shot.super}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
