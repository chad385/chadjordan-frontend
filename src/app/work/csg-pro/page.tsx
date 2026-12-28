import type { Metadata } from 'next';
import CaseIntro from '@/components/work/CaseIntro';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import { CSG_FORMATS, CSG_LAYERS, CSG_PANELS, getProject } from '@/lib/work';

const project = getProject('csg-pro')!;

export const metadata: Metadata = {
  title: 'CSG PRO',
  description: project.summary,
  alternates: { canonical: '/work/csg-pro' },
};

export default function CsgProPage() {
  return (
    <main>
      <CaseIntro project={project} />

      <CaseSection kicker="The challenge" title="Unstructured generation produces inconsistent work.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Generative tools can make almost any image. Without a method, they also make it easy to lose the subject,
            the world, and the reason a frame exists.
          </p>
          <p>
            CSG PRO is a creative direction system built to keep intention, consistency, and human judgment in the
            process. It is a product and a methodology.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="The system" title="Seven layers. One coherent world." tone="stone">
        <ol className="grid gap-px md:grid-cols-2" style={{ background: 'rgba(33,33,33,0.12)' }}>
          {CSG_LAYERS.map((layer) => (
            <li key={layer.n} className="bg-[color:var(--stone)] p-6 md:p-8">
              <p className="label">{layer.n}</p>
              <h3 className="mt-3 text-xl font-medium">{layer.name}</h3>
              <p className="mt-2 text-[color:var(--text-muted)]">{layer.line}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 overflow-hidden bg-[color:var(--charcoal)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CSG_PANELS[4].src}
            alt={CSG_PANELS[4].alt}
            className="w-full h-auto"
          />
        </div>
        <p className="mt-3 text-sm text-[color:var(--text-muted)]">{CSG_PANELS[4].caption}</p>
      </CaseSection>

      <CaseSection kicker="Interface" title="The product, shown as it is used.">
        <div className="space-y-14">
          {CSG_PANELS.slice(0, 4).map((panel) => (
            <figure key={panel.src}>
              <div className="overflow-hidden bg-[color:var(--charcoal)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.src} alt={panel.alt} className="w-full h-auto" />
              </div>
              <figcaption className="mt-3 text-sm text-[color:var(--text-muted)]">{panel.caption}</figcaption>
            </figure>
          ))}
        </div>
      </CaseSection>

      <CaseSection kicker="Formats" title="From a single shot to a reusable world." tone="stone">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CSG_FORMATS.map((format) => (
            <li key={format.code} className="border border-[color:var(--border-hairline)] p-5">
              <p className="font-medium">{format.code}</p>
              <p className="mt-2 text-[color:var(--text-muted)]">{format.line}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection kicker="Limits and relevance" title="The system structures direction. Judgment still decides.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            CSG PRO does not replace art direction. It makes the decisions that hold a set together explicit: scene,
            character, style, shot, camera, and render.
          </p>
          <p>
            Proprietary system instructions stay unpublished. What is shown here is the working interface, the seven-layer
            format, and the professional use of the method.
          </p>
          <p>
            The same discipline — lock the world, then produce — is what later projects such as NORDLYS and Clip Factory
            depend on.
          </p>
        </div>
      </CaseSection>

      <RelatedWork slug="csg-pro" />
    </main>
  );
}
