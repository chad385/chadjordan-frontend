import Link from 'next/link';
import { relatedProjects, type ProjectSlug } from '@/lib/work';

export default function RelatedWork({ slug }: { slug: ProjectSlug }) {
  const related = relatedProjects(slug);

  return (
    <section className="px-6 py-20 hairline">
      <div className="max-w-[1200px] mx-auto">
        <p className="label">Related work</p>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {related.map((project) => (
            <li key={project.slug}>
              <Link href={project.href} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-[color:var(--stone)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.cardImage}
                    alt={project.cardAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="label mt-4">{project.classification}</p>
                <h2 className="mt-2 text-xl font-medium">{project.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
