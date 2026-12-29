import type { Project } from '@/lib/work';

export default function WhatThisShows({ project }: { project: Project }) {
  return (
    <section className="border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-3 border-b border-[color:var(--hairline-light)] px-5 py-6 sm:flex-row sm:items-end sm:justify-between lg:px-8">
          <div>
            <p className="label">What this shows /// Applies to</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">On a creative team</h2>
          </div>
          <p className="label max-w-[36ch] sm:text-right">{project.role}</p>
        </div>
        <ol className={`grid ${project.appliesTo.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {project.appliesTo.map((line, index) => (
            <li
              key={line}
              className={`border-b border-[color:var(--hairline-light)] px-5 py-6 lg:border-b-0 lg:border-r lg:px-8 lg:last:border-r-0 ${
                project.appliesTo.length === 3
                  ? ''
                  : 'md:border-r md:[&:nth-child(2n)]:border-r-0'
              }`}
            >
              <p className="label">
                <span className="text-[color:var(--signal)]">{String(index + 1).padStart(2, '0')}</span>
              </p>
              <p className="mt-3 max-w-[42ch] text-[1.02rem] leading-relaxed text-[color:var(--text-muted)]">{line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
