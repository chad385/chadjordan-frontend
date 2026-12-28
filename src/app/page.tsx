import type { Metadata } from 'next';
import Link from 'next/link';
import ProjectCard from '@/components/work/ProjectCard';
import ResumeLink from '@/components/contact/ResumeLink';
import { PROJECTS } from '@/lib/work';
import {
  CONTACT_EMAIL,
  HOME_HEADLINE,
  HOME_SUPPORTING,
  LINKEDIN_URL,
  LOCATION_LINE,
  SITE_DESCRIPTION,
} from '@/lib/site';

export const metadata: Metadata = {
  title: 'Creative direction, applied AI, and repeatable systems.',
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const flagship = PROJECTS.find((project) => project.featured)!;
  const selected = PROJECTS.filter((project) => !project.featured);

  return (
    <main>
      <section className="px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <p className="label">{LOCATION_LINE}</p>
          <h1 className="mt-6 max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-tight">
            {HOME_HEADLINE}
          </h1>
          <p className="mt-7 max-w-[46ch] text-[1.15rem] leading-relaxed text-[color:var(--text-muted)]">
            {HOME_SUPPORTING}
          </p>
          <div className="mt-10">
            <Link href="/work" className="site-link text-[1.02rem]">
              View selected work
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20 hairline" style={{ background: 'var(--stone)' }}>
        <div className="max-w-[1200px] mx-auto">
          <p className="label">Flagship</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <Link href={flagship.href} className="block overflow-hidden bg-[color:var(--charcoal)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={flagship.cardImage}
                alt={flagship.cardAlt}
                className="w-full h-auto"
              />
            </Link>
            <div>
              <p className="pill">CSG PRO</p>
              <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-[1.1] tracking-tight">
                Creative systems and applied AI
              </h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)] max-w-[46ch]">
                {flagship.summary} The work is a methodology and a product, not a collection of isolated prompts.
              </p>
              <Link href={flagship.href} className="site-link mt-6 inline-block">
                Read the CSG PRO case study
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <p className="label">Selected work</p>
          <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-medium tracking-tight">
            Three supporting projects
          </h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24 hairline" style={{ background: 'var(--stone)' }}>
        <div className="max-w-[1200px] mx-auto grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="label">Regulated healthcare perspective</p>
            <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-medium tracking-tight max-w-[18ch]">
              Judgment formed in complex, regulated environments.
            </h2>
          </div>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
            <p>
              More than a decade of healthcare advertising work sits behind the independent systems on this site.
              That experience is in briefing, review, and the discipline required when communication has to be precise.
            </p>
            <p>
              Alongside that work, I participate in an internal AI Pioneers program exploring professional AI integration,
              and I build independent creative systems such as CSG PRO and Clip Factory.
            </p>
            <p>
              Selected professional healthcare advertising work is not shown here because of confidentiality obligations.
              The independent projects are the public evidence of method.
            </p>
            <Link href="/about" className="site-link inline-block">
              Read the About page
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <p className="label">Contact</p>
          <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-medium tracking-tight">
            Email, LinkedIn, or résumé.
          </h2>
          <ul className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-8">
            <li><a className="site-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><a className="site-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><ResumeLink className="site-link" /></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
