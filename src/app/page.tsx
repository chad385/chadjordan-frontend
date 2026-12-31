import Link from 'next/link';
import { CLIP_FACTORY_STAGES, PROJECTS } from '@/lib/work';
import { HOME_EXPERIENCE, HOME_SUPPORTING, SITE_DESCRIPTION } from '@/lib/site';
import { publicPageMetadata } from '@/lib/page-metadata';
import TrackRecord from '@/components/work/TrackRecord';

export const metadata = publicPageMetadata({
  title: 'Creative director. Applied AI. Classic craft.',
  description: SITE_DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  const flagship = PROJECTS[0];
  const clip = PROJECTS[1];
  const durindal = PROJECTS[2];
  const nordlys = PROJECTS[3];
  const ifICould = PROJECTS[4];
  const savileRow = PROJECTS[5];

  return (
    <main>
      <section className="home-hero relative isolate min-h-[78svh] overflow-hidden border-b border-[color:var(--ink)] bg-[color:var(--ink)] lg:min-h-[86svh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/nordlys/nordlys-03-hero-landscape-fog.webp"
          alt="NORDLYS landscape: a figure walking into fog across a dark plateau"
          className="home-hero-image"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,12,0.82)_0%,rgba(11,11,12,0.55)_42%,rgba(11,11,12,0.18)_72%,rgba(11,11,12,0.08)_100%)] lg:bg-[linear-gradient(90deg,rgba(11,11,12,0.92)_0%,rgba(11,11,12,0.74)_34%,rgba(11,11,12,0.28)_58%,rgba(11,11,12,0.08)_78%,rgba(11,11,12,0.04)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,12,0.28)_0%,rgba(11,11,12,0.08)_32%,rgba(11,11,12,0.22)_62%,rgba(11,11,12,0.72)_100%)] lg:bg-[linear-gradient(180deg,rgba(11,11,12,0.28)_0%,rgba(11,11,12,0.1)_36%,rgba(11,11,12,0.62)_100%)]" />
        <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-5 py-12 text-[color:var(--offwhite)] lg:min-h-[86svh] lg:px-8 lg:py-16">
          <p className="label home-hero-kicker">Chad Jordan — Creative director and designer</p>
          <h1 className="display mt-5 max-w-none text-[clamp(2.6rem,11vw,4.2rem)] lg:text-[clamp(4.5rem,7.6vw,7.2rem)]">
            <span className="block lg:whitespace-nowrap">Creative direction.</span>
            <span className="block lg:whitespace-nowrap">Applied AI.</span>
            <span className="block text-[color:var(--accent)] lg:whitespace-nowrap">
              Classic craft<span>.</span>
            </span>
          </h1>
          <p className="home-hero-copy mt-5 text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.92)]">
            {HOME_EXPERIENCE}
          </p>
          <p className="home-hero-copy mt-3 text-[1.02rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
            {HOME_SUPPORTING}
          </p>
          <div className="mt-7">
            <Link href="/work" className="btn btn-signal">
              See my work ↗
            </Link>
          </div>
          <p className="mt-5 max-w-[22ch] font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] text-[color:rgba(244,243,238,0.72)] lg:max-w-none">
            From NORDLYS, my independent spec campaign
          </p>
        </div>
      </section>

      <section className="home-breaker border-b border-[color:var(--ink)]">
        <div className="mx-auto grid max-w-[1440px] sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className="home-breaker-cell group border-b px-5 py-6 hover:bg-[color:var(--ink)] hover:text-[color:var(--offwhite)] sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <p className="index-num text-[2.2rem]">{project.index}</p>
              <p className="mt-4 font-[family-name:var(--font-heading)] text-[1.45rem] font-bold uppercase leading-none lg:text-[1.35rem] xl:text-[1.55rem]">
                {project.title}
              </p>
              <p className="label mt-3">
                {project.classification}
              </p>
              <span className="home-breaker-open mt-5 inline-block font-[family-name:var(--font-mono)] text-[0.72rem] tracking-[0.12em]">
                View ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)] bg-[color:var(--offwhite)]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8 lg:py-16">
          <p className="label"><span className="mark-accent">Hello</span></p>
          <h2 className="display mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
            Carpets, grocery ads, guitars and sandwiches<span className="text-[color:var(--signal)]">.</span>
          </h2>
          <p className="mt-6 max-w-[62ch] text-[1.08rem] leading-relaxed text-[color:var(--ink)]">
            I&apos;m Chad, and over the past twenty-plus years my work has taken me from advertising agencies to
            in-house teams and a business of my own. I&apos;ve made images and ads for handmade carpets in New York, a
            grocery chain in Phoenix, a music store in California and a sandwich shop I co-founded with my wife in New Jersey, and
            I&apos;ve spent more than a decade in healthcare advertising. I still love doing the traditional design
            myself, and these days I also build AI tools that help me and other creative people work with the same care.
          </p>
          <p className="mt-6">
            <Link href="/about" className="site-link font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.12em]">
              More about me ↗
            </Link>
          </p>
        </div>
      </section>

      <TrackRecord />

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-end justify-between border-b border-[color:var(--hairline-light)] px-5 py-6 lg:px-8">
            <div>
              <p className="label">AI tools I built</p>
              <h2 className="display mt-2 max-w-[16ch] text-[clamp(2.4rem,5vw,4rem)] [text-wrap:balance]">
                I built my own
                <br />
                creative tools<span className="text-[color:var(--signal)]">.</span>
              </h2>
            </div>
            <p className="label hidden sm:block">For still images and for film</p>
          </div>

          <div className="grid border-b border-[color:var(--hairline-light)] lg:grid-cols-2">
            <article className="flex h-full flex-col border-b border-[color:var(--hairline-light)] lg:border-b-0 lg:border-r">
              <div className="flex flex-1 flex-col px-5 py-10 lg:px-8 lg:py-12">
                <p className="label">01 / CSG PRO</p>
                <h3 className="display mt-3 text-[clamp(2.6rem,5vw,4.4rem)]">CSG PRO</h3>
                <p className="mt-4 font-[family-name:var(--font-heading)] text-[1.35rem] font-bold uppercase leading-none tracking-[-0.02em] text-[color:var(--signal-dark)]">
                  One shoot&apos;s worth of pictures, all from one world
                </p>
                <p className="mt-5 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)] lg:min-h-[6.75rem]">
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
                  Read the story ↗
                </Link>
              </div>
              <Link href={flagship.href} className="mt-auto block border-t border-[color:var(--hairline-light)] bg-[color:var(--ink)]">
                <span className="block aspect-[16/9] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/csg-pro/pan-hero.webp"
                    alt={flagship.cardAlt}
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
                  From a folder of stills to a finished film
                </p>
                <p className="mt-5 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)] lg:min-h-[6.75rem]">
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
                  Read the story ↗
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
              <p className="label">Selected work — 03 to 06</p>
              <h2 className="display mt-2 max-w-[18ch] text-[clamp(2.2rem,5vw,3.6rem)] [text-wrap:balance]">
                Four campaigns, each with its own story
              </h2>
            </div>
            <p className="label hidden max-w-[36ch] text-right sm:block">Work for a client, and projects I started myself</p>
          </div>
          <div className="grid lg:grid-cols-2">
            <Link href={durindal.href} className="group relative min-h-[460px] border-b border-[color:var(--hairline-light)] lg:border-r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={durindal.cardImage} alt={durindal.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">03 / Durindal</p>
                <h3 className="display mt-2 text-[clamp(1.7rem,2.4vw,2.2rem)]">Building a brand for an intelligence firm</h3>
                <p className="mt-3 max-w-[36ch] text-[0.95rem] leading-relaxed text-[color:rgba(244,243,238,0.82)]">
                  I wrote and directed the brand, website and film for Durindal.
                </p>
              </div>
            </Link>
            <Link href={nordlys.href} className="group relative min-h-[460px] border-b border-[color:var(--hairline-light)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={nordlys.cardImage} alt={nordlys.cardAlt} className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">04 / NORDLYS</p>
                <h3 className="display mt-2 text-[clamp(1.7rem,2.4vw,2.2rem)]">A parka for the end of the map</h3>
                <p className="mt-3 max-w-[36ch] text-[0.95rem] leading-relaxed text-[color:rgba(244,243,238,0.82)]">
                  An independent spec campaign for an imaginary outdoor brand, with still photos and a vertical film.
                </p>
              </div>
            </Link>
            <Link href={ifICould.href} className="group relative min-h-[460px] border-b border-[color:var(--hairline-light)] lg:border-b-0 lg:border-r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ifICould.cardImage} alt={ifICould.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">05 / IF I COULD</p>
                <h3 className="display mt-2 text-[clamp(1.7rem,2.4vw,2.2rem)]">Migraine, seen by the person who loves them</h3>
                <p className="mt-3 max-w-[36ch] text-[0.95rem] leading-relaxed text-[color:rgba(244,243,238,0.82)]">
                  An independent migraine-awareness concept told through the partner of someone living with migraine.
                </p>
              </div>
            </Link>
            <Link href={savileRow.href} className="group relative min-h-[460px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={savileRow.cardImage} alt={savileRow.cardAlt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-[color:var(--ink)]/82 px-5 py-5 text-[color:var(--offwhite)]">
                <p className="font-[family-name:var(--font-mono)] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[color:var(--signal-light)]">06 / The Savile Row Trash Can</p>
                <h3 className="display mt-2 text-[clamp(1.7rem,2.4vw,2.2rem)]">Born in Alabama. Tailored in London.</h3>
                <p className="mt-3 max-w-[36ch] text-[0.95rem] leading-relaxed text-[color:rgba(244,243,238,0.82)]">
                  A self-initiated experiment: an Alabama-built ML350, tailored like a Savile Row suit.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border-b border-[color:var(--hairline-dark)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">How I work</p>
            <h2 className="display mt-4 max-w-[14ch] text-[clamp(2.8rem,6vw,5.2rem)] [text-wrap:balance]">
              Old-fashioned craft,
              <br />
              newfangled
              <br />
              tools<span className="text-[color:var(--accent)]">.</span>
            </h2>
          </div>
          <ol>
            {[
              ['01', 'Choosing words with care', 'More than a decade in healthcare advertising taught me to choose words carefully, because the people reading them may be dealing with something difficult. I brought that same care to If I Could, my migraine-awareness project, where I avoided medical imagery and treated the person with migraine with respect.'],
              ['02', 'Showing other creatives how to use AI', "I'm part of an internal group at my agency that explores how to use AI in professional creative work, and I've led training to show other creatives how these tools fit into their day. The tools on this site are ones I built myself, and I tested them by making complete campaigns."],
              [
                '03',
                'Starting from where a brand already is',
                'When I join a project, I start by learning what makes the brand itself and how the team already works. From there, I can direct the idea, do the design by hand or set up AI tools, and make sure the finished work still feels like that brand.',
              ],
            ].map(([n, title, body]) => (
              <li key={n} className="border-b border-[color:var(--hairline-dark)] px-5 py-6 last:border-b-0 lg:px-8">
                <p className="label">
                  <span className="text-[color:var(--signal-light)]">{n}</span> / {title}
                </p>
                <p className="mt-3 max-w-[62ch] text-[0.98rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="border-t border-[color:var(--hairline-dark)] px-5 py-5 lg:px-8">
          <p className="max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
            If you&apos;d like to know more about me, my About page tells the longer story of where I&apos;ve worked and
            what I&apos;ve made along the way.
          </p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link href="/about" className="site-link-on-dark font-[family-name:var(--font-mono)] text-[0.74rem] uppercase tracking-[0.12em]">
              More about me ↗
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
