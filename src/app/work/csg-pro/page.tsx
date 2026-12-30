import CaseIntro from '@/components/work/CaseIntro';
import CaseApproach from '@/components/work/CaseApproach';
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
    'CSG PRO is an independent tool by Chad Jordan that turns a short brief into a set of AI-generated images that look like they came from the same photo shoot.',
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

      <CaseApproach project={project} />

      <CaseSection kicker="The challenge" title="Every picture should look like it came from the same shoot">
        <div className="max-w-[66ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            AI can make a remarkable single image, but a campaign usually needs many images that belong together. If
            you generate them one at a time, the person, the setting and even the point of the picture can change
            along the way.
          </p>
          <p>
            I created CSG PRO so that the art director&apos;s plan carries through the whole set. I designed the
            product and its interface, and I directed the images shown here.
          </p>
        </div>
      </CaseSection>

      <CaseSection kicker="The seven decisions" title="Seven decisions before the first picture" tone="dark">
        <LayerSchematic />
      </CaseSection>

      <CaseSection kicker="Three examples" title="Small starting points, full campaigns">
        <InputOutputProof />
      </CaseSection>

      <CaseSection kicker="What you can make" title="From one picture to a whole product launch" tone="panel">
        <ul className="grid gap-px bg-[color:var(--hairline-light)] sm:grid-cols-2 lg:grid-cols-3">
          {CSG_FORMATS.map((format) => (
            <li key={format.code} className="bg-[color:var(--panel)] p-5">
              <p className="font-[family-name:var(--font-mono)] text-[0.82rem] text-[color:var(--signal-dark)]">{format.code}</p>
              <p className="mt-2 text-[color:var(--text-muted)]">{format.line}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection kicker="Inside the interface" title="A look inside the tool">
        <p className="mb-8 max-w-[66ch] text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          These screens are from the working version of CSG PRO. They show where I write the brief, plan the sequence
          and adjust the photographic style.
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

      <CaseSection kicker="Where people still decide" title="The tool follows the plan, and I make the final call">
        <div className="max-w-[66ch] space-y-4 text-[1.05rem] leading-relaxed text-[color:var(--text-muted)]">
          <p>
            CSG PRO records the decisions about the scene, the person, the style and the camera. Choosing which ideas
            are worth pursuing, and which images are good enough to use, is still up to the art director.
          </p>
          <p>
            I keep the internal instructions behind CSG PRO private. Here I&apos;m showing the interface and the kinds
            of work it helps me make.
          </p>
          <p>
            I used the same approach for NORDLYS and If I Could: settle the look of the campaign first, then make the
            individual images and films.
          </p>
        </div>
      </CaseSection>

      <WhatThisShows project={project} />
      <CasePager slug="csg-pro" />
      <RelatedWork slug="csg-pro" />
      <CaseClose note="If your team is starting to use AI for images, this is how I'd help you begin. We'd agree on what the campaign should look like, put those decisions somewhere everyone can see them, and then use that shared brief to make and review the work." />
    </main>
  );
}
