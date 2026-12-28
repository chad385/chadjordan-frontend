import type { Metadata } from 'next';
import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Chad Jordan is a creative professional with more than a decade of healthcare advertising experience, working across applied AI and creative systems.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main className="px-6 pt-16 pb-24">
      <div className="max-w-[1200px] mx-auto grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <figure>
          <div className="overflow-hidden bg-[color:var(--stone)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/home/about-chad.webp"
              alt="Chad Jordan at the desk, working through storyboards and studies"
              className="w-full h-auto"
            />
          </div>
        </figure>

        <div>
          <p className="label">About</p>
          <h1 className="mt-4 text-[clamp(2.1rem,4.5vw,3.4rem)] font-medium leading-[1.08] tracking-tight">
            Creative judgment, with a longer professional record behind it.
          </h1>
          <div className="mt-8 space-y-5 text-[1.08rem] leading-relaxed text-[color:var(--text-muted)] max-w-[58ch]">
            <p>
              I’m a creative professional with more than a decade of experience in healthcare advertising. My background
              is rooted in traditional creative development, with an evolving focus on applied AI, creative systems and
              emerging technology.
            </p>
            <p>
              I’m particularly interested in how emerging technologies can expand creative capabilities without
              sacrificing judgment, craft or originality.
            </p>
            <p>
              Alongside my agency work, I develop independent projects that explore new approaches to creative
              development, visual storytelling and digital experiences.
            </p>
            <p>
              I’m based in the Philadelphia region and hold dual U.S. and Croatian citizenship, with eligibility to work
              in both American and European Union markets.
            </p>
          </div>

          <section className="mt-12">
            <h2 className="text-xl font-medium">Healthcare advertising and regulated environments</h2>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-[color:var(--text-muted)]">
              The healthcare work is the professional foundation: briefing, craft, review, and communication that has to
              hold up in complex regulated environments. That discipline carries into the independent systems work.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-medium">AI Pioneers</h2>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-[color:var(--text-muted)]">
              I participate in an internal AI Pioneers program exploring professional AI integration. The public work on
              this site — CSG PRO, Clip Factory, Durindal, and NORDLYS — is where that exploration is made visible.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-medium">Confidentiality</h2>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-[color:var(--text-muted)]">
              Selected professional healthcare advertising work is not publicly displayed due to confidentiality
              obligations. Independent projects are presented to demonstrate creative capabilities, methodologies and
              areas of ongoing exploration.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-medium">Contact</h2>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a className="site-link" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a className="site-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <ResumeLink className="site-link" />
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
