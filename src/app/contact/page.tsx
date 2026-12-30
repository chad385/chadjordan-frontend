import ResumeLink from '@/components/contact/ResumeLink';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/site';
import { publicPageMetadata } from '@/lib/page-metadata';

export const metadata = publicPageMetadata({
  title: 'Contact',
  description: 'Get in touch with Chad Jordan by email or LinkedIn, or read his résumé.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <main>
      <section className="band-dark min-h-[calc(100svh-7.5rem)] border-b border-[color:var(--hairline-dark)]">
        <div className="mx-auto grid min-h-[calc(100svh-7.5rem)] max-w-[1440px] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="border-b border-[color:var(--hairline-dark)] px-5 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-16">
            <p className="label">Contact</p>
            <h1 className="display mt-4 text-[clamp(3.2rem,8vw,6.6rem)]">
              I&apos;d love to
              <br />
              hear from you<span className="text-[color:var(--lantern)]">.</span>
            </h1>
            <p className="mt-6 max-w-[62ch] text-[1.08rem] leading-relaxed text-[color:rgba(244,243,238,0.78)]">
              If something on this site caught your eye, or you&apos;d like to talk about design, creative direction or
              AI, send me an email or find me on LinkedIn. My résumé is here too.
            </p>
          </div>
          <div className="px-5 py-10 lg:px-8 lg:py-16">
            <dl className="space-y-8">
              <div className="border-t border-[color:var(--hairline-dark)] pt-5">
                <dt className="label">Email</dt>
                <dd className="mt-3 font-[family-name:var(--font-mono)] text-[0.92rem] uppercase tracking-[0.06em]">
                  <a className="site-link-on-dark" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="border-t border-[color:var(--hairline-dark)] pt-5">
                <dt className="label">Location</dt>
                <dd className="mt-3 font-[family-name:var(--font-mono)] text-[0.92rem] uppercase tracking-[0.06em]">
                  Philadelphia region, USA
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
