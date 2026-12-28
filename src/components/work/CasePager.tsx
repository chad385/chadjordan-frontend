import Link from 'next/link';
import { adjacentProjects, type ProjectSlug } from '@/lib/work';

export default function CasePager({ slug }: { slug: ProjectSlug }) {
  const { previous, next } = adjacentProjects(slug);

  if (!previous && !next) return null;

  return (
    <nav aria-label="Case study navigation" className="border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
        {previous ? (
          <Link
            href={previous.href}
            className="border-b border-[color:var(--hairline-light)] px-5 py-8 hover:bg-[color:var(--panel)] md:border-b-0 md:border-r lg:px-8"
          >
            <p className="label">Previous /// {previous.index}</p>
            <p className="display mt-3 text-[clamp(1.8rem,4vw,2.8rem)]">{previous.title}</p>
          </Link>
        ) : (
          <div className="hidden border-r border-[color:var(--hairline-light)] md:block" />
        )}
        {next ? (
          <Link href={next.href} className="px-5 py-8 hover:bg-[color:var(--panel)] md:text-right lg:px-8">
            <p className="label">Next /// {next.index}</p>
            <p className="display mt-3 text-[clamp(1.8rem,4vw,2.8rem)]">{next.title}</p>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
      </div>
    </nav>
  );
}
