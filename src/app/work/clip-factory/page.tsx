import type { Metadata } from 'next';
import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import FilmStage from '@/components/media/FilmStage';
import { CLIP_FACTORY_STAGES, MOSAIC_FILM, OBSERVER_FILM, getProject } from '@/lib/work';

const project = getProject('clip-factory')!;

export const metadata: Metadata = {
  title: 'Clip Factory',
  description: project.summary,
  alternates: { canonical: '/work/clip-factory' },
};

export default function ClipFactoryPage() {
  return (
    <main>
      <CaseIntro project={project}>
        <p className="mt-8 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Durindal, MOSAIC, and The Observer v8 are the pilot run of this workflow. They are evidence of the system,
          not a one-off client artifact presented in isolation.
        </p>
      </CaseIntro>

      <CaseSection kicker="The challenge" title="AI film production needs a controlled path from still to cut.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            A library of strong stills is not a film. Motion has to be planned, approved, generated, reviewed, and
            assembled without losing the brand world that made the stills useful.
          </p>
          <p>
            Clip Factory is that path. Each stage has a job. Nothing is generated until a shot plan is approved.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="Pilot cut" title="The Observer v8" tone="stone">
        <FilmStage
          film={OBSERVER_FILM}
          caption="The Observer v8 — 29-second pilot cut assembled in Clip Factory for Durindal and MOSAIC."
        />
      </CaseSection>

      <section className="px-6 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <p className="label">Seven-stage methodology</p>
          <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-medium tracking-tight">
            From library to assembled film.
          </h2>
          <ol className="mt-12 space-y-16">
            {CLIP_FACTORY_STAGES.map((stage) => (
              <li key={stage.n} className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                <div>
                  <p className="label">{stage.n}</p>
                  <h3 className="mt-3 text-2xl font-medium">{stage.title}</h3>
                  <p className="mt-4 text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">{stage.body}</p>
                </div>
                <figure>
                  <div className="overflow-hidden bg-[color:var(--charcoal)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={stage.image.src} alt={stage.image.alt} className="w-full h-auto" />
                  </div>
                  <figcaption className="mt-3 text-sm text-[color:var(--text-muted)]">{stage.image.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CaseSection kicker="Related film" title="MOSAIC, from the same pilot world." tone="stone">
        <FilmStage
          film={MOSAIC_FILM}
          caption="MOSAIC — 32-second film for Durindal. Presented here as part of the Clip Factory pilot, and in full on the Durindal case study."
        />
        <p className="mt-6">
          <Link href="/work/durindal#spot" className="site-link">
            Open MOSAIC on the Durindal case study
          </Link>
        </p>
      </CaseSection>

      <CaseSection kicker="Outcome" title="A repeatable production method, proven on one complete pilot.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            The pilot shows that AI-enabled film can be directed: library, assessment, plan, approval, take, review,
            assembly. The Observer v8 is the cut that came out of that sequence.
          </p>
          <p>
            Clip Factory is presented as a workflow. Durindal remains the brand and communication case; this page is
            the production system behind the moving image.
          </p>
        </div>
      </CaseSection>

      <RelatedWork slug="clip-factory" />
    </main>
  );
}
