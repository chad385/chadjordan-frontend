import type { Metadata } from 'next';
import Link from 'next/link';
import CaseIntro from '@/components/work/CaseIntro';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import FilmStage from '@/components/media/FilmStage';
import { DURINDAL_QUOTES, DURINDAL_STILLS, MOSAIC_FILM, getProject } from '@/lib/work';

const project = getProject('durindal')!;

export const metadata: Metadata = {
  title: 'Durindal',
  description: project.summary,
  alternates: { canonical: '/work/durindal' },
};

export default function DurindalPage() {
  return (
    <main>
      <CaseIntro project={project}>
        <p className="mt-8">
          <a className="site-link" href="https://www.durindal.com/" target="_blank" rel="noreferrer">
            durindal.com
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

      <section id="spot" className="scroll-mt-24 px-6 py-16 md:py-20 hairline" style={{ background: 'var(--stone)' }}>
        <div className="max-w-[1200px] mx-auto">
          <p className="label">MOSAIC</p>
          <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-medium tracking-tight">
            A 32-second film for a high-stakes briefing product.
          </h2>
          <div className="mt-8">
            <FilmStage
              film={MOSAIC_FILM}
              caption="MOSAIC — 32-second film for Durindal. Playback is user-controlled."
            />
          </div>
          <p className="mt-6 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">
            The film establishes financial stakes, names the limits of conventional assessment, and introduces MOSAIC.
            The production system behind this kind of film is documented in{' '}
            <Link href="/work/clip-factory" className="site-link">
              Clip Factory
            </Link>
            .
          </p>
        </div>
      </section>

      <CaseSection kicker="Website" title="Desktop and mobile, as the live site presents itself.">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <figure>
            <div className="overflow-hidden border border-[color:var(--border-hairline)] bg-[color:var(--charcoal)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/durindal/durindal-desktop-1440x900.webp"
                alt="Durindal website homepage at desktop width"
                className="w-full h-auto"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[color:var(--text-muted)]">Desktop · 1440×900</figcaption>
          </figure>
          <figure className="mx-auto w-full max-w-[280px]">
            <div className="overflow-hidden border border-[color:var(--border-hairline)] bg-[color:var(--charcoal)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/durindal/durindal-mobile-390x844.webp"
                alt="Durindal website homepage at mobile width"
                className="w-full h-auto"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[color:var(--text-muted)]">Mobile · 390×844</figcaption>
          </figure>
        </div>
      </CaseSection>

      <CaseSection kicker="Brand world" title="Identity, imagery, and objects from the same system." tone="stone">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DURINDAL_STILLS.map((still) => (
            <figure key={still.src}>
              <div className="overflow-hidden bg-[color:var(--charcoal)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={still.src} alt={still.alt} className="w-full h-auto" />
              </div>
              <figcaption className="mt-2 text-sm text-[color:var(--text-muted)]">{still.caption}</figcaption>
            </figure>
          ))}
        </div>
      </CaseSection>

      <CaseSection kicker="Founders" title="The work, in their words.">
        <div className="grid gap-8 lg:grid-cols-2">
          {DURINDAL_QUOTES.map((quote) => (
            <figure key={quote.name} className="border-t border-[color:var(--border-hairline)] pt-6">
              <blockquote className="text-[1.2rem] leading-snug font-medium">“{quote.q}”</blockquote>
              <figcaption className="mt-5 text-sm text-[color:var(--text-muted)]">
                {quote.name}
                <span className="block mt-1">{quote.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </CaseSection>

      <CaseSection kicker="Relevance" title="Strategy, site, and film as one experience." tone="stone">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Durindal is the integrated brand case. The value is not a single page or a single film. It is the ability to
          carry a complex proposition across writing, interface, image, and cinema without changing the argument.
        </p>
      </CaseSection>

      <RelatedWork slug="durindal" />
    </main>
  );
}
