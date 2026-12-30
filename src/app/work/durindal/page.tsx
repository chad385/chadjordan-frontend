import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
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
    'Durindal: client brand, site, and film. Writer, strategist, and creative director. A complex proposition carried as one communication system.',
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

      <WhatThisShows project={project} />

      <CaseSection kicker="The challenge" title="A complex proposition had to read as a coherent firm.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Durindal needed the brand, the digital experience, and the film to communicate one idea: know who you are
            backing before the wire, not after.
          </p>
          <p>
            My role was writer, strategist, and creative director across the Durindal brand and site, the 32-second
            MOSAIC film, and the 90-second MOSAIC manifesto, shown below as a storyboard.
          </p>
        </div>
      </CaseSection>

      <section id="spot" className="band-dark scroll-mt-24 border-b border-[color:var(--hairline-dark)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">MOSAIC</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,5vw,4rem)]">
            A 32-second film for a high-stakes briefing product.
          </h2>
          <div className="mt-8">
            <FilmStage
              film={MOSAIC_FILM}
              onDark
              caption="MOSAIC — 32-second film for Durindal. Playback is user-controlled."
            />
          </div>
          <p className="mt-6 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:rgba(244,243,238,0.74)]">
            The film establishes financial stakes, names the limits of conventional assessment, and introduces MOSAIC.
            The production system behind this kind of film is documented in{' '}
            <Link href="/work/clip-factory" className="site-link-on-dark">
              Clip Factory
            </Link>
            . The 90-second manifesto is boarded below.
          </p>
        </div>
      </section>

      <DurindalStoryboard />

      <CaseSection kicker="Website" title="Desktop and mobile, as the live site presents itself.">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <UiFrame
            src="/media/durindal/durindal-desktop-1440x900.webp"
            alt="Durindal website homepage at desktop width"
            caption="Desktop · 1440×900"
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
            <figcaption className="label mt-3">Mobile · 390×844</figcaption>
          </figure>
        </div>
      </CaseSection>

      <CaseSection kicker="Brand world" title="Identity and founder imagery from the same system." tone="dark">
        <div className="grid gap-4">
          <NativeStill {...hero} onDark />
          <NativeStill {...briefing} onDark />
          <NativeStill {...windowStill} onDark className="mx-auto w-full max-w-[560px]" />
        </div>
      </CaseSection>

      <CaseSection kicker="Brand collateral" title="Dossier, map, and identity as object.">
        <p className="mb-8 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Tactical dossier, operational map, and identity translated into a machined object. The world, fully inhabited.
        </p>
        <div className="grid gap-4">
          <NativeStill {...dossier} />
          <NativeStill {...map} />
          <NativeStill {...carabiner} className="mx-auto w-full max-w-[420px]" />
        </div>
      </CaseSection>

      <CaseSection kicker="Founders" title="The work, in their words.">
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

      <CaseSection kicker="Relevance" title="Strategy, site, and film as one experience." tone="panel">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Durindal is the client brand case. Brand, website, the 32-second MOSAIC film, and the manifesto board carry
          one argument. The live site is at durindal.com. The founders’ words are on this page.
        </p>
      </CaseSection>

      <CasePager slug="durindal" />
      <RelatedWork slug="durindal" />
      <CaseClose note="Client work: writing, strategy, and creative direction across the brand, the site, MOSAIC, and the manifesto board. A complex proposition held as one firm." />
    </main>
  );
}
