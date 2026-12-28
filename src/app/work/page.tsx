import type { Metadata } from 'next';
import ProjectCard from '@/components/work/ProjectCard';
import { PROJECTS } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected work in creative direction, applied AI, and repeatable systems.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  const flagship = PROJECTS.find((project) => project.featured)!;
  const selected = PROJECTS.filter((project) => !project.featured);

  return (
    <main className="px-6 pt-16 pb-24">
      <div className="max-w-[1200px] mx-auto">
        <p className="label">Work</p>
        <h1 className="mt-4 max-w-[16ch] text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.05] tracking-tight">
          Four projects. One professional argument.
        </h1>
        <p className="mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">
          CSG PRO is the flagship. Clip Factory, Durindal, and NORDLYS show how that kind of judgment moves into film,
          brand experience, and commercial art direction.
        </p>

        <div className="mt-16">
          <ProjectCard project={flagship} featured />
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {selected.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}
