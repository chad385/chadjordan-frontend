'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';

export default function Footer() {
  const pathname = usePathname();
  const showClose = pathname !== '/contact';

  return (
    <footer>
      {showClose ? (
        <section className="band-dark border-t border-[color:var(--hairline-dark)]">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.2fr_0.8fr]">
            <div className="border-b border-[color:var(--hairline-dark)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
              <p className="label">Contact ///</p>
              <h2 className="display mt-4 text-[clamp(3.2rem,8vw,6.4rem)]">
                Direct line<span className="text-[color:var(--signal-light)]">.</span>
              </h2>
            </div>
            <div className="flex flex-col justify-between px-5 py-10 lg:px-8 lg:py-16">
              <p className="font-[family-name:var(--font-heading)] text-5xl leading-none text-[color:var(--signal-light)]">+</p>
              <ul className="mt-10 space-y-4 font-[family-name:var(--font-mono)] text-[0.82rem] tracking-[0.08em] uppercase">
                <li>
                  <a className="site-link-on-dark" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a className="site-link-on-dark" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <ResumeLink className="site-link-on-dark" />
                </li>
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <div className="border-t border-[color:var(--hairline-light)] bg-[color:var(--offwhite)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-4 font-[family-name:var(--font-mono)] text-[0.68rem] tracking-[0.12em] uppercase text-[color:var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="text-[color:var(--ink)]">
            Chad Jordan
          </Link>
          <p>Philadelphia region // US + EU</p>
          <ul className="flex gap-5">
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
