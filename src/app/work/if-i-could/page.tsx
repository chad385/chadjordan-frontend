import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CaseApproach from '@/components/work/CaseApproach';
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
    'If I Could is an independent, unbranded migraine-awareness concept told through the partner of someone living with migraine.',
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

      <CaseApproach project={project} />

      <CaseSection kicker="Where the idea came from" title="Pain is experienced alone. Its weight is not.">
        <p className="max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          When someone you love is in pain, one of the hardest things is knowing you can&apos;t feel it for them and
          can&apos;t make it go away. I made this independent project, without a client, to help people understand that
          experience, both for the person with migraine and for those who care for them.
        </p>
      </CaseSection>

      <CaseSection kicker="The campaign line" title="If I could take it away, I would." tone="dark">
        <p className="max-w-[62ch] text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
          Everything happens in a normal home, in natural light. I chose not to show hospitals or dramatic scenes, and
          I wanted the person with migraine to be treated with dignity throughout.
        </p>
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">The images</p>
          <h2 className="display mt-3 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
            A quiet day of caring for someone
          </h2>
          <p className="mt-6 max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
            The seven photographs follow the partner through the house and lead to the closing line. The film is still
            in progress.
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

      <CaseSection kicker="Behind the scenes" title="From mood board to finished pictures">
        <p className="mb-10 max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          I used CSG PRO, my tool for creating consistent sets of images, to put together the mood board and a
          nine-shot storyboard. Then I brought the images into Clip Factory, my film tool, to plan and edit the film.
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

      <CaseSection kicker="What I'd bring to healthcare work" title="Showing care without turning pain into a spectacle" tone="panel">
        <p className="max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          I&apos;ve spent more than ten years in healthcare advertising, and I think the most respectful way to tell a
          story like this is often to show what anyone would recognize: a partner standing in a doorway, unsure whether
          to come in. That&apos;s the kind of moment I look for when I work on health stories.
        </p>
      </CaseSection>

      <WhatThisShows project={project} />
      <CasePager slug="if-i-could" />
      <RelatedWork slug="if-i-could" />
      <CaseClose note="If I were working with your team on a healthcare story, I'd start by asking whose experience we're showing and what that person would want us to respect. The tools can help us make the pictures, but that question comes first." />
    </main>
  );
}
