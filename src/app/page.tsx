import Link from 'next/link';
import { CLIP_FACTORY_STAGES, PROJECTS } from '@/lib/work';
import { HOME_EXPERIENCE, HOME_SUPPORTING, SITE_DESCRIPTION } from '@/lib/site';
import { publicPageMetadata } from '@/lib/page-metadata';
import TrackRecord from '@/components/work/TrackRecord';

export const metadata = publicPageMetadata({
  title: 'Creative director. Applied AI and creative systems.',
  description: SITE_DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  const flagship = PROJECTS[0];
  const clip = PROJECTS[1];
  const durindal = PROJECTS[2];
  const nordlys = PROJECTS[3];
  const ifICould = PROJECTS[4];

  return (
    <main>
      <section className="relative isolate min-h-[78svh] overflow-hidden border-b border-[color:var(--ink)] bg-[color:var(--ink)] lg:min-h-[86svh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/nordlys/nordlys-03-hero-landscape-fog.webp"
          alt="NORDLYS landscape: a figure walking into fog across a dark plateau"
          className="absolute inset-0 h-full w-full object-cover object-[34%_48%] lg:object-[center_38%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,12,0.78)_0%,rgba(11,11,12,0.42)_46%,rgba(11,11,12,0.12)_78%,rgba(11,11,12,0.08)_100%)] lg:bg-[linear-gradient(90deg,rgba(11,11,12,0.86)_0%,rgba(11,11,12,0.62)_38%,rgba(11,11,12,0.22)_68%,rgba(11,11,12,0.1)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,12,0.42)_0%,rgba(11,11,12,0.18)_28%,rgba(11,11,12,0.55)_68%,rgba(11,11,12,0.9)_100%)] lg:bg-[linear-gradient(180deg,rgba(11,11,12,0.28)_0%,rgba(11,11,12,0.12)_36%,rgba(11,11,12,0.78)_100%)]" />
        <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-5 py-12 text-[color:var(--offwhite)] lg:min-h-[86svh] lg:px-8 lg:py-16">
          <p className="label home-hero-kicker">Philadelphia region // US + EU</p>
          <h1 className="display mt-5 max-w-[12ch] text-[clamp(3.2rem,8.4vw,7.2rem)]">
            Creative
            <br />
            direction.
            <br />
            Applied AI.
            <br />
            Repeatable
            <br />
            systems<span className="text-[color:var(--signal-light)]">.</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.92)]">
            {HOME_EXPERIENCE}
          </p>
          <p className="mt-3 max-w-[46ch] text-[1.02rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
            {HOME_SUPPORTING}
          </p>
          <div className="mt-7">
            <Link href="/work" className="btn btn-signal">
              View selected work ↗
            </Link>
          </div>
          <p className="mt-5 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.14em] text-[color:rgba(244,243,238,0.72)]">
            04 / NORDLYS /// landscape fog
          </p>
        </div>
      </section>

      <section className="home-breaker border-b border-[color:var(--ink)]">
        <div className="mx-auto grid max-w-[1440px] sm:grid-cols-2 lg:grid-cols-5">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className="home-breaker-cell group border-b px-5 py-6 hover:bg-[color:var(--ink)] hover:text-[color:var(--offwhite)] sm:border-r sm:[&:nth-child(2n)]:border-r-0 sm:last:col-span-2 sm:last:border-r-0 lg:col-span-1 lg:border-b-0 lg:border-r lg:last:col-span-1 lg:last:border-r-0"
            >
              <p className="index-num text-[2.2rem]">{project.index}</p>
              <p className="mt-4 font-[family-name:var(--font-heading)] text-[1.45rem] font-bold uppercase leading-none lg:text-[1.35rem] xl:text-[1.55rem]">
                {project.title}
              </p>
              <p className="label mt-3">
                {project.classification}
              </p>
              <span className="home-breaker-open mt-5 inline-block font-[family-name:var(--font-mono)] text-[0.72rem] tracking-[0.12em]">
                Open ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <TrackRecord />

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-end justify-between border-b border-[color:var(--hairline-light)] px-5 py-6 lg:px-8">
            <div>
              <p className="label">Systems /// 01–02</p>
              <h2 className="display mt-2 text-[clamp(2.4rem,5vw,4rem)]">
                Develop.
                <br />
                Produce<span className="text-[color:var(--signal)]">.</span>
              </h2>
            </div>
            <p className="label hidden sm:block">{'/// systems a team can run'}</p>
          </div>

          <div className="grid border-b border-[color:var(--hairline-light)] lg:grid-cols-2">
            <article className="flex h-full flex-col border-b border-[color:var(--hairline-light)] lg:border-b-0 lg:border-r">
              <div className="flex flex-1 flex-col px-5 py-10 lg:px-8 lg:py-12">
                <p className="label">01 / CSG PRO</p>
                <h3 className="display mt-3 text-[clamp(2.6rem,5vw,4.4rem)]">CSG PRO</h3>
                <p className="mt-4 font-[family-name:var(--font-heading)] text-[1.35rem] font-bold uppercase leading-none tracking-[-0.02em] text-[color:var(--signal-dark)]">
                  Two references. Five words. One locked world.
                </p>
                <p className="mt-5 max-w-[42ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)] lg:min-h-[6.75rem]">
                  {flagship.summary}
                </p>
                <p className="mt-3 font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.12em] text-[color:var(--signal-dark)]">
                  {flagship.role}
                </p>
                <div className="mt-8 grid grid-cols-7 gap-px bg-[color:var(--hairline-light)]">
                  {['01', '02', '03', '04', '05', '06', '07'].map((n) => (
                    <div
                      key={n}
                      className="bg-[color:var(--offwhite)] px-1 py-3 text-center font-[family-name:var(--font-mono)] text-[0.62rem] text-[color:var(--signal-dark)]"
                    >
                      {n}
                    </div>
                  ))}
                </div>
                <Link href={flagship.href} className="btn mt-8 self-start">
                  Read the case study ↗
                </Link>
              </div>
              <Link href={flagship.href} className="mt-auto block border-t border-[color:var(--hairline-light)] bg-[color:var(--ink)]">
                <span className="block aspect-[16/9] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/csg-pro/pan-hero.webp"
                    alt="Watch lifestyle sequence output: coastal overlook with locked subject, light, and wardrobe"
                    width={1376}
                    height={768}
                    className="block h-full w-full object-contain"
                  />
                </span>
              </Link>
            </article>

            <article className="flex h-full flex-col">
              <div className="flex flex-1 flex-col px-5 py-10 lg:px-8 lg:py-12">
                <p className="label">02 / Clip Factory</p>
                <h3 className="display mt-3 text-[clamp(2.6rem,5vw,4.4rem)]">Clip Factory</h3>
                <p className="mt-4 font-[family-name:var(--font-heading)] text-[1.35rem] font-bold uppercase leading-none tracking-[-0.02em] text-[color:var(--signal-dark)]">
                  52 stills. Seven stages. One directed cut.
                </p>
                <p className="mt-5 max-w-[42ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)] lg:min-h-[6.75rem]">
                  {clip.summary}
                </p>
                <p className="mt-3 font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.12em] text-[color:var(--signal-dark)]">
                  {clip.role}
                </p>
                <div className="mt-8 grid grid-cols-7 gap-px bg-[color:var(--hairline-light)]">
                  {CLIP_FACTORY_STAGES.map((stage) => (
                    <div
                      key={stage.n}
                      className="bg-[color:var(--offwhite)] px-1 py-3 text-center font-[family-name:var(--font-mono)] text-[0.62rem] text-[color:var(--signal-dark)]"
                    >
                      {stage.n}
                    </div>
                  ))}
                </div>
                <Link href={clip.href} className="btn mt-8 self-start">
                  Read the case study ↗
                </Link>
              </div>
              <Link href={clip.href} className="mt-auto block border-t border-[color:var(--hairline-light)] bg-[color:var(--ink)]">
                <span className="block aspect-[16/9] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={clip.cardImage}
                    alt={clip.cardAlt}
                    width={1280}
                    height={720}
                    className="block h-full w-full object-contain"
                  />
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-end justify-between border-b border-[color:var(--hairline-light)] px-5 py-6 lg:px-8">
            <div>
              <p className="label">Selected work</p>
              <h2 className="display mt-2 text-[clamp(2.4rem,5vw,4rem)]">03 — 05</h2>
            </div>
            <p className="label hidden sm:block">{'/// client work and independent studies'}</p>
          </div>
          <div className="grid lg:grid-cols-3">
            <Link href={durindal.href} className="group relative min-h-[320px] border-b border-[color:var(--hairline-light)] lg:border-b-0 lg:border-r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={durindal.cardImage} alt={durindal.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">03 / Durindal</p>
                <h3 className="display mt-2 text-[2.2rem]">Client brand, site, film</h3>
              </div>
            </Link>
            <Link href={nordlys.href} className="group relative min-h-[320px] border-b border-[color:var(--hairline-light)] lg:border-b-0 lg:border-r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={nordlys.cardImage} alt={nordlys.cardAlt} className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">04 / NORDLYS</p>
                <h3 className="display mt-2 text-[2.2rem]">Independent spec</h3>
              </div>
            </Link>
            <Link href={ifICould.href} className="group relative min-h-[320px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ifICould.cardImage} alt={ifICould.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">05 / IF I COULD</p>
                <h3 className="display mt-2 text-[2.2rem]">Independent healthcare concept</h3>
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
              environments<span className="text-[color:var(--signal-light)]">.</span>
            </h2>
          </div>
          <ol>
            {[
              ['01', '10+ years in regulated healthcare', 'Briefing, craft, and review that have to hold up when the language has to stay precise. That discipline is why If I Could stays off clinical imagery and keeps the person living with migraine intact.'],
              ['02', 'AI Pioneers program', 'Internal exploration of professional AI integration. CSG PRO and Clip Factory are the systems. NORDLYS and If I Could are the campaigns those systems had to hold.'],
              [
                '03',
                'What a team gets',
                'A director who can lock an AI image world, run a film path from library to cut, carry a client proposition through brand, site, and film, and tell a healthcare story without spectacle.',
              ],
            ].map(([n, title, body]) => (
              <li key={n} className="border-b border-[color:var(--hairline-dark)] px-5 py-6 last:border-b-0 lg:px-8">
                <p className="label">
                  <span className="text-[color:var(--signal-light)]">{n}</span> / {title}
                </p>
                <p className="mt-3 max-w-[46ch] text-[0.98rem] leading-relaxed text-[color:rgba(244,243,238,0.74)]">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="border-t border-[color:var(--hairline-dark)] px-5 py-5 lg:px-8">
          <p className="max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
            CSG PRO locks the world. Clip Factory directs the cut. Durindal carries a client argument through brand,
            site, and film. The cases are the record.
          </p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link href="/about" className="site-link-on-dark font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.12em]">
              Read the About page ↗
            </Link>
            <Link href="/contact" className="site-link-on-dark font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.12em]">
              Contact ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
