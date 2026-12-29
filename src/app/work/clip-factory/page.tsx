import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import WhatThisShows from '@/components/work/WhatThisShows';
import CaseClose from '@/components/work/CaseClose';
import PipelineBar from '@/components/work/PipelineBar';
import FilmStage from '@/components/media/FilmStage';
import UiFrame from '@/components/media/UiFrame';
import { CLIP_FACTORY_INTERFACE, CLIP_FACTORY_STAGES, MOSAIC_FILM, OBSERVER_FILM, getProject } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { creativeWorkJsonLd } from '@/lib/schema/json-ld';

const project = getProject('clip-factory')!;

export const metadata = publicPageMetadata({
  title: 'Clip Factory',
  description:
    'Clip Factory: an independent AI film workflow. System designer and director of the pilot run. A controlled path from still library to assembled cut.',
  path: '/work/clip-factory',
  image: project.leadImage,
  imageAlt: project.leadAlt,
});

export default function ClipFactoryPage() {
  return (
    <main>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <CaseIntro
        project={project}
        visual={
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.leadImage} alt={project.leadAlt} className="absolute inset-0 h-full w-full object-cover" />
          </>
        }
      >
        <p className="mt-6 pill">Independent workflow</p>
        <p className="mt-6 max-w-[52ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">
          Clip Factory is an independent production system. Durindal, MOSAIC, and The Observer v8 are the pilot run
          used to prove the workflow.
        </p>
      </CaseIntro>

      <WhatThisShows project={project} />

      <CaseSection kicker="The challenge" title="AI film production needs a controlled path from still to cut.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            A library of strong stills is not a film. Motion has to be planned, approved, generated, reviewed, and
            assembled without losing the brand world that made the stills useful.
          </p>
          <p>
            Clip Factory is that path. Each stage has a job. The Durindal pilot opened with 52 stills. Nothing was
            generated until a shot plan was approved and the live cost was confirmed. My role was system designer and
            director of the pilot run.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="Pilot cut" title="The Observer v8" tone="dark">
        <FilmStage
          film={OBSERVER_FILM}
          onDark
          caption="The Observer v8 — 29-second pilot cut assembled in Clip Factory for Durindal and MOSAIC."
        />
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto min-w-0 max-w-[1440px]">
          <p className="label">Seven-stage methodology</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,5vw,4rem)]">From library to assembled film.</h2>
          <div className="mt-8">
            <PipelineBar />
          </div>
          <ol className="mt-12">
            {CLIP_FACTORY_STAGES.map((stage) => (
              <li
                key={stage.n}
                className="grid min-w-0 gap-8 border-t border-[color:var(--hairline-light)] py-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start"
              >
                <div>
                  <p className="index-num text-[4.2rem]">{stage.n}</p>
                  <h3 className="display mt-3 text-[2.4rem]">{stage.title}</h3>
                  <p className="mt-4 max-w-[42ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">{stage.body}</p>
                </div>
                <UiFrame src={stage.image.src} alt={stage.image.alt} caption={stage.image.caption} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CaseSection kicker="Interface" title="The working product, shown at native ratio.">
        <p className="mb-8 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          These screens are the real Clip Factory interface. The Library holds the stills as source material. Two
          directions records the editorial rationale before a direction is built. They sit alongside the seven-stage
          method above.
        </p>
        <div className="grid gap-8">
          {CLIP_FACTORY_INTERFACE.map((frame) => (
            <UiFrame key={frame.src} src={frame.src} alt={frame.alt} caption={frame.caption} />
          ))}
        </div>
      </CaseSection>

      <CaseSection kicker="Related film" title="MOSAIC, from the same pilot world." tone="dark">
        <FilmStage
          film={MOSAIC_FILM}
          onDark
          caption="MOSAIC — 32-second film for Durindal. Presented here as part of the Clip Factory pilot, and in full on the Durindal case study."
        />
        <p className="mt-6">
          <Link href="/work/durindal#spot" className="site-link-on-dark">
            Open MOSAIC on the Durindal case study ↗
          </Link>
        </p>
      </CaseSection>

      <CaseSection kicker="Outcome" title="A repeatable production method, proven on one complete pilot.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Library, assessment, plan, approval, take, review, assembly. The Observer v8 is the 29-second cut that came
            out of that sequence. MOSAIC is the 32-second film from the same pilot world.
          </p>
          <p>
            This page is the production system. Durindal remains the client brand and communication case.
          </p>
        </div>
      </CaseSection>

      <CasePager slug="clip-factory" />
      <RelatedWork slug="clip-factory" />
      <CaseClose note="A creative team can run this path: 52 stills in, a shot plan and cost approval before any take, The Observer v8 out. Control stays with the director." />
    </main>
  );
}
