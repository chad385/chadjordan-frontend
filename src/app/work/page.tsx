import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';
import { PROJECTS } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';

export const metadata = publicPageMetadata({
  title: 'Work',
  description:
    'Six projects by Chad Jordan, including two AI tools he built, a client branding project, two independent campaigns, and a self-initiated design experiment, with the story behind each one.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8 lg:py-16">
          <p className="label">Six selected projects</p>
          <h1 className="display mt-4 max-w-[16ch] text-[clamp(3.2rem,8vw,6.6rem)] [text-wrap:balance]">
            The projects
            <br />
            and the stories
            <br />
            behind them<span className="text-[color:var(--signal)]">.</span>
          </h1>
          <p className="mt-6 max-w-[66ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
            I made some of these projects for myself and one for a client. First are two AI tools I built: CSG PRO,
            which creates consistent sets of images, and Clip Factory, which turns those images into films. After that
            comes my work for Durindal, followed by two independent campaigns, one for an imaginary outdoor brand and
            one about living alongside someone with migraine, and a self-initiated experiment that treats an old
            Mercedes like a Savile Row suit.
          </p>
        </div>
      </section>

      <section>
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={project.href}
            className="group grid border-b border-[color:var(--hairline-light)] lg:grid-cols-[140px_1fr_1.1fr]"
          >
            <div className="flex items-start border-b border-[color:var(--hairline-light)] px-5 py-6 lg:border-b-0 lg:border-r lg:px-6">
              <span className="index-num text-[3.4rem]">{project.index}</span>
            </div>
            <div className="flex flex-col justify-between border-b border-[color:var(--hairline-light)] px-5 py-6 lg:border-b-0 lg:border-r lg:px-8">
              <div>
                <p className="label">{project.classification}</p>
                <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">{project.title}</h2>
                <p className="mt-4 max-w-[62ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">
                  {project.summary}
                </p>
                <p className="mt-4 font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.12em] text-[color:var(--signal-dark)]">
                  Role: {project.role}
                </p>
              </div>
              <span className="mt-8 font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] text-[color:var(--signal-dark)]">
                View case study ↗
              </span>
            </div>
            <div className="relative min-h-[280px] bg-[color:var(--ink)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.cardImage}
                alt={project.cardAlt}
                className={`absolute inset-0 h-full w-full ${project.cardFit === 'contain' ? 'object-contain' : 'object-cover'}`}
              />
            </div>
          </Link>
        ))}
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border-b border-[color:var(--hairline-light)] px-5 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:py-12">
            <p className="label">Keep reading</p>
            <p className="mt-4 max-w-[62ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
              These six projects are recent work. My About page covers the earlier part of my career, including the
              years I spent designing packaging, magazines and advertising campaigns by hand.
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
