import Link from 'next/link';
import CaseApproach from '@/components/work/CaseApproach';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import HeroFilm from '@/components/media/HeroFilm';
import NativeStill from '@/components/media/NativeStill';
import {
  SAVILE_ROW_FILM,
  SAVILE_ROW_PALETTE,
  SAVILE_ROW_TURNTABLE,
  getProject,
} from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { creativeWorkJsonLd } from '@/lib/schema/json-ld';

const project = getProject('savile-row-trash-can')!;
const PAUL_SMITH_DEFENDER_URL = 'https://www.paulsmith.com/discover/collaborations/land-rover';

const SCOPE = [
  'Choosing the car',
  'Adapting the palette and panel layout',
  'The expedition take',
  'Naming',
  'AI-assisted visualization',
  'Motion',
] as const;

export const metadata = publicPageMetadata({
  title: 'The Savile Row Trash Can',
  description:
    'A tribute to Paul Smith: an Alabama-built Mercedes ML350, tailored like a Savile Row suit.',
  path: '/work/savile-row-trash-can',
  image: project.leadImage,
  imageAlt: project.leadAlt,
});

export default function SavileRowTrashCanPage() {
  return (
    <main>
      <JsonLd data={creativeWorkJsonLd(project)} />

      <header className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8 lg:py-16">
          <Link href="/work" className="label hover:text-[color:var(--ink)]">
            ← Work
          </Link>
          <p className="index-num mt-8 text-[clamp(4.5rem,12vw,8.5rem)]">{project.index}</p>
          <p className="label mt-4">Independent creative experiment · A tribute to Paul Smith</p>
          <h1 className="display mt-4 max-w-[14ch] text-[clamp(3.2rem,8vw,6.6rem)] [text-wrap:balance]">
            The Savile Row Trash Can
          </h1>
          <p className="mt-6 max-w-[28ch] font-[family-name:var(--font-heading)] text-[clamp(1.4rem,3vw,2.1rem)] font-bold uppercase leading-none tracking-[-0.02em] text-[color:var(--signal-dark)]">
            Born in Alabama. Tailored in London.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {SCOPE.map((item) => (
              <li key={item} className="label">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="border-b border-[color:var(--hairline-light)] bg-[color:#e8e4e2]">
        <HeroFilm
          src={SAVILE_ROW_FILM.src}
          poster={SAVILE_ROW_FILM.poster}
          label={SAVILE_ROW_FILM.label}
          width={1920}
          height={1080}
          durationLabel={SAVILE_ROW_FILM.durationLabel}
          caption="Film · 7 seconds · from the 1950s to the ML350"
        />
      </section>

      <CaseSection kicker="The donor" title="The unlikely muse.">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <NativeStill
            src="/media/savile-row/original-black-ml350.webp"
            alt="A stock black Mercedes-Benz ML350 parked in a desert lot"
            width={1448}
            height={1086}
          />
          <div className="max-w-[42ch] space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
            <p>
              The Mercedes-Benz W163 was built in Alabama, which is how it came to be called the Alabama Trash Can.
            </p>
            <p>
              The idea isn&apos;t mine.{' '}
              <a
                className="site-link"
                href={PAUL_SMITH_DEFENDER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Paul Smith once gave a Land Rover Defender
              </a>{' '}
              a coat of many colors, a panel at a time. This is a tribute: the same treatment, applied to the least
              likely car I could think of.
            </p>
            <p>The car hasn&apos;t been built. I haven&apos;t even seen the donor car in person. That hasn&apos;t stopped me.</p>
          </div>
        </div>
      </CaseSection>

      <CaseSection kicker="The cloth" title="A bespoke suit.">
        <ul className="grid grid-cols-4 gap-4 md:grid-cols-8">
          {SAVILE_ROW_PALETTE.map((hex) => (
            <li key={hex}>
              <div
                className="aspect-square border border-[color:var(--hairline-light)]"
                style={{ backgroundColor: hex }}
                aria-hidden="true"
              />
              <p className="mt-2 font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.08em] text-[color:var(--text-muted)]">
                {hex}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8">
          <NativeStill
            src="/media/savile-row/hero-studio.webp"
            alt="Color-blocked Mercedes ML350 in a studio, front three-quarter view"
            width={1672}
            height={554}
          />
          <NativeStill
            src="/media/savile-row/rear-three-quarter-studio.webp"
            alt="Color-blocked Mercedes ML350 in a studio, rear three-quarter view"
            width={1448}
            height={718}
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SAVILE_ROW_TURNTABLE.map((tile) => (
            <NativeStill key={tile.src} {...tile} />
          ))}
        </div>

        <p className="mt-10 max-w-[48ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          Following Paul Smith&apos;s lead, panel by panel, like cloth: navy, steel blue, sage, dusty rose, and one
          yellow pinstripe.
        </p>
      </CaseSection>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:py-16 lg:px-8">
          <p className="label">The expedition</p>
          <h2 className="display mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
            Dressed for the end of civilization.
          </h2>
        </div>
        <figure className="bg-[color:var(--ink)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/savile-row/expedition-highlands.webp"
            alt="Expedition ML350 with a rooftop tent, awning, and camp kettle in the Scottish Highlands"
            width={1376}
            height={768}
            className="block h-auto w-full"
          />
        </figure>
        <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-8 lg:py-14">
          <NativeStill
            src="/media/savile-row/brooklyn-street.webp"
            alt="Color-blocked ML350 parked on a Brooklyn brownstone street"
            width={1672}
            height={941}
          />
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="label">After hours</p>
          <h2 className="display mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
            Good taste. Questionable judgment.
          </h2>
        </div>
      </section>

      <CaseApproach project={project}>
        It all comes from{' '}
        <a
          className="site-link-on-dark"
          href={PAUL_SMITH_DEFENDER_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Paul Smith&apos;s color-blocked Defender
        </a>
        . I chose the car, an Alabama-built ML350, then adapted his palette and panel layout to the W163&apos;s
        lines, took the suit into an expedition version, and used AI image and motion tools to see it in a studio,
        on a street, and in the wild.
      </CaseApproach>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-8 lg:py-24">
          <p className="display max-w-[16ch] text-[clamp(2.4rem,6vw,5.2rem)] [text-wrap:balance]">
            Just because society has collapsed doesn&apos;t mean standards have to.
          </p>
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8">
          <p className="max-w-[72ch] font-[family-name:var(--font-mono)] text-[0.72rem] leading-relaxed tracking-[0.04em] text-[color:var(--text-muted)]">
            A tribute to{' '}
            <a
              className="site-link"
              href={PAUL_SMITH_DEFENDER_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Paul Smith&apos;s color-blocked Land Rover Defender
            </a>
            , by Chad Jordan. AI-assisted visualization. An unofficial design concept, not affiliated with or
            commissioned by Paul Smith, Land Rover or Mercedes-Benz.
          </p>
        </div>
      </section>

      <CasePager slug="savile-row-trash-can" />
      <RelatedWork slug="savile-row-trash-can" />
    </main>
  );
}
