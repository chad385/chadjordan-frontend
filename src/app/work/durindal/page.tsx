import type { Metadata } from 'next';
import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import FilmStage from '@/components/media/FilmStage';
import UiFrame from '@/components/media/UiFrame';
import { DURINDAL_QUOTES, DURINDAL_STILLS, MOSAIC_FILM, getProject } from '@/lib/work';

const project = getProject('durindal')!;

export const metadata: Metadata = {
  title: 'Durindal',
  description: project.summary,
  alternates: { canonical: '/work/durindal' },
};

export default function DurindalPage() {
  const [hero, briefing, windowStill, dossier, map, carabiner, duffel] = DURINDAL_STILLS;

  return (
    <main>
      <CaseIntro
        project={project}
        visual={
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.leadImage} alt={project.leadAlt} className="absolute inset-0 h-full w-full object-cover" />
          </>
        }
      >
        <p className="mt-8">
          <a className="site-link" href="https://www.durindal.com/" target="_blank" rel="noreferrer">
            durindal.com ↗
          </a>
        </p>
      </CaseIntro>

      <CaseSection kicker="The challenge" title="A complex proposition had to read as a coherent firm.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Durindal needed more than a website. The brand, the digital experience, and the film had to communicate
            one idea: know who you are backing before the wire, not after.
          </p>
          <p>
            My role was writer, strategist, and creative director across the Durindal brand and site, and across the
            32-second MOSAIC film.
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
            .
          </p>
        </div>
      </section>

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
                className="w-full h-auto"
              />
            </div>
            <figcaption className="label mt-3">Mobile · 390×844</figcaption>
          </figure>
        </div>
      </CaseSection>

      <CaseSection kicker="Brand world" title="Identity, imagery, and objects from the same system." tone="dark">
        <div className="grid gap-4">
          <figure>
            <div className="overflow-hidden bg-[color:var(--charcoal)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.src} alt={hero.alt} className="w-full h-auto" />
            </div>
            <figcaption className="label mt-2">{hero.caption}</figcaption>
          </figure>
          <div className="grid gap-4 md:grid-cols-2">
            {[briefing, windowStill].map((still) => (
              <figure key={still.src}>
                <div className="overflow-hidden bg-[color:var(--charcoal)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={still.src} alt={still.alt} className="h-full w-full object-cover" />
                </div>
                <figcaption className="label mt-2">{still.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[dossier, map, carabiner].map((still) => (
              <figure key={still.src}>
                <div className="aspect-[4/5] overflow-hidden bg-[color:var(--charcoal)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={still.src} alt={still.alt} className="h-full w-full object-cover" />
                </div>
                <figcaption className="label mt-2">{still.caption}</figcaption>
              </figure>
            ))}
          </div>
          <figure>
            <div className="overflow-hidden bg-[color:var(--charcoal)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={duffel.src} alt={duffel.alt} className="w-full h-auto" />
            </div>
            <figcaption className="label mt-2">{duffel.caption}</figcaption>
          </figure>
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
          Durindal is the integrated brand case. The value is not a single page or a single film. It is the ability to
          carry a complex proposition across writing, interface, image, and cinema without changing the argument.
        </p>
      </CaseSection>

      <RelatedWork slug="durindal" />
    </main>
  );
}
