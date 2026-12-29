import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';
import { PROJECTS } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';

export const metadata = publicPageMetadata({
  title: 'Work',
  description:
    'Five projects in creative direction, applied AI, and creative systems. Each case names the problem, the role, and how the work applies to a creative team.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8 lg:py-16">
          <p className="label">Work /// 01–05</p>
          <h1 className="display mt-4 max-w-[14ch] text-[clamp(3.2rem,8vw,6.6rem)]">
            What each
            <br />
            project
            <br />
            shows<span className="text-[color:var(--signal)]">.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
            Each case names the problem, the role, and the evidence. CSG PRO locks a world from a short brief. Clip
            Factory takes 52 stills to a directed cut. Durindal is client brand, site, and film. NORDLYS and If I Could
            are independent.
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
                <p className="mt-4 max-w-[46ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">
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
            <p className="label">The record ///</p>
            <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
              Two systems, one client brand, two independent studies. The work shows a director who can lock a world,
              run a production path, and tell a healthcare story with restraint.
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
