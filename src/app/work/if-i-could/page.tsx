import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import WhatThisShows from '@/components/work/WhatThisShows';
import CaseClose from '@/components/work/CaseClose';
import NativeStill from '@/components/media/NativeStill';
import UiFrame from '@/components/media/UiFrame';
import { IF_I_COULD_PROCESS, IF_I_COULD_STILLS, getProject } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { creativeWorkJsonLd } from '@/lib/schema/json-ld';

const project = getProject('if-i-could')!;

export const metadata = publicPageMetadata({
  title: 'IF I COULD',
  description:
    'Independent, unbranded migraine-awareness concept. Healthcare storytelling from the observer’s perspective. Migraine. Seen from the other side.',
  path: '/work/if-i-could',
  image: project.leadImage,
  imageAlt: project.leadAlt,
});

export default function IfICouldPage() {
  const [threshold, hallwayWalk, kitchen, tea, vigil, water, bedside, endCard] = IF_I_COULD_STILLS;
  const [moodboard, storyboard, library, directions] = IF_I_COULD_PROCESS;

  return (
    <main>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <CaseIntro
        project={project}
        visualFit="native"
        visual={
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.leadImage}
              alt={project.leadAlt}
              width={1456}
              height={816}
              className="block h-auto w-full"
            />
          </>
        }
      >
        <p className="display mt-6 max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)]">
          Migraine. Seen from the other side.
        </p>
      </CaseIntro>

      <WhatThisShows project={project} />

      <CaseSection kicker="The insight" title="Pain is experienced alone. Its weight is not.">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          When someone you love is hurting, the hardest part is knowing you cannot carry it for them or make it
          disappear. Created as an independent concept, labeled as uncommissioned work, the piece stays entirely on
          the observer’s side of the room. My role was writer, art director, and creative director.
        </p>
      </CaseSection>

      <CaseSection kicker="The line" title="If I could take it away, I would." tone="dark">
        <p className="max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
          Ordinary rooms, doorways, physical distance, and quiet gestures of care—no visual simulations of migraine, no
          clinical imagery, and no melodrama. The person living with migraine keeps their dignity and agency.
        </p>
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">Visual sequence</p>
          <h2 className="display mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)]">
            Eight frames from the observer’s side.
          </h2>
          <p className="mt-6 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
            Native 16:9 stills leading to the charcoal end card. The 30–45-second observational film is in production.
          </p>

          <div className="mt-10 grid gap-5">
            <NativeStill {...threshold} />
            <NativeStill {...hallwayWalk} />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <NativeStill {...kitchen} />
            <NativeStill {...tea} />
          </div>

          <div className="mt-5 grid gap-5">
            <NativeStill {...vigil} />
            <NativeStill {...water} />
            <NativeStill {...bedside} />
            <NativeStill {...endCard} />
          </div>
        </div>
      </section>

      <CaseSection kicker="System proof" title="From CSG PRO into Clip Factory.">
        <p className="mb-10 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          CSG PRO held the concept, Visual DNA moodboard, and nine-shot storyboard. Clip Factory took the resulting still
          library through direction and assembly.
        </p>

        <div className="grid gap-8">
          <div>
            <p className="label mb-4">
              <Link href="/work/csg-pro" className="site-link">
                01 / CSG PRO ↗
              </Link>
            </p>
            <div className="grid gap-8 lg:grid-cols-2">
              <UiFrame src={moodboard.src} alt={moodboard.alt} caption={moodboard.caption} />
              <UiFrame src={storyboard.src} alt={storyboard.alt} caption={storyboard.caption} />
            </div>
          </div>
          <div>
            <p className="label mb-4">
              <Link href="/work/clip-factory" className="site-link">
                02 / Clip Factory ↗
              </Link>
            </p>
            <div className="grid gap-8">
              <UiFrame src={library.src} alt={library.alt} caption={library.caption} />
              <UiFrame src={directions.src} alt={directions.alt} caption={directions.caption} />
            </div>
          </div>
        </div>
      </CaseSection>

      <CaseSection kicker="Relevance" title="Healthcare storytelling that stays on the observer’s side." tone="panel">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Eight frames. No clinical imagery. No simulation of the condition. The judgment call was to keep the person
          living with migraine in their dignity and agency, and to tell the story from the other side of the room.
        </p>
      </CaseSection>

      <CasePager slug="if-i-could" />
      <RelatedWork slug="if-i-could" />
      <CaseClose note="Independent healthcare-awareness concept, labeled as uncommissioned. Writer, art director, and creative director. The film is not shown on this page." />
    </main>
  );
}
