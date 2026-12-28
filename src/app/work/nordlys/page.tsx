import type { Metadata } from 'next';
import CaseIntro from '@/components/work/CaseIntro';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import FilmStage from '@/components/media/FilmStage';
import { NORDLYS_FILM, NORDLYS_STILLS, getProject } from '@/lib/work';

const project = getProject('nordlys')!;

export const metadata: Metadata = {
  title: 'NORDLYS',
  description: 'Independent commercial spec campaign. The parka built for the end of the map.',
  alternates: { canonical: '/work/nordlys' },
};

export default function NordlysPage() {
  const landscape = NORDLYS_STILLS.find((still) => still.role === 'landscape')!;
  const portraits = NORDLYS_STILLS.filter((still) => still.role !== 'landscape');

  return (
    <main>
      <CaseIntro project={project}>
        <p className="mt-6 pill">Independent spec campaign</p>
        <p className="mt-6 max-w-[40ch] text-[1.35rem] leading-snug font-medium">
          The parka built for the end of the map.
        </p>
      </CaseIntro>

      <CaseSection kicker="The film" title="A vertical commercial, presented in its true 9:16 frame.">
        <div className="film-stage px-6 py-10 md:py-14">
          <FilmStage
            film={NORDLYS_FILM}
            onDark
            caption="NORDLYS — 32-second vertical film. User-controlled playback. The portrait frame is preserved."
          />
        </div>
      </CaseSection>

      <CaseSection kicker="Direction" title="Still imagery and motion, held in one world." tone="stone">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            NORDLYS is an independent spec campaign. It is not commissioned brand work. The proposition is technical
            outerwear in severe, Arctic-inspired conditions: restrained palette, fabric detail, isolation, weather.
          </p>
          <p>
            The stills were developed as a consistent world, then carried into a 32-second vertical film. Four frames
            keep the film’s deliberate motion blur, so the still sequence and the moving image share a rhythm.
          </p>
        </div>
      </CaseSection>

      <section className="px-6 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <p className="label">Selected stills</p>
          <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-medium tracking-tight">
            Sixteen curated frames.
          </h2>
          <figure className="mt-10">
            <div className="overflow-hidden bg-[color:var(--charcoal)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={landscape.src} alt={landscape.alt} className="w-full h-auto" />
            </div>
            <figcaption className="mt-3 text-sm text-[color:var(--text-muted)]">{landscape.caption}</figcaption>
          </figure>
          <div className="mt-8 grid gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {portraits.map((still) => (
              <figure key={still.src}>
                <div className="overflow-hidden bg-[color:var(--charcoal)] aspect-[9/16]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={still.src} alt={still.alt} className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-2 text-sm text-[color:var(--text-muted)]">
                  {still.caption}
                  {still.role === 'motion' ? ' · kinetic texture' : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CaseSection kicker="Relevance" title="Commercial art direction, clearly labeled as spec." tone="stone">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          The project shows product storytelling, visual consistency, and cinematic execution under a defined campaign
          line. It is independent work, made to demonstrate method rather than to imply a client commission.
        </p>
      </CaseSection>

      <RelatedWork slug="nordlys" />
    </main>
  );
}
