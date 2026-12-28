'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ResumeLink from '@/components/contact/ResumeLink';

const NAV_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-header sticky top-0 z-50 bg-[color:var(--offwhite)]/95 backdrop-blur-sm border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-stretch">
        <Link
          href="/"
          className="flex items-center border-r border-[color:var(--hairline-light)] px-5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.16em] uppercase"
        >
          Chad Jordan
        </Link>

        <div className="ml-auto hidden items-stretch md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center border-l border-[color:var(--hairline-light)] px-5 font-[family-name:var(--font-mono)] text-[0.72rem] tracking-[0.14em] uppercase ${
                  active ? 'nav-link-active bg-[color:var(--ink)] text-[#F4F3EE]' : 'hover:bg-white'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <ResumeLink className="nav-resume flex items-center border-l border-[color:var(--hairline-light)] bg-[color:var(--signal)] px-5 font-[family-name:var(--font-mono)] text-[0.72rem] tracking-[0.14em] uppercase text-[#F4F3EE] hover:bg-[color:var(--ink)] hover:text-[#F4F3EE]" />
        </div>

        <button
          className="ml-auto border-l border-[color:var(--hairline-light)] px-5 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="block h-px w-6 bg-[color:var(--ink)] mb-1.5" />
          <span className="block h-px w-6 bg-[color:var(--ink)] mb-1.5" />
          <span className="block h-px w-6 bg-[color:var(--ink)]" />
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-[color:var(--hairline-light)] md:hidden">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-[color:var(--hairline-light)]">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block px-5 py-4 font-[family-name:var(--font-mono)] text-[0.78rem] tracking-[0.14em] uppercase ${
                    pathname === link.href || pathname.startsWith(`${link.href}/`)
                      ? 'nav-link-active bg-[color:var(--ink)] text-[#F4F3EE]'
                      : ''
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <ResumeLink className="nav-resume block bg-[color:var(--signal)] px-5 py-4 font-[family-name:var(--font-mono)] text-[0.78rem] tracking-[0.14em] uppercase text-[#F4F3EE]" />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
