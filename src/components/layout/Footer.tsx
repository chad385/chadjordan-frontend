import Link from 'next/link';
import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="px-6 pt-16 pb-12 hairline">
      <div className="max-w-[1200px] mx-auto">
        <p className="label">Contact</p>
        <p className="mt-4 text-[1.35rem] md:text-[1.6rem] leading-snug max-w-[22ch] font-medium">
          For professional conversations.
        </p>
        <ul className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-8 text-[1rem]">
          <li>
            <a className="site-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </li>
          <li>
            <a className="site-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <ResumeLink className="site-link" />
          </li>
        </ul>

        <div className="mt-14 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hairline">
          <Link href="/" className="font-medium">
            Chad Jordan
          </Link>
          <p className="text-sm text-[color:var(--text-muted)]">Philadelphia region, USA</p>
          <ul className="flex gap-6 text-sm text-[color:var(--text-muted)]">
            <li><Link className="hover:text-[color:var(--charcoal)]" href="/work">Work</Link></li>
            <li><Link className="hover:text-[color:var(--charcoal)]" href="/about">About</Link></li>
            <li><Link className="hover:text-[color:var(--charcoal)]" href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
