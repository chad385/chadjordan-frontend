import CaseIntro from '@/components/work/CaseIntro';
import CasePager from '@/components/work/CasePager';
import CaseSection from '@/components/work/CaseSection';
import RelatedWork from '@/components/work/RelatedWork';
import WhatThisShows from '@/components/work/WhatThisShows';
import CaseClose from '@/components/work/CaseClose';
import LayerSchematic from '@/components/work/LayerSchematic';
import InputOutputProof from '@/components/work/InputOutputProof';
import UiFrame from '@/components/media/UiFrame';
import { CSG_FORMATS, CSG_PANELS, getProject } from '@/lib/work';
import { publicPageMetadata } from '@/lib/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { creativeWorkJsonLd } from '@/lib/schema/json-ld';

const project = getProject('csg-pro')!;

export const metadata = publicPageMetadata({
  title: 'CSG PRO',
  description:
    'CSG PRO: an applied AI creative system. Creator, product designer, and creative director. Holds a set of images together as one coherent world.',
  path: '/work/csg-pro',
  image: project.leadImage,
  imageAlt: project.leadAlt,
});

export default function CsgProPage() {
  return (
    <main>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <CaseIntro
        project={project}
        visualFit="native"
        visual={
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/csg-pro/pan-hero.webp"
              alt="Watch lifestyle sequence output: coastal overlook with locked subject, light, and wardrobe"
              width={1376}
              height={768}
              className="block h-auto w-full"
            />
          </>
        }
      />

      <WhatThisShows project={project} />

      <CaseSection kicker="The challenge" title="A set of images has to hold together as one campaign.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            Generative tools can make almost any image. Without a method, the subject, the world, and the reason a
            frame exists drift from shot to shot.
          </p>
          <p>
            CSG PRO is the system I built to keep intention, consistency, and human judgment in the process. Seven
            layers. A working interface. Output that stays in one world. My role was creator, product designer, and
            creative director.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="The system" title="Seven layers. One coherent world." tone="dark">
        <LayerSchematic />
      </CaseSection>

      <CaseSection kicker="Proof" title="Short brief. Consistent frames.">
        <InputOutputProof />
      </CaseSection>

      <CaseSection kicker="Formats" title="From a single shot to a reusable world." tone="panel">
        <ul className="grid gap-px bg-[color:var(--hairline-light)] sm:grid-cols-2 lg:grid-cols-3">
          {CSG_FORMATS.map((format) => (
            <li key={format.code} className="bg-[color:var(--panel)] p-5">
              <p className="font-[family-name:var(--font-mono)] text-[0.82rem] text-[color:var(--signal-dark)]">{format.code}</p>
              <p className="mt-2 text-[color:var(--text-muted)]">{format.line}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection kicker="Inside the interface" title="The product, shown as it is used.">
        <p className="mb-8 max-w-[62ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          The screens below are the working product. They support the output above: a brief, a locked world, and a
          sequence that stays consistent.
        </p>
        <div className="grid gap-8 lg:grid-cols-2">
          <UiFrame src={CSG_PANELS[0].src} alt={CSG_PANELS[0].alt} caption={CSG_PANELS[0].caption} />
          <UiFrame src={CSG_PANELS[3].src} alt={CSG_PANELS[3].alt} caption={CSG_PANELS[3].caption} />
          <UiFrame
            src={CSG_PANELS[1].src}
            alt={CSG_PANELS[1].alt}
            caption={CSG_PANELS[1].caption}
            crop={CSG_PANELS[1].crop}
          />
          <UiFrame
            src={CSG_PANELS[2].src}
            alt={CSG_PANELS[2].alt}
            caption={CSG_PANELS[2].caption}
            crop={CSG_PANELS[2].crop}
          />
        </div>
        <div className="mt-8">
          <UiFrame src={CSG_PANELS[4].src} alt={CSG_PANELS[4].alt} caption={CSG_PANELS[4].caption} />
        </div>
      </CaseSection>

      <CaseSection kicker="Limits and relevance" title="The system structures direction. Judgment still decides.">
        <div className="max-w-[62ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            CSG PRO makes the decisions that hold a set together explicit: scene, character, style, shot, camera, and
            render. Art direction still decides what is worth making.
          </p>
          <p>
            Proprietary system instructions stay unpublished. What is shown here is the working interface, the seven-layer
            format, and the professional use of the method.
          </p>
          <p>
            Lock the world, then produce. NORDLYS, If I Could, and Clip Factory depend on that same discipline.
          </p>
        </div>
      </CaseSection>

      <CasePager slug="csg-pro" />
      <RelatedWork slug="csg-pro" />
      <CaseClose note="Two reference images and five words produced a locked coastal watch sequence. That is the system a creative team can brief, operate, and review: seven layers, a working interface, and frames that stay in one world." />
    </main>
  );
}
