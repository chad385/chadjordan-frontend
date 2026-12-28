'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[color:var(--surface-page)]/95 backdrop-blur-sm hairline-b">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[68px]">
        <Link href="/" className="text-[1.05rem] font-medium tracking-tight text-[color:var(--charcoal)]">
          Chad Jordan
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[0.95rem] transition-colors ${
                  active ? 'text-[color:var(--charcoal)]' : 'text-[color:var(--text-muted)] hover:text-[color:var(--charcoal)]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <button
          className="md:hidden text-[color:var(--charcoal)] p-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="block w-6 h-px bg-[color:var(--charcoal)] mb-1.5" />
          <span className="block w-6 h-px bg-[color:var(--charcoal)] mb-1.5" />
          <span className="block w-6 h-px bg-[color:var(--charcoal)]" />
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="md:hidden hairline-b px-6 pb-5">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="text-[color:var(--charcoal)] text-base">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
