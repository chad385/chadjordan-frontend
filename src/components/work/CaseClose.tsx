import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';

export default function CaseClose({ note }: { note: string }) {
  return (
    <section className="border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.2fr_0.8fr]">
        <div className="border-b border-[color:var(--hairline-light)] px-5 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:py-12">
          <p className="label">For a creative team ///</p>
          <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">{note}</p>
        </div>
        <div className="flex flex-col justify-end px-5 py-8 lg:px-8 lg:py-12">
          <p className="label">Contact ///</p>
          <ul className="mt-4 space-y-3 font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.08em]">
            <li>
              <Link className="site-link" href="/contact">
                Contact ↗
              </Link>
            </li>
            <li>
              <ResumeLink className="site-link" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
