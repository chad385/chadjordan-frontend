import type { Metadata } from 'next';
import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import NativeStill from '@/components/media/NativeStill';
import UiFrame from '@/components/media/UiFrame';
import { IF_I_COULD_PROCESS, IF_I_COULD_STILLS, getProject } from '@/lib/work';

const project = getProject('if-i-could')!;

export const metadata: Metadata = {
  title: 'IF I COULD',
  description:
    'Independent, unbranded healthcare-awareness concept. Migraine. Seen from the other side. If I could take it away, I would.',
  alternates: { canonical: '/work/if-i-could' },
};

export default function IfICouldPage() {
  const [threshold, hallwayWalk, kitchen, tea, vigil, water, bedside, endCard] = IF_I_COULD_STILLS;
  const [moodboard, storyboard, library, directions] = IF_I_COULD_PROCESS;

  return (
    <main>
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
        <p className="mt-6 pill">Independent, unbranded concept</p>
        <p className="display mt-6 max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)]">
          Migraine. Seen from the other side.
        </p>
        <p className="mt-4 max-w-[36ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
          If I could take it away, I would.
        </p>
      </CaseIntro>

      <CaseSection kicker="The challenge" title="Pain is experienced individually. Its effects are not.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Pain is experienced individually, but its effects extend beyond the individual. This concept explores the
            emotional experience of witnessing someone else’s pain without being able to take it away.
          </p>
          <p>
            IF I COULD is an independent, unbranded healthcare-awareness concept. It is not commissioned client work.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="Working human insight" title="The hardest thing can be knowing you cannot take it away." tone="panel">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          When someone you love is hurting, the hardest thing can be knowing that you cannot experience it for them or
          simply make it disappear.
        </p>
      </CaseSection>

      <CaseSection kicker="Creative proposition" title="If I could take it away, I would." tone="dark">
        <p className="max-w-[46ch] text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
          Migraine. Seen from the other side. The line holds the observer’s wish without turning the person in pain into
          a spectacle.
        </p>
      </CaseSection>

      <CaseSection kicker="Approach and guardrails" title="Told exclusively from the observer’s perspective.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            The sequence stays in ordinary domestic environments: doorways, thresholds, physical distance, interrupted
            routines, and quiet gestures of care.
          </p>
          <p>
            The work avoids visual simulations of migraine, exaggerated suffering, clinical imagery, and melodrama. The
            person living with migraine keeps their dignity and agency.
          </p>
        </div>
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">Visual sequence</p>
          <h2 className="display mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)]">
            Seven stills, then the charcoal end card.
          </h2>
          <p className="mt-6 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
            The curated frames keep their native 16:9 ratio. The 30–45-second observational awareness film is currently
            in production.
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

      <CaseSection kicker="Call to action" title="Start a conversation." tone="panel">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Start a conversation about the impact of migraine with someone you love or a healthcare professional.
        </p>
      </CaseSection>

      <CaseSection kicker="System proof" title="From CSG PRO into Clip Factory.">
        <div className="mb-10 max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            The concept moved from CSG PRO — concept, Visual DNA moodboard, and a nine-shot storyboard — into Clip
            Factory for library, direction, and production planning.
          </p>
          <p>
            Both systems are applied here to healthcare creative development and production. CSG PRO holds the world.
            Clip Factory holds the path from stills to a directed film.
          </p>
        </div>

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

      <CasePager slug="if-i-could" />
      <RelatedWork slug="if-i-could" />
    </main>
  );
}
