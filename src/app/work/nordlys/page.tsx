import CaseIntro from '@/components/work/CaseIntro';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import WhatThisShows from '@/components/work/WhatThisShows';
import CaseClose from '@/components/work/CaseClose';
import FilmStage from '@/components/media/FilmStage';
import { NORDLYS_FILM, NORDLYS_STILLS, getProject } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { creativeWorkJsonLd } from '@/lib/schema/json-ld';

const project = getProject('nordlys')!;

function Still({
  src,
  alt,
  caption,
  portrait = true,
}: {
  src: string;
  alt: string;
  caption?: string;
  portrait?: boolean;
}) {
  return (
    <figure>
      <div className={`overflow-hidden bg-[color:var(--charcoal)] ${portrait ? 'aspect-[9/16]' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={portrait ? 'h-full w-full object-cover' : 'w-full h-auto'} />
      </div>
      {caption ? <figcaption className="label mt-2">{caption}</figcaption> : null}
    </figure>
  );
}

export const metadata = publicPageMetadata({
  title: 'NORDLYS',
  description:
    'Independent commercial spec campaign. Art direction and filmmaking for technical outerwear, clearly labeled as uncommissioned work.',
  path: '/work/nordlys',
  image: project.leadImage,
  imageAlt: project.leadAlt,
});

export default function NordlysPage() {
  const bySrc = Object.fromEntries(NORDLYS_STILLS.map((still) => [still.src, still]));
  const landscape = bySrc['/media/nordlys/nordlys-03-hero-landscape-fog.webp'];

  return (
    <main>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <CaseIntro
        project={project}
        visual={
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.leadImage} alt={project.leadAlt} className="absolute inset-0 h-full w-full object-cover object-[center_18%]" />
          </>
        }
      >
        <p className="mt-6 pill">Independent spec campaign</p>
        <p className="display mt-6 max-w-[14ch] text-[clamp(2rem,4vw,3.2rem)]">
          The parka built for the end of the map.
        </p>
      </CaseIntro>

      <WhatThisShows project={project} />

      <CaseSection kicker="The film" title="A vertical commercial, presented in its true 9:16 frame." tone="dark">
        <div className="border border-[color:var(--hairline-dark)] px-5 py-10 md:py-14">
          <FilmStage
            film={NORDLYS_FILM}
            onDark
            caption="NORDLYS — 32-second vertical film. User-controlled playback. The portrait frame is preserved."
          />
        </div>
      </CaseSection>

      <CaseSection kicker="Direction" title="Still imagery and motion, held in one world.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            NORDLYS is an independent spec campaign, labeled as uncommissioned work. The proposition is technical
            outerwear in severe, Arctic-inspired conditions: restrained palette, fabric detail, isolation, weather.
            My role was art director and filmmaker.
          </p>
          <p>
            The stills were developed as a consistent world, then carried into a 32-second vertical film. Four frames
            keep the film’s deliberate motion blur, so the still sequence and the moving image share a rhythm.
          </p>
        </div>
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">Selected stills</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,5vw,4rem)]">Sixteen curated frames.</h2>

          <div className="mt-10">
            <Still src={landscape.src} alt={landscape.alt} caption={landscape.caption} portrait={false} />
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {['/media/nordlys/nordlys-01-hero-ridge.webp', '/media/nordlys/nordlys-02-hero-ridge-profile.webp'].map((src) => {
              const still = bySrc[src];
              return <Still key={src} src={still.src} alt={still.alt} caption={still.caption} />;
            })}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              '/media/nordlys/nordlys-04-sequence-ridge-peak.webp',
              '/media/nordlys/nordlys-05-sequence-plateau-walk.webp',
              '/media/nordlys/nordlys-06-sequence-rear-stand.webp',
            ].map((src) => {
              const still = bySrc[src];
              return <Still key={src} src={still.src} alt={still.alt} caption={still.caption} />;
            })}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              '/media/nordlys/nordlys-07-sequence-rear-walk.webp',
              '/media/nordlys/nordlys-08-sequence-rear-product.webp',
              '/media/nordlys/nordlys-12-triptych-clean.webp',
            ].map((src) => {
              const still = bySrc[src];
              return <Still key={src} src={still.src} alt={still.alt} caption={still.caption} />;
            })}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              '/media/nordlys/nordlys-09-detail-shell-folds.webp',
              '/media/nordlys/nordlys-10-detail-seam-snap.webp',
              '/media/nordlys/nordlys-11-detail-hood-low-angle.webp',
            ].map((src) => {
              const still = bySrc[src];
              return <Still key={src} src={still.src} alt={still.alt} caption={still.caption} />;
            })}
          </div>

          <div className="mt-6 grid gap-5 grid-cols-2 lg:grid-cols-4">
            {[
              '/media/nordlys/nordlys-13-motion-triptych.webp',
              '/media/nordlys/nordlys-14-motion-ridge.webp',
              '/media/nordlys/nordlys-15-motion-plateau-walk.webp',
              '/media/nordlys/nordlys-16-motion-stride.webp',
            ].map((src) => {
              const still = bySrc[src];
              return (
                <Still
                  key={src}
                  src={still.src}
                  alt={still.alt}
                  caption={`${still.caption} · kinetic texture`}
                />
              );
            })}
          </div>
        </div>
      </section>

      <CaseSection kicker="Relevance" title="Commercial art direction, clearly labeled as spec." tone="panel">
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Sixteen stills and a 32-second vertical film, held in one world under one campaign line. Independent spec
          work, made to demonstrate method.
        </p>
      </CaseSection>

      <CasePager slug="nordlys" />
      <RelatedWork slug="nordlys" />
      <CaseClose note="Independent spec, labeled as such. Art direction and filmmaking across product, stills, and a vertical cut: the parka built for the end of the map, held in one world from hero frame to film." />
    </main>
  );
}
