import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';
import TrackRecord from '@/components/work/TrackRecord';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';
import { publicPageMetadata } from '@/lib/page-metadata';

export const metadata = publicPageMetadata({
  title: 'About',
  description:
    'Chad Jordan is a creative director and hands-on designer with more than two decades of experience spanning consumer brands, retail, music and healthcare advertising.',
  path: '/about',
});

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

const FOCUS = [
  ['01', 'Creative direction', 'Durindal: writer, strategist, and creative director across brand, site, and the MOSAIC film.'],
  ['02', 'Design craft', 'Advanced, hands-on traditional design: identity, typography, layout, editorial, and packaging. Monthly Guitar Center magalogs, a 200+ SKU packaging rebrand at VMR Products, and the Peace Love Pickles identity, built by hand in Adobe Creative Suite.'],
  ['03', 'Applied AI', 'CSG PRO holds a set of images in one world. Clip Factory takes a still library to an assembled cut.'],
  ['04', 'Healthcare craft', 'More than a decade of advertising work where briefing, language, and review have to hold up.'],
  ['05', 'Independent systems', 'NORDLYS and If I Could are independent studies, labeled as such, built to show method in public.'],
] as const;

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <div className="border-b border-[color:var(--hairline-light)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">About ///</p>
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
            <div className="mt-10 max-w-[62ch] space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
              {BIO.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="px-5 py-10 lg:px-8 lg:py-16">
            <figure className="w-[min(100%,280px)]">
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
            ['01', 'Healthcare advertising and regulated environments', 'More than a decade of healthcare advertising is the professional foundation: briefing, craft, review, and communication that has to hold up when the language must stay precise. If I Could uses that same restraint.'],
            ['02', 'AI Pioneers', 'I participate in an internal AI Pioneers program exploring professional AI integration. CSG PRO and Clip Factory are the systems. NORDLYS and If I Could are the campaigns those systems had to hold. Durindal is the client brand case.'],
            ['03', 'Confidentiality', 'Selected professional healthcare advertising work is not publicly displayed due to confidentiality obligations. Independent projects show creative capabilities, methods, and current areas of exploration. They are not presented as commissioned client work.'],
          ].map(([n, title, body]) => (
            <article key={n} className="border-b border-[color:var(--hairline-light)] px-5 py-8 md:border-b-0 md:border-r md:last:border-r-0 lg:px-8">
              <p className="index-num text-[2.4rem]">{n}</p>
              <h2 className="display mt-4 text-[2rem]">{title}</h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[color:var(--text-muted)]">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border-b border-[color:var(--hairline-light)] px-5 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:py-12">
            <p className="label">The public record ///</p>
            <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
              The healthcare archive stays confidential. What is public is the method: a locked image world, a directed
              film path, a client brand carried through site and film, and two independent campaigns that show the
              judgment underneath.
            </p>
          </div>
          <div className="flex flex-col justify-end px-5 py-8 lg:px-8 lg:py-12">
            <p className="label">Contact ///</p>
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
