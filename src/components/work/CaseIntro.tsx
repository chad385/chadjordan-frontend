import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/work';

export default function CaseIntro({
  project,
  children,
  visual,
  visualFit = 'cover',
}: {
  project: Project;
  children?: ReactNode;
  visual?: ReactNode;
  visualFit?: 'cover' | 'native';
}) {
  return (
    <header className="border-b border-[color:var(--hairline-light)]">
      <div className={`mx-auto grid max-w-[1440px] lg:grid-cols-[1.05fr_0.95fr] ${visualFit === 'native' ? 'lg:items-start' : ''}`}>
        <div className="border-b border-[color:var(--hairline-light)] px-5 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:py-14">
          <Link href="/work" className="label hover:text-[color:var(--ink)]">
            ← Work
          </Link>
          <p className="index-num mt-8 text-[clamp(4.5rem,12vw,8.5rem)]">{project.index}</p>
          <p className="label mt-4">{project.index} / {project.classification}</p>
          <h1 className="display mt-4 text-[clamp(3.2rem,8vw,6.6rem)]">{project.title}</h1>
          <p className="mt-6 max-w-[62ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
            {project.summary}
          </p>
          <dl className="mt-10 grid gap-px bg-[color:var(--hairline-light)] sm:grid-cols-3">
            <div className="bg-[color:var(--offwhite)] p-4">
              <dt className="label">Role</dt>
              <dd className="mt-2 text-sm leading-snug">{project.role}</dd>
            </div>
            <div className="bg-[color:var(--offwhite)] p-4">
              <dt className="label">Type of project</dt>
              <dd className="mt-2 text-sm leading-snug">{project.classification}</dd>
            </div>
            <div className="bg-[color:var(--offwhite)] p-4">
              <dt className="label">Scope</dt>
              <dd className="mt-2 text-sm leading-snug">{project.scope}</dd>
            </div>
          </dl>
          {children}
        </div>
        <div className={visualFit === 'native' ? 'bg-[color:var(--ink)]' : 'relative min-h-[320px] bg-[color:var(--ink)]'}>
          {visual}
        </div>
      </div>
    </header>
  );
}
