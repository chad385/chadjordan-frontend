import type { Metadata } from 'next';
import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Chad Jordan is a creative professional with more than two decades of experience spanning consumer brands, retail, music and healthcare advertising, including more than a decade in the healthcare industry.',
  alternates: { canonical: '/about' },
};

const BIO = [
  'I’m a creative professional with more than two decades of experience spanning consumer brands, retail, music and healthcare advertising, including more than a decade in the healthcare industry.',
  'My background is rooted in traditional creative development, art direction and visual storytelling, with a current focus on applied AI, creative systems and emerging technology.',
  'I’m particularly interested in how technology can expand creative capabilities without sacrificing judgment, craft or originality.',
  'Alongside my agency work, I build independent creative systems and develop projects that explore new approaches to creative development, production and digital experiences.',
  'I’m based in the Philadelphia region and hold dual U.S. and Croatian citizenship, with eligibility to work in both American and European Union markets.',
] as const;

const RECORD = [
  ['01', 'Location', 'Philadelphia region'],
  ['02', 'Citizenship', 'Dual U.S. and Croatian'],
  ['03', 'Markets', 'American and European Union'],
] as const;

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <div className="border-b border-[color:var(--hairline-light)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">About ///</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5.2rem)]">
              Creative judgment,
              <br />
              with a longer
              <br />
              record behind it<span className="text-[color:var(--signal)]">.</span>
            </h1>
            <div className="mt-10 max-w-[62ch] space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
              {BIO.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="px-5 py-10 lg:px-8 lg:py-16">
            <figure className="w-[min(100%,280px)] border border-[color:var(--hairline-light)] bg-[color:var(--ink)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/about-chad-duotone.webp"
                alt="Chad Jordan"
                width={1152}
                height={864}
                className="block h-auto w-full"
              />
            </figure>

            <p className="label mt-10">Record ///</p>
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
                <span className="text-[color:var(--signal)]">04</span> / Contact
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
            ['01', 'Healthcare advertising and regulated environments', 'The healthcare work is the professional foundation: briefing, craft, review, and communication that has to hold up in complex regulated environments. That discipline carries into the independent systems work.'],
            ['02', 'AI Pioneers', 'I participate in an internal AI Pioneers program exploring professional AI integration. The public work on this site — CSG PRO, Clip Factory, Durindal, and NORDLYS — is where that exploration is made visible.'],
            ['03', 'Confidentiality', 'Selected professional healthcare advertising work is not publicly displayed due to confidentiality obligations. Independent projects are presented to demonstrate creative capabilities, methodologies and areas of ongoing exploration.'],
          ].map(([n, title, body]) => (
            <article key={n} className="border-b border-[color:var(--hairline-light)] px-5 py-8 md:border-b-0 md:border-r md:last:border-r-0 lg:px-8">
              <p className="index-num text-[2.4rem]">{n}</p>
              <h2 className="display mt-4 text-[2rem]">{title}</h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[color:var(--text-muted)]">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
