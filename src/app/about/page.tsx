import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Chad Jordan is a creative professional with more than a decade of healthcare advertising experience, working across applied AI and creative systems.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[0.85fr_1.15fr]">
          <figure className="min-h-[420px] border-b border-[color:var(--hairline-light)] bg-[color:var(--ink)] lg:min-h-0 lg:border-b-0 lg:border-r">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/home/about-chad.webp"
              alt="Chad Jordan at the desk, working through storyboards and studies"
              className="h-full min-h-[420px] w-full object-cover lg:min-h-full"
            />
          </figure>
          <div className="px-5 py-12 lg:px-8 lg:py-16">
            <p className="label">About ///</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5.2rem)]">
              Creative judgment,
              <br />
              with a longer
              <br />
              record behind it<span className="text-[color:var(--signal)]">.</span>
            </h1>
            <div className="mt-8 max-w-[54ch] space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
              <p>
                I’m a creative professional with more than a decade of experience in healthcare advertising. My background
                is rooted in traditional creative development, with an evolving focus on applied AI, creative systems and
                emerging technology.
              </p>
              <p>
                I’m particularly interested in how emerging technologies can expand creative capabilities without
                sacrificing judgment, craft or originality.
              </p>
              <p>
                Alongside my agency work, I develop independent projects that explore new approaches to creative
                development, visual storytelling and digital experiences.
              </p>
              <p>
                I’m based in the Philadelphia region and hold dual U.S. and Croatian citizenship, with eligibility to work
                in both American and European Union markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[color:var(--hairline-light)]">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-3">
          {[
            ['01', 'Healthcare advertising and regulated environments', 'The healthcare work is the professional foundation: briefing, craft, review, and communication that has to hold up in complex regulated environments. That discipline carries into the independent systems work.'],
            ['02', 'AI Pioneers', 'I participate in an internal AI Pioneers program exploring professional AI integration. The public work on this site — CSG PRO, Clip Factory, Durindal, and NORDLYS — is where that exploration is made visible.'],
            ['03', 'Confidentiality', 'Selected professional healthcare advertising work is not publicly displayed due to confidentiality obligations. Independent projects are presented to demonstrate creative capabilities, methodologies and areas of ongoing exploration.'],
          ].map(([n, title, body]) => (
            <article key={n} className="border-b border-[color:var(--hairline-light)] px-5 py-8 md:border-b-0 md:border-r md:last:border-r-0 lg:px-8">
              <p className="index-num text-[2.4rem]">{n}</p>
              <h2 className="display mt-4 text-[2rem]">{title}</h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[color:var(--text-muted)]">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
