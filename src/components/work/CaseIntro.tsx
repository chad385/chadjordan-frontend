import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/work';

export default function CaseIntro({
  project,
  children,
}: {
  project: Project;
  children?: ReactNode;
}) {
  return (
    <header className="px-6 pt-16 pb-12 md:pt-20">
      <div className="max-w-[1200px] mx-auto">
        <Link href="/work" className="label hover:text-[color:var(--charcoal)]">
          ← Work
        </Link>
        <p className="label mt-8">{project.classification}</p>
        <h1 className="mt-4 text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.05] tracking-tight">
          {project.title}
        </h1>
        <p className="mt-6 max-w-[58ch] text-[1.12rem] leading-relaxed text-[color:var(--text-muted)]">
          {project.summary}
        </p>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2 max-w-[720px]">
          <div>
            <dt className="label">Role</dt>
            <dd className="mt-2">{project.role}</dd>
          </div>
          <div>
            <dt className="label">Classification</dt>
            <dd className="mt-2">{project.classification}</dd>
          </div>
        </dl>
        {children}
      </div>
    </header>
  );
}
