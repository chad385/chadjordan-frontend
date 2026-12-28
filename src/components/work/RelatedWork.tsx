import Link from 'next/link';
import { relatedProjects, type ProjectSlug } from '@/lib/work';

export default function RelatedWork({ slug }: { slug: ProjectSlug }) {
  const related = relatedProjects(slug);

  return (
    <section className="border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-[color:var(--hairline-light)] px-5 py-6">
          <p className="label">Related work ///</p>
        </div>
        <ul className="grid md:grid-cols-2 xl:grid-cols-4">
          {related.map((project) => (
            <li
              key={project.slug}
              className="border-b border-[color:var(--hairline-light)] md:border-r md:[&:nth-child(2n)]:border-r-0 xl:border-b-0 xl:[&:nth-child(2n)]:border-r xl:last:border-r-0"
            >
              <Link href={project.href} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-[color:var(--ink)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.cardImage}
                    alt={project.cardAlt}
                    className={`h-full w-full ${project.cardFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                  />
                </div>
                <div className="px-5 py-5">
                  <p className="label">{project.index} / {project.title}</p>
                  <h2 className="display mt-2 text-[2rem]">{project.title}</h2>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
