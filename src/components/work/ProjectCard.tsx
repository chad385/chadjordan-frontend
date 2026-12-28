import Link from 'next/link';
import type { Project } from '@/lib/work';

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Link href={project.href} className="group block">
      <div
        className={`overflow-hidden bg-[color:var(--stone)] ${featured ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cardImage}
          alt={project.cardAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="pt-4">
        <p className="label">{project.kicker} · {project.classification}</p>
        <h3 className="mt-2 text-[1.45rem] font-medium tracking-tight">{project.title}</h3>
        <p className="mt-2 text-[0.98rem] leading-relaxed text-[color:var(--text-muted)] max-w-[46ch]">
          {project.summary}
        </p>
        <span className="site-link mt-3 inline-block text-sm">View case study</span>
      </div>
    </Link>
  );
}
