import { TRACK_RECORD } from '@/lib/track-record';

export default function TrackRecord({
  heading = true,
}: {
  heading?: boolean;
}) {
  const list = (
    <ol className={`grid ${heading ? 'md:grid-cols-2' : 'mt-4 gap-px bg-[color:var(--hairline-light)] sm:grid-cols-2'}`}>
      {TRACK_RECORD.map((item) => (
        <li
          key={item.n}
          className={
            heading
              ? 'border-b border-[color:var(--hairline-light)] px-5 py-6 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:px-8'
              : 'bg-[color:var(--offwhite)] p-4'
          }
        >
          <p className="label">
            <span className="text-[color:var(--signal)]">{item.n}</span> / {item.title}
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-[color:var(--text-muted)]">{item.body}</p>
        </li>
      ))}
    </ol>
  );

  if (!heading) {
    return (
      <div>
        <p className="label">Some of the places I&apos;ve worked</p>
        <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">
          Track record<span className="text-[color:var(--lantern-dark)]">.</span>
        </h2>
        {list}
      </div>
    );
  }

  return (
    <section className="border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-[color:var(--hairline-light)] px-5 py-6 lg:px-8">
          <p className="label">Some of the places I&apos;ve worked</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,5vw,3.6rem)]">
            Track record<span className="text-[color:var(--lantern-dark)]">.</span>
          </h2>
        </div>
        {list}
      </div>
    </section>
  );
}
