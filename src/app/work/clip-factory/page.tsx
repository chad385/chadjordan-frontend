import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CaseApproach from '@/components/work/CaseApproach';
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
    "Clip Factory is Chad Jordan's independent tool for turning still images into short AI films. He designed it and directed the first film made with it, for Durindal.",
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
        <p className="mt-6 pill">Independent tool</p>
        <p className="mt-6 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">
          I developed Clip Factory independently. Durindal is an intelligence and investigations firm, and MOSAIC is
          Durindal&apos;s software; both films on this page were made for them.
        </p>
      </CaseIntro>

      <CaseApproach project={project} />

      <CaseSection kicker="The challenge" title="A pile of good pictures still needs a director">
        <div className="max-w-[66ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            When I have a collection of still images I like, turning them into a film raises a lot of new questions. I
            need to decide which images to animate, how the camera should move, which results are worth keeping and
            how everything fits together in the edit.
          </p>
          <p>
            Clip Factory takes me through those questions in seven steps. On the Durindal project, I didn&apos;t
            generate a single clip until I had approved the shot plan and seen what that shot would cost.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="The first film" title="The Observer v8" tone="dark">
        <FilmStage
          film={OBSERVER_FILM}
          onDark
          caption="The Observer, version 8: a 29-second film for Durindal, edited in Clip Factory."
        />
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto min-w-0 max-w-[1440px]">
          <p className="label">The seven steps</p>
          <h2 className="display mt-3 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
            How a still picture becomes a film
          </h2>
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
                  <p className="mt-4 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">{stage.body}</p>
                </div>
                <UiFrame src={stage.image.src} alt={stage.image.alt} caption={stage.image.caption} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CaseSection kicker="Interface" title="Inside the working tool">
        <p className="mb-8 max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          These screenshots are from my later project, If I Could. The first shows the library where I keep the still
          images, and the second shows two possible ways to tell the story, which I compare before making the film.
        </p>
        <div className="grid gap-8">
          {CLIP_FACTORY_INTERFACE.map((frame) => (
            <UiFrame key={frame.src} src={frame.src} alt={frame.alt} caption={frame.caption} />
          ))}
        </div>
      </CaseSection>

      <CaseSection kicker="Another film for Durindal" title="MOSAIC, in the same visual world" tone="dark">
        <FilmStage
          film={MOSAIC_FILM}
          onDark
          caption="MOSAIC, a 32-second film introducing Durindal's software of the same name."
        />
        <p className="mt-6">
          <Link href="/work/durindal#spot" className="site-link-on-dark">
            Read the story behind MOSAIC ↗
          </Link>
        </p>
      </CaseSection>

      <CaseSection kicker="Outcome" title="Built for one film, useful for the next">
        <div className="max-w-[66ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            The Durindal project gave me The Observer, a 29-second film, and MOSAIC, a separate 32-second film that
            shares its visual style.
          </p>
          <p>
            I designed the process so I could use it for any kind of project. If I Could was very different in subject
            and mood, and I used Clip Factory for that one too. You can read about the Durindal brand itself on the
            Durindal case study.
          </p>
        </div>
      </CaseSection>

      <WhatThisShows project={project} />
      <CasePager slug="clip-factory" />
      <RelatedWork slug="clip-factory" />
      <CaseClose note="A team that already knows how to make films will recognize most of this process. I'd bring the same planning, approvals and review to AI production, so the director still decides what gets made and what it costs." />
    </main>
  );
}
