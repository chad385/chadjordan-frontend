import type { ReactNode } from 'react';

export default function CaseSection({
  kicker,
  title,
  children,
  tone = 'page',
}: {
  kicker?: string;
  title: string;
  children: ReactNode;
  tone?: 'page' | 'stone';
}) {
  return (
    <section
      className="px-6 py-16 md:py-20 hairline"
      style={tone === 'stone' ? { background: 'var(--stone)' } : undefined}
    >
      <div className="max-w-[1200px] mx-auto">
        {kicker ? <p className="label">{kicker}</p> : null}
        <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-medium tracking-tight max-w-[24ch]">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
