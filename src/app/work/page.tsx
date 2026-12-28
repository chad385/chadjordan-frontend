import type { Metadata } from 'next';
import Link from 'next/link';
import { PROJECTS } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected work in creative direction, applied AI, and repeatable systems.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8 lg:py-16">
          <p className="label">Work /// 01–05</p>
          <h1 className="display mt-4 max-w-[14ch] text-[clamp(3.2rem,8vw,6.6rem)]">
            Different
            <br />
            challenges.
            <br />
            One approach<span className="text-[color:var(--signal)]">.</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
            CSG PRO is the flagship. Clip Factory, Durindal, NORDLYS, and If I Could show how that kind of judgment
            moves into film, brand experience, commercial art direction, and healthcare awareness.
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
    </main>
  );
}
