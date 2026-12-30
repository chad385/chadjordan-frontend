import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CaseApproach from '@/components/work/CaseApproach';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import WhatThisShows from '@/components/work/WhatThisShows';
import CaseClose from '@/components/work/CaseClose';
import FilmStage from '@/components/media/FilmStage';
import NativeStill from '@/components/media/NativeStill';
import UiFrame from '@/components/media/UiFrame';
import DurindalStoryboard from '@/components/work/DurindalStoryboard';
import { DURINDAL_QUOTES, DURINDAL_STILLS, MOSAIC_FILM, getProject } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { creativeWorkJsonLd } from '@/lib/schema/json-ld';

const project = getProject('durindal')!;

export const metadata = publicPageMetadata({
  title: 'Durindal',
  description:
    'How Chad Jordan developed the strategy, writing and creative direction for the brand, website and MOSAIC film for Durindal, an intelligence and investigations firm.',
  path: '/work/durindal',
  image: project.leadImage,
  imageAlt: project.leadAlt,
});

export default function DurindalPage() {
  const [hero, briefing, windowStill, dossier, map, carabiner] = DURINDAL_STILLS;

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
              width={1200}
              height={896}
              className="block h-auto w-full"
            />
          </>
        }
      >
        <p className="mt-8">
          <a className="site-link" href="https://www.durindal.com/" target="_blank" rel="noreferrer">
            durindal.com ↗
          </a>
        </p>
      </CaseIntro>

      <CaseApproach project={project} />

      <CaseSection kicker="The challenge" title="Making a complicated service easy to understand">
        <div className="max-w-[66ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Durindal&apos;s work is hard to see, because what the firm sells is its judgment about people. I wanted the
            brand, the website and the film to explain why that judgment matters in one clear sentence: find out who
            you&apos;re backing before you wire the money, not afterward.
          </p>
          <p>
            I was the writer, strategist and creative director for the brand, the website and the films. That includes
            the 90-second Manifesto, shown as a storyboard below.
          </p>
        </div>
      </CaseSection>

      <section id="spot" className="band-dark scroll-mt-24 border-b border-[color:var(--hairline-dark)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">MOSAIC film</p>
          <h2 className="display mt-3 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
            Thirty-two seconds to explain a big decision
          </h2>
          <div className="mt-8">
            <FilmStage
              film={MOSAIC_FILM}
              onDark
              caption="MOSAIC, a 32-second film for Durindal."
            />
          </div>
          <p className="mt-6 max-w-[66ch] text-[1.02rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
            MOSAIC is Durindal&apos;s software for briefing clients on people&apos;s behavior. The film starts with how
            much money can be at stake, explains where conventional background checks fall short, and then introduces
            the product. You can see how I turn images like these into films in the{' '}
            <Link href="/work/clip-factory" className="site-link-on-dark">
              Clip Factory
            </Link>{' '}
            case study. The storyboard for the 90-second Manifesto follows below.
          </p>
        </div>
      </section>

      <DurindalStoryboard />

      <CaseSection kicker="Website" title="The live site, on desktop and on a phone">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <UiFrame
            src="/media/durindal/durindal-desktop-1440x900.webp"
            alt="Durindal website homepage at desktop width"
            caption="The homepage on a desktop computer"
          />
          <figure className="mx-auto w-full max-w-[280px]">
            <div className="overflow-hidden border border-[color:var(--hairline-light)] bg-[color:var(--ink)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/durindal/durindal-mobile-390x844.webp"
                alt="Durindal website homepage at mobile width"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="label mt-3">The same homepage on a phone</figcaption>
          </figure>
        </div>
      </CaseSection>

      <CaseSection kicker="Brand imagery" title="A quiet, slightly mysterious world" tone="dark">
        <div className="grid gap-4">
          <NativeStill {...hero} onDark />
          <NativeStill {...briefing} onDark />
          <NativeStill {...windowStill} onDark className="mx-auto w-full max-w-[560px]" />
        </div>
      </CaseSection>

      <CaseSection kicker="Brand objects" title="Taking the brand off the screen">
        <p className="mb-8 max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          I also imagined how Durindal would look as physical objects, including a field map and a metal carabiner
          carrying the brand.
        </p>
        <div className="grid gap-4">
          <NativeStill {...dossier} />
          <NativeStill {...map} />
          <NativeStill {...carabiner} className="mx-auto w-full max-w-[420px]" />
        </div>
      </CaseSection>

      <CaseSection kicker="From the founders" title="What the founders had to say">
        <div className="grid gap-px bg-[color:var(--hairline-light)] lg:grid-cols-2">
          {DURINDAL_QUOTES.map((quote) => (
            <figure key={quote.name} className="bg-[color:var(--offwhite)] p-6 lg:p-8">
              <blockquote className="display text-[clamp(1.8rem,3vw,2.6rem)] normal-case tracking-tight">
                “{quote.q}”
              </blockquote>
              <figcaption className="label mt-6">
                {quote.name}
                <span className="mt-1 block">{quote.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </CaseSection>

      <CaseSection kicker="Looking back" title="A brand that grew with the company" tone="panel">
        <p className="max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Durindal has since become a product company, and the identity I created carried through that change. The team
          still uses a decision guide from the project every day to judge whether new creative work or writing feels
          right for the brand. You can see the website at durindal.com.
        </p>
      </CaseSection>

      <WhatThisShows project={project} />
      <CasePager slug="durindal" />
      <RelatedWork slug="durindal" />
      <CaseClose note="When a team has a complicated product or service to explain, I like to start by finding the one idea everyone can agree on. From there I can write, design and direct each piece myself, which helps the website, the images and the film feel like they came from the same people." />
    </main>
  );
}
