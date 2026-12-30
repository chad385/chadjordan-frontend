import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';
import TrackRecord from '@/components/work/TrackRecord';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';
import { publicPageMetadata } from '@/lib/page-metadata';

export const metadata = publicPageMetadata({
  title: 'About',
  description:
    'Meet Chad Jordan, a creative director and hands-on designer who has worked across consumer brands, retail, music and healthcare advertising for more than twenty years.',
  path: '/about',
});

const BIO = [
  "I'm a creative director and a hands-on designer, and I've been doing this work for more than twenty years. I started in branding in Washington, DC, and since then I've worked in advertising in Fort Lauderdale, for a carpet and hotel company in New York, for grocery and music retailers in Phoenix and California, and on packaging and digital work in Miami and Chicago.",
  "I learned my craft through traditional design and art direction, working on identity, typography, editorial layouts and packaging. I still do a lot of that work myself in Adobe Creative Suite. For more than a decade I've also worked in healthcare advertising, where I've learned to be precise and to think carefully about the people on the receiving end.",
  'Between 2018 and 2023 my wife and I co-founded Peace Love Pickles, an independent sandwich business in New Jersey, and I designed its brand. Running a business with someone else gave me a different view of creative work, because I was responsible for the business as well as for how it looked.',
  "Lately I've been building my own AI tools, CSG PRO for creating consistent sets of images and Clip Factory for turning still images into films, and I've used them on projects like the brand work for Durindal. I like what these tools make possible, and I think they work best in the hands of people who already know how to judge a good idea and care about the details. I'm interested in helping brands and creative teams make that transition.",
  "I'm based in the Philadelphia region, where I live with my family, and I'm a dual citizen of the United States and Croatia, so I'm eligible to work in both the US and the European Union.",
] as const;

const RECORD = [
  ['01', 'Citizenship', 'Dual U.S. and Croatian'],
  ['02', 'Markets', 'American and European Union'],
] as const;

const FOCUS = [
  ['01', 'Creative direction', 'For Durindal, an intelligence and investigations firm, I wrote the strategy and copy and directed the brand, website and film.'],
  ['02', 'Design craft', "I'm an advanced, hands-on traditional designer, working in identity, typography, layout, editorial design and packaging. My work includes monthly magazine-style catalogs for Guitar Center, packaging for a rebrand of more than 200 products at VMR Products and the identity for Peace Love Pickles, made by hand in Adobe Creative Suite."],
  ['03', 'Applied AI', 'I built CSG PRO to create sets of AI images that look like they came from the same photo shoot. I built Clip Factory to turn those still images into films.'],
  ['04', 'Healthcare craft', "I've worked in healthcare advertising for more than a decade, helping develop national TV campaigns and launch campaigns for new brands."],
  ['05', 'My own projects', 'I started NORDLYS and If I Could myself, without clients, to try out new ideas and to show publicly how I work.'],
] as const;

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <div className="border-b border-[color:var(--hairline-light)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">About me</p>
            <h1 className="display mt-4 max-w-[12ch] text-[clamp(2.8rem,6vw,5.2rem)]">
              Creative
              <br />
              director.
              <br />
              Hands-on
              <br />
              designer.
              <br />
              Applied AI<span className="text-[color:var(--signal)]">.</span>
            </h1>
            <div className="mt-10 max-w-[62ch] space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
              {BIO.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 grid gap-px bg-[color:var(--hairline-light)] sm:grid-cols-2">
              {FOCUS.map(([n, title, body], index) => (
                <article
                  key={n}
                  className={`bg-[color:var(--offwhite)] p-4${index === FOCUS.length - 1 ? ' sm:col-span-2' : ''}`}
                >
                  <p className="label">
                    <span className="text-[color:var(--signal)]">{n}</span> / {title}
                  </p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-[color:var(--text-muted)]">{body}</p>
                </article>
              ))}
            </div>
            <div className="mt-10">
              <TrackRecord heading={false} />
            </div>
          </div>

          <aside className="px-5 py-10 lg:px-8 lg:py-16">
            <p className="label">At a glance</p>
            <dl className="mt-8">
              {RECORD.map(([n, label, value]) => (
                <div key={n} className="border-t border-[color:var(--hairline-light)] py-5">
                  <dt className="label">
                    <span className="text-[color:var(--signal)]">{n}</span> / {label}
                  </dt>
                  <dd className="mt-3 font-[family-name:var(--font-heading)] text-[1.7rem] font-bold uppercase leading-none tracking-[-0.02em]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-[color:var(--hairline-light)] pt-5">
              <p className="label">
                <span className="text-[color:var(--signal)]">03</span> / Contact
              </p>
              <ul className="mt-4 space-y-3 font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.08em]">
                <li>
                  <a className="site-link" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a className="site-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <ResumeLink className="site-link" />
                </li>
                <li>
                  <Link className="site-link" href="/contact">
                    Contact page ↗
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-3">
          {[
            ['01', 'What healthcare taught me', "In healthcare, a campaign passes through many rounds of review, and the language has to be accurate at every step. Working that way for more than ten years made me careful about what I promise an audience. You'll see some of that restraint in If I Could."],
            ['02', 'Sharing what I learn about AI', "At my agency, I'm part of an internal program that explores how creative teams can use AI, and I've led training sessions on practical uses for these tools. I think the best way to bring people along is to show them finished work and explain, in ordinary language, how it was made."],
            ['03', "Why some of my work isn't here", "A lot of my healthcare work is confidential, so I can't show it here. The independent projects on this site give you a sense of how I work today, and each one is labeled so you know it wasn't commissioned by a client."],
          ].map(([n, title, body]) => (
            <article key={n} className="border-b border-[color:var(--hairline-light)] px-5 py-8 md:border-b-0 md:border-r md:last:border-r-0 lg:px-8">
              <p className="index-num text-[2.4rem]">{n}</p>
              <h2 className="display mt-4 max-w-[16ch] text-[2rem] [text-wrap:balance]">{title}</h2>
              <p className="mt-4 max-w-[62ch] text-[0.98rem] leading-relaxed text-[color:var(--text-muted)]">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border-b border-[color:var(--hairline-light)] px-5 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:py-12">
            <p className="label">More about my career</p>
            <p className="mt-4 max-w-[62ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
              My résumé has the full list of places I&apos;ve worked, if you&apos;d like to read more.
            </p>
          </div>
          <div className="flex flex-col justify-end px-5 py-8 lg:px-8 lg:py-12">
            <p className="label">Get in touch</p>
            <ul className="mt-4 space-y-3 font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.08em]">
              <li>
                <Link className="site-link" href="/contact">
                  Contact ↗
                </Link>
              </li>
              <li>
                <ResumeLink className="site-link" />
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
