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
  tone?: 'page' | 'panel' | 'dark' | 'stone';
}) {
  const dark = tone === 'dark';
  const panel = tone === 'panel' || tone === 'stone';

  return (
    <section
      className={`border-b border-[color:var(--hairline-light)] px-5 py-14 md:py-16 ${
        dark ? 'band-dark border-[color:var(--hairline-dark)]' : panel ? 'band-panel' : ''
      }`}
    >
      <div className="mx-auto min-w-0 max-w-[1440px]">
        {kicker ? <p className="label">{kicker}</p> : null}
        <h2 className={`display mt-3 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)] [text-wrap:balance] ${dark ? 'text-[color:var(--offwhite)]' : ''}`}>
          {title}
        </h2>
        <div className="mt-8 min-w-0">{children}</div>
      </div>
    </section>
  );
}
