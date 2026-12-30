import type { Project } from '@/lib/work';

export default function CaseApproach({ project }: { project: Project }) {
  return (
    <section className="border-b border-[color:var(--hairline-light)] bg-[color:var(--lantern-surface)]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-8 lg:py-16">
        <p className="label text-[color:var(--lantern-dark)]">In my words</p>
        <h2 className="display mt-3 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance]">
          How I approached it
        </h2>
        <p className="mt-8 max-w-[66ch] text-[1.28rem] leading-relaxed text-[color:var(--ink)]">
          {project.approach}
        </p>
      </div>
    </section>
  );
}
