import type { Metadata } from 'next';
import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email, LinkedIn, and résumé for Chad Jordan.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main className="px-6 pt-16 pb-24">
      <div className="max-w-[760px] mx-auto">
        <p className="label">Contact</p>
        <h1 className="mt-4 text-[clamp(2.1rem,4.5vw,3.4rem)] font-medium leading-[1.08] tracking-tight">
          A direct line is enough.
        </h1>
        <p className="mt-6 text-[1.08rem] leading-relaxed text-[color:var(--text-muted)] max-w-[48ch]">
          For professional conversations, use email or LinkedIn. The résumé is available as a PDF.
        </p>

        <dl className="mt-14 space-y-10">
          <div className="hairline pt-6">
            <dt className="label">Email</dt>
            <dd className="mt-3 text-xl">
              <a className="site-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div className="hairline pt-6">
            <dt className="label">LinkedIn</dt>
            <dd className="mt-3 text-xl">
              <a className="site-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                linkedin.com/in/chad-jordan-388ab624
              </a>
            </dd>
          </div>
          <div className="hairline pt-6">
            <dt className="label">Résumé</dt>
            <dd className="mt-3 text-xl">
              <ResumeLink className="site-link" />
            </dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
