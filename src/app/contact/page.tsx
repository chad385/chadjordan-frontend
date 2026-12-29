import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';
import { publicPageMetadata } from '@/lib/page-metadata';

export const metadata = publicPageMetadata({
  title: 'Contact',
  description:
    'Email, LinkedIn, and résumé for Chad Jordan, creative director. For professional conversations about creative leadership, applied AI, and healthcare craft.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <main>
      <section className="band-dark min-h-[calc(100svh-7.5rem)] border-b border-[color:var(--hairline-dark)]">
        <div className="mx-auto grid min-h-[calc(100svh-7.5rem)] max-w-[1440px] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="border-b border-[color:var(--hairline-dark)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">Contact ///</p>
            <h1 className="display mt-4 text-[clamp(3.2rem,8vw,6.6rem)]">
              A direct line
              <br />
              is enough<span className="text-[color:var(--signal-light)]">.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.74)]">
              The work is on this site: CSG PRO, Clip Factory, Durindal, NORDLYS, and If I Could. For a professional
              conversation, use email or LinkedIn. The résumé is available as a PDF.
            </p>
          </div>
          <div className="px-5 py-10 lg:px-8 lg:py-16">
            <p className="font-[family-name:var(--font-heading)] text-5xl leading-none text-[color:var(--signal-light)]">+</p>
            <dl className="mt-10 space-y-8">
              <div className="border-t border-[color:var(--hairline-dark)] pt-5">
                <dt className="label">Email</dt>
                <dd className="mt-3 font-[family-name:var(--font-mono)] text-[0.92rem] uppercase tracking-[0.06em]">
                  <a className="site-link-on-dark" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="border-t border-[color:var(--hairline-dark)] pt-5">
                <dt className="label">LinkedIn</dt>
                <dd className="mt-3 font-[family-name:var(--font-mono)] text-[0.92rem] uppercase tracking-[0.06em]">
                  <a className="site-link-on-dark" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </dd>
              </div>
              <div className="border-t border-[color:var(--hairline-dark)] pt-5">
                <dt className="label">Résumé</dt>
                <dd className="mt-3 font-[family-name:var(--font-mono)] text-[0.92rem] uppercase tracking-[0.06em]">
                  <ResumeLink className="site-link-on-dark" />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
