import type { Metadata } from 'next';
import Link from 'next/link';
import { PROJECTS } from '@/lib/work';
import { HOME_SUPPORTING, SITE_DESCRIPTION } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Creative direction, applied AI, and repeatable systems.',
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const flagship = PROJECTS[0];
  const clip = PROJECTS[1];
  const durindal = PROJECTS[2];
  const nordlys = PROJECTS[3];

  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-end border-b border-[color:var(--hairline-light)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">Philadelphia region // US + EU</p>
            <h1 className="display mt-6 text-[clamp(3.4rem,8.4vw,7.2rem)]">
              Creative
              <br />
              direction.
              <br />
              Applied AI.
              <br />
              Repeatable
              <br />
              systems<span className="text-[color:var(--signal)]">.</span>
            </h1>
            <p className="mt-7 max-w-[38ch] text-[1.12rem] leading-relaxed text-[color:var(--text-muted)]">
              {HOME_SUPPORTING}
            </p>
            <div className="mt-10">
              <Link href="/work" className="btn">
                View selected work ↗
              </Link>
            </div>
          </div>
          <div className="relative min-h-[62vh] bg-[color:var(--ink)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/films/observer-poster.webp"
              alt="The Observer v8: aerial light breaking over the Capitol"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <p className="absolute bottom-0 left-0 right-0 border-t border-[color:var(--hairline-dark)] bg-[color:var(--ink)]/80 px-5 py-3 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.14em] text-[color:var(--offwhite)]">
              02 / Clip Factory /// The Observer v8
            </p>
          </div>
        </div>
      </section>

      <section className="band-dark border-b border-[color:var(--hairline-dark)]">
        <div className="mx-auto grid max-w-[1440px] sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className="border-b border-[color:var(--hairline-dark)] px-5 py-6 hover:bg-[color:var(--charcoal)] sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
            >
              <p className="index-num text-[2.2rem]">{project.index}</p>
              <p className="mt-4 font-[family-name:var(--font-heading)] text-[1.7rem] font-bold uppercase leading-none">
                {project.title}
              </p>
              <p className="label mt-3">{project.classification}</p>
              <span className="mt-5 inline-block font-[family-name:var(--font-mono)] text-[0.72rem] tracking-[0.12em] text-[color:var(--signal-light)]">
                Open ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band-dark border-b border-[color:var(--hairline-dark)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="border-b border-[color:var(--hairline-dark)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">Flagship</p>
            <p className="index-num mt-4 text-[clamp(5rem,12vw,9rem)]">01</p>
            <h2 className="display mt-4 text-[clamp(3rem,6vw,5.4rem)]">CSG PRO</h2>
            <p className="mt-6 max-w-[40ch] text-[1.05rem] leading-relaxed text-[color:rgba(244,243,238,0.74)]">
              {flagship.summary} The work is a methodology and a product.
            </p>
            <div className="mt-8 grid grid-cols-7 gap-px bg-[color:var(--hairline-dark)]">
              {['01', '02', '03', '04', '05', '06', '07'].map((n) => (
                <div key={n} className="bg-[color:var(--ink)] px-1 py-3 text-center font-[family-name:var(--font-mono)] text-[0.62rem] text-[color:var(--signal)]">
                  {n}
                </div>
              ))}
            </div>
            <Link href={flagship.href} className="btn btn-signal mt-8">
              Read the case study ↗
            </Link>
          </div>
          <Link href={flagship.href} className="block bg-[color:var(--charcoal)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={flagship.leadImage} alt={flagship.leadAlt} className="h-full w-full object-cover object-top" />
          </Link>
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-end justify-between border-b border-[color:var(--hairline-light)] px-5 py-6">
            <div>
              <p className="label">Selected work</p>
              <h2 className="display mt-2 text-[clamp(2.4rem,5vw,4rem)]">02 — 04</h2>
            </div>
            <p className="label hidden sm:block">{'/// atmosphere from the work'}</p>
          </div>
          <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
            <Link href={clip.href} className="group relative min-h-[420px] border-b border-[color:var(--hairline-light)] lg:row-span-2 lg:border-b-0 lg:border-r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={clip.cardImage} alt={clip.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="label text-[color:var(--signal-light)]">02 / Clip Factory</p>
                <h3 className="display mt-2 text-[2.6rem]">The Observer</h3>
              </div>
            </Link>
            <Link href={durindal.href} className="group relative min-h-[240px] border-b border-[color:var(--hairline-light)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={durindal.cardImage} alt={durindal.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-4 text-[color:var(--offwhite)]">
                <p className="label text-[color:var(--signal-light)]">03 / Durindal</p>
                <h3 className="display mt-1 text-[2.1rem]">Brand system</h3>
              </div>
            </Link>
            <Link href={nordlys.href} className="group relative min-h-[280px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={nordlys.cardImage} alt={nordlys.cardAlt} className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-4 text-[color:var(--offwhite)]">
                <p className="label text-[color:var(--signal-light)]">04 / NORDLYS</p>
                <h3 className="display mt-1 text-[2.1rem]">Spec campaign</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border-b border-[color:var(--hairline-dark)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">Perspective</p>
            <h2 className="display mt-4 text-[clamp(2.8rem,6vw,5.2rem)]">
              Judgment formed
              <br />
              in regulated
              <br />
              environments<span className="text-[color:var(--signal)]">.</span>
            </h2>
          </div>
          <ol>
            {[
              ['01', '10+ years in regulated healthcare', 'Briefing, craft, and review that have to hold up when communication must be precise.'],
              ['02', 'AI Pioneers program', 'Internal exploration of professional AI integration, made visible through independent systems.'],
              ['03', 'Confidentiality and public proof', 'Selected healthcare work stays unpublished. The independent projects are the public evidence of method.'],
            ].map(([n, title, body]) => (
              <li key={n} className="border-b border-[color:var(--hairline-dark)] px-5 py-6 last:border-b-0 lg:px-8">
                <p className="label">
                  <span className="text-[color:var(--signal)]">{n}</span> / {title}
                </p>
                <p className="mt-3 max-w-[46ch] text-[0.98rem] leading-relaxed text-[color:rgba(244,243,238,0.74)]">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="border-t border-[color:var(--hairline-dark)] px-5 py-5 lg:px-8">
          <Link href="/about" className="site-link-on-dark font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.12em]">
            Read the About page ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
