/**
 * Static case-study data for the public portfolio.
 * Add a project here and a matching route under `src/app/work/` — no CMS required.
 */

export type ProjectSlug = 'csg-pro' | 'clip-factory' | 'durindal' | 'nordlys' | 'if-i-could';

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  crop?: 'full' | 'controls' | 'howto';
};

export type FilmAsset = {
  src: string;
  poster: string;
  label: string;
  aspect: 'landscape' | 'portrait';
  durationLabel: string;
};

export type Project = {
  slug: ProjectSlug;
  href: `/work/${ProjectSlug}`;
  index: '01' | '02' | '03' | '04' | '05';
  title: string;
  kicker: string;
  classification: string;
  summary: string;
  role: string;
  scope: string;
  appliesTo: readonly string[];
  cardImage: string;
  cardAlt: string;
  leadImage: string;
  leadAlt: string;
  cardFit?: 'cover' | 'contain';
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: 'csg-pro',
    href: '/work/csg-pro',
    index: '01',
    title: 'CSG PRO',
    kicker: 'Flagship',
    classification: 'Applied AI creative system',
    summary:
      'A seven-layer system that holds subject, world, and shot intention together. Two reference images and five words produced a locked coastal watch sequence: same person, light, wardrobe, and product in every frame.',
    role: 'Creator, product designer, and creative director',
    scope: 'Product, methodology, interface',
    appliesTo: [
      'A seven-layer image system a creative team can brief and operate',
      'Locked subject, light, wardrobe, and product across a full lifestyle sequence',
      'Art-direction decisions made explicit before any image is generated',
      'Independent product and methodology, shown with the working interface and the output',
    ],
    cardImage: '/media/csg-pro/pan-hero.webp',
    cardAlt: 'Watch lifestyle sequence output: coastal overlook with locked subject, light, and wardrobe',
    leadImage: '/media/csg-pro/csg-01-brief-input.webp',
    leadAlt: 'CSG PRO brief input on a dark interface',
    cardFit: 'cover',
    featured: true,
  },
  {
    slug: 'clip-factory',
    href: '/work/clip-factory',
    index: '02',
    title: 'Clip Factory',
    kicker: 'Supporting',
    classification: 'Independent AI film workflow',
    summary:
      'A seven-stage path from still library to assembled cut. The Durindal pilot opened with 52 frames. Nothing was generated until a shot plan was approved. The Observer v8 is the 29-second cut.',
    role: 'System designer and director of the pilot run',
    scope: 'Workflow, direction, assembly',
    appliesTo: [
      'A seven-stage film path a creative team can actually run',
      'Motion directed from a 52-still library without losing the brand world',
      'Approval, live cost, and review kept with the director',
      'Independent workflow; Durindal, MOSAIC, and The Observer v8 are the pilot run',
    ],
    cardImage: '/media/films/observer-poster.webp',
    cardAlt: 'The Observer v8, the Clip Factory pilot cut for Durindal and MOSAIC',
    leadImage: '/media/films/observer-poster.webp',
    leadAlt: 'The Observer v8: aerial light over the Capitol',
    cardFit: 'cover',
  },
  {
    slug: 'durindal',
    href: '/work/durindal',
    index: '03',
    title: 'Durindal',
    kicker: 'Supporting',
    classification: 'Client brand, site, and film',
    summary:
      'Client work. Brand, website, and the 32-second MOSAIC film carry one argument: know who you are backing before the wire, not after. Writer, strategist, and creative director across all three.',
    role: 'Writer, strategist, and creative director',
    scope: 'Brand, site, film',
    appliesTo: [
      'A brand taken from strategy through website and finished film',
      'One proposition held across writing, interface, image, and the MOSAIC film',
      'Client work, with the live site at durindal.com and the founders’ own words on the case',
    ],
    cardImage: '/media/durindal/dur-hero.webp',
    cardAlt: 'Durindal brand still: a gloved hand closing a black dossier',
    leadImage: '/media/durindal/dur-hero.webp',
    leadAlt: 'Durindal brand hero: a gloved hand and a black dossier in low light',
    cardFit: 'cover',
  },
  {
    slug: 'nordlys',
    href: '/work/nordlys',
    index: '04',
    title: 'NORDLYS',
    kicker: 'Supporting',
    classification: 'Independent commercial spec campaign',
    summary:
      'Independent spec campaign for technical outerwear. Sixteen stills and a 32-second vertical film held in one world, under one line: the parka built for the end of the map.',
    role: 'Art director and filmmaker',
    scope: 'Campaign, film, stills',
    appliesTo: [
      'Commercial art direction across product, stills, and a 32-second vertical film',
      'Sixteen frames held in one world, including four kinetic frames shared with the cut',
      'Product storytelling under a defined campaign line',
      'Independent spec work, clearly labeled as uncommissioned',
    ],
    cardImage: '/media/nordlys/nordlys-03-hero-landscape-fog.webp',
    cardAlt: 'NORDLYS landscape hero: a figure walking into fog across a dark plateau',
    leadImage: '/media/nordlys/nordlys-01-hero-ridge.webp',
    leadAlt: 'NORDLYS hero: a solitary figure on a knife-edge ridge',
    cardFit: 'cover',
  },
  {
    slug: 'if-i-could',
    href: '/work/if-i-could',
    index: '05',
    title: 'IF I COULD',
    kicker: 'Supporting',
    classification: 'Independent healthcare-awareness concept',
    summary:
      'Independent, unbranded migraine-awareness concept. Eight frames stay on the observer’s side of the room. No clinical imagery. The person living with migraine keeps their dignity and agency.',
    role: 'Writer, art director, and creative director',
    scope: 'Concept, stills, systems',
    appliesTo: [
      'Healthcare storytelling with restraint: ordinary rooms, doorways, and quiet gestures of care',
      'Unbranded awareness work told from the observer’s perspective',
      'Dignity and agency kept intact, with no visual simulation of migraine',
      'Independent concept, built through CSG PRO and Clip Factory; the film is not shown here',
    ],
    cardImage: '/media/if-i-could/if-i-could-01-threshold.webp',
    cardAlt: 'IF I COULD still: a partner paused at a bedroom doorway, watching from the threshold',
    leadImage: '/media/if-i-could/if-i-could-01-threshold.webp',
    leadAlt: 'IF I COULD hero: a partner paused at a bedroom doorway, watching from the threshold',
    cardFit: 'cover',
  },
];

export const PROJECT_SLUGS = PROJECTS.map((project) => project.slug);

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function relatedProjects(slug: ProjectSlug): Project[] {
  return PROJECTS.filter((project) => project.slug !== slug);
}

export function adjacentProjects(slug: ProjectSlug): { previous?: Project; next?: Project } {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index < 0) return {};
  return {
    previous: index > 0 ? PROJECTS[index - 1] : undefined,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined,
  };
}

export const CSG_LAYERS = [
  { n: '01', name: 'Scene Foundation', line: 'You never start from a blank page again.' },
  { n: '02', name: 'Character Anchor', line: 'Your subject stays the same person in every frame.' },
  { n: '03', name: 'Style Preset', line: 'Your campaign has a world. Not just a look.' },
  { n: '04', name: 'Shot Structure', line: 'You know exactly what each frame is doing before you generate it.' },
  { n: '05', name: 'Cinematic Prompt', line: 'Copy. Paste. Generate. Done.' },
  { n: '06', name: 'Camera & Composition', line: 'Your images look directed. Not generated.' },
  { n: '07', name: 'Render Parameters', line: 'Every image in the set looks like it came from the same shoot.' },
] as const;

export const CSG_FORMATS = [
  { code: '/scene', line: 'One fully realized shot.' },
  { code: '/sequence', line: 'A 6 to 8 shot visual narrative.' },
  { code: '/campaign', line: 'A full product launch campaign.' },
  { code: '/thumbnail', line: 'High-converting visual hooks.' },
  { code: '/campaign_system', line: 'A reusable brand asset system.' },
  { code: '/world_builder', line: 'A complete visual world your brand lives inside.' },
] as const;

export const CSG_PANELS: ProjectImage[] = [
  {
    src: '/media/csg-pro/csg-01-brief-input.webp',
    alt: 'CSG PRO brief input: choose a single image, a campaign or sequence, or a thumbnail, then describe the idea',
    caption: 'Brief input. The work starts with a format and a creative intention, not a blank generator.',
  },
  {
    src: '/media/csg-pro/csg-02-advanced-controls.webp',
    alt: 'CSG PRO advanced controls for film stock, lens kit, lighting style, and style presets',
    caption: 'Advanced controls. Film stock, lens kit, lighting, and saved style presets keep the set consistent.',
    crop: 'controls',
  },
  {
    src: '/media/csg-pro/csg-03-how-it-works.webp',
    alt: 'CSG PRO how-to panel: write the brief, then generate the image',
    caption: 'How the system is used. Write the brief, then generate. The brief remains the hard part.',
    crop: 'howto',
  },
  {
    src: '/media/csg-pro/csg-04-storyboard-structure.webp',
    alt: 'CSG PRO storyboard structure showing an eight-shot sequence with director and studio variants',
    caption: 'Storyboard structure. Each shot has a job in the sequence before any image is made.',
  },
  {
    src: '/media/csg-pro/csg-05-seven-layers.webp',
    alt: 'CSG PRO sales-page section: Seven layers. One coherent world.',
    caption: 'The seven-layer format as presented on the product itself.',
  },
];

export const CLIP_FACTORY_STAGES = [
  {
    n: '01',
    title: 'Library',
    body: 'Start from a still library, not from a blank generation. The Durindal pilot opened with 52 frames already in the world of the brand.',
    image: {
      src: '/media/clip-factory/cf-01-library-52.webp',
      alt: 'Clip Factory library view of 52 Durindal stills',
      caption: 'Stage 1 — Library. 52 stills, scanned and held as source material.',
    },
  },
  {
    n: '02',
    title: 'Frame assessment',
    body: 'Read the library as a film, not as a gallery. Select the frames that can carry motion, and set aside experiments that would break the world.',
    image: {
      src: '/media/clip-factory/cf-02-frame-assessment.webp',
      alt: 'Clip Factory creative assessment of the Durindal still library',
      caption: 'Stage 2 — Assessment. Creative selection before any shot is planned.',
    },
  },
  {
    n: '03',
    title: 'Shot plan',
    body: 'Each selected frame gets a shot plan: intent, camera, crop, and cleanup. The plan is reviewed before anything is generated.',
    image: {
      src: '/media/clip-factory/cf-03-shot-plan-structure.webp',
      alt: 'Clip Factory shot plan structure before generation',
      caption: 'Stage 3 — Shot plan. Prepared for motion, reviewed before generation.',
    },
  },
  {
    n: '04',
    title: 'Cost and approval',
    body: 'A take is not sent until the plan is approved and the live generation cost is confirmed. Control sits with the director, not with the model.',
    image: {
      src: '/media/clip-factory/cf-04-take-cost-approval.webp',
      alt: 'Clip Factory per-take cost and approval controls before a take exists',
      caption: 'Stage 4 — Approval. Cost is fetched and confirmed before a take is sent.',
    },
  },
  {
    n: '05',
    title: 'Generated takes',
    body: 'Approved plans return as short takes. Each take is counted, timed, and held against the plan that produced it.',
    image: {
      src: '/media/clip-factory/cf-05-generated-takes.webp',
      alt: 'Clip Factory returned take after approval, with player and counted cost',
      caption: 'Stage 5 — Generated take. The returned clip, marked succeeded and counted.',
    },
  },
  {
    n: '06',
    title: 'Clip review',
    body: 'Ready clips are reviewed as a set. Alternates stay available. Risky shots can be held back without collapsing the sequence.',
    image: {
      src: '/media/clip-factory/cf-06-clip-review.webp',
      alt: 'Clip Factory review board with six ready clips and alternates',
      caption: 'Stage 6 — Review. Six ready clips, with alternates and held-back frames.',
    },
  },
  {
    n: '07',
    title: 'Film assembly',
    body: 'Approved clips are assembled into a cut. Timing, order, and titles remain editable. The Observer v8 is the assembled pilot.',
    image: {
      src: '/media/clip-factory/cf-07-film-assembly-v8.webp',
      alt: 'Clip Factory film assembly timeline for The Observer v8',
      caption: 'Stage 7 — Assembly. The Observer v8 cut, ready to export.',
    },
  },
] as const;

export const OBSERVER_FILM: FilmAsset = {
  src: '/media/films/observer-v8.mp4',
  poster: '/media/films/observer-poster.webp',
  label: 'The Observer v8 — Clip Factory pilot cut for Durindal and MOSAIC',
  aspect: 'landscape',
  durationLabel: '29 seconds',
};

export const MOSAIC_FILM: FilmAsset = {
  src: '/media/films/mosaic-film.mp4',
  poster: '/media/films/mosaic-poster.webp',
  label: 'MOSAIC — 32-second film for Durindal',
  aspect: 'landscape',
  durationLabel: '32 seconds',
};

export const NORDLYS_FILM: FilmAsset = {
  src: '/media/films/nordlys-film.mp4',
  poster: '/media/films/nordlys-poster.webp',
  label: 'NORDLYS — vertical commercial film',
  aspect: 'portrait',
  durationLabel: '32 seconds',
};

export const DURINDAL_QUOTES = [
  {
    q: 'It feels alive because we can live it. It’s like walking into a house.',
    name: 'Garrath L. Robinson',
    role: 'COO & Co-Founder, Durindal',
  },
  {
    q: 'Design that drives results is basically a form of engineering. Chad isn’t the cheapest designer that way, and that’s fine, because if you want outcomes over looks, even $25,000 is a bargain.',
    name: 'Sebastian D.P. Hidalgo',
    role: 'CSO & Co-Founder, Durindal',
  },
] as const;

export const DURINDAL_STILLS: ProjectImage[] = [
  {
    src: '/media/durindal/dur-hero.webp',
    alt: 'Durindal brand hero: a gloved hand closing a black dossier in low light',
    caption: 'Brand hero — GRID 42T / REV 1.2',
    width: 1200,
    height: 896,
  },
  {
    src: '/media/durindal/dur-briefing.webp',
    alt: 'Durindal founder imagery: three figures in a glass-walled briefing',
    caption: 'The briefing',
    width: 1376,
    height: 768,
  },
  {
    src: '/media/durindal/dur-window.webp',
    alt: 'Durindal field intelligence: a figure reading a tablet through rain-streaked glass',
    caption: 'Through glass',
    width: 1024,
    height: 1024,
  },
  {
    src: '/media/durindal/dur-dossier.webp',
    alt: 'Durindal brand world: a figure standing in a lit interior, seen through a wet glass facade',
    caption: 'Interior, after rain',
    width: 1376,
    height: 768,
  },
  {
    src: '/media/durindal/dur-map.webp',
    alt: 'Durindal tactical operational map as brand collateral',
    caption: 'Operational map',
    width: 1200,
    height: 896,
  },
  {
    src: '/media/durindal/dur-carabiner.webp',
    alt: 'Durindal identity translated into a machined carabiner',
    caption: 'Identity as object',
    width: 928,
    height: 1152,
  },
];

export type ProofFrame = ProjectImage & { width: number; height: number };

export type ProofBlock = {
  n: '01' | '02' | '03';
  title: string;
  classification: string;
  input: string;
  output: string;
  frames: ProofFrame[];
};

export const CSG_PROOF_BLOCKS: ProofBlock[] = [
  {
    n: '01',
    title: 'Watch Lifestyle Sequence',
    classification: 'Independent system study',
    input: 'Two reference images and five words.',
    output:
      'Full coastal lifestyle campaign — locked subject, light, wardrobe, and macro product fidelity across every frame.',
    frames: [
      {
        src: '/media/csg-pro/pan-hero.webp',
        alt: 'Watch lifestyle sequence: coastal overlook, locked subject and wardrobe',
        caption: 'Coastal overlook',
        width: 1376,
        height: 768,
      },
      {
        src: '/media/csg-pro/pan-portrait.webp',
        alt: 'Watch lifestyle sequence: portrait with yellow lenses and the same watch',
        caption: 'Portrait',
        width: 1376,
        height: 768,
      },
      {
        src: '/media/csg-pro/pan-walk.webp',
        alt: 'Watch lifestyle sequence: the same figure walking a coastal path',
        caption: 'Coastal walk',
        width: 1376,
        height: 768,
      },
      {
        src: '/media/csg-pro/pan-macro-horiz.webp',
        alt: 'Watch lifestyle sequence: horizontal macro of the watch, strap, and wrist',
        caption: 'Macro — horizontal',
        width: 1376,
        height: 768,
      },
      {
        src: '/media/csg-pro/pan-macro-vert.webp',
        alt: 'Watch lifestyle sequence: vertical macro of the dial, crown guard, and strap',
        caption: 'Macro — vertical',
        width: 800,
        height: 1328,
      },
    ],
  },
  {
    n: '02',
    title: 'NORDLYS Brand World',
    classification: 'Independent concept study',
    input: 'One seven-layer world brief.',
    output:
      'Complete outdoor brand world — editorial landscapes, consistent talent, and product atmosphere built from scratch.',
    frames: [
      {
        src: '/media/nordlys/nordlys-02-hero-ridge-profile.webp',
        alt: 'NORDLYS: profile of a figure on a knife-edge ridge against open sky',
        caption: 'Ridge profile',
        width: 816,
        height: 1456,
      },
      {
        src: '/media/nordlys/nordlys-04-sequence-ridge-peak.webp',
        alt: 'NORDLYS: the same figure standing at the ridge peak',
        caption: 'Ridge peak',
        width: 816,
        height: 1456,
      },
      {
        src: '/media/nordlys/nordlys-05-sequence-plateau-walk.webp',
        alt: 'NORDLYS: walking the plateau in the same world',
        caption: 'Plateau walk',
        width: 816,
        height: 1456,
      },
      {
        src: '/media/nordlys/nordlys-10-detail-seam-snap.webp',
        alt: 'NORDLYS: seam and snap hardware on the parka shell',
        caption: 'Seam and snap',
        width: 816,
        height: 1456,
      },
    ],
  },
  {
    n: '03',
    title: 'Durindal Brand System',
    classification: 'Client world build',
    input: 'Founder vision + seven-layer optical grammar.',
    output:
      'Cohesive tactical-luxury brand world across environments, physical dossiers, and campaign film.',
    frames: [
      {
        src: '/media/durindal/dur-briefing.webp',
        alt: 'Durindal brand world: a glass-walled briefing in low light',
        caption: 'The briefing',
        width: 1376,
        height: 768,
      },
      {
        src: '/media/durindal/dur-dossier.webp',
        alt: 'Durindal brand world: a figure in a lit interior, seen through wet glass',
        caption: 'Interior, after rain',
        width: 1376,
        height: 768,
      },
      {
        src: '/media/durindal/dur-map.webp',
        alt: 'Durindal operational map as a physical brand dossier',
        caption: 'Operational map',
        width: 1200,
        height: 896,
      },
    ],
  },
];

export const IF_I_COULD_STILLS: Array<ProjectImage & { width: number; height: number }> = [
  {
    src: '/media/if-i-could/if-i-could-01-threshold.webp',
    alt: 'IF I COULD still: a partner paused at a bedroom doorway, watching from the threshold',
    caption: '01 — Threshold',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-02-hallway-walk.webp',
    alt: 'IF I COULD still: a partner walking a domestic hallway, carrying a folded cloth',
    caption: '02 — Hallway walk',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-03-kitchen-kettle.webp',
    alt: 'IF I COULD still: a partner waiting with a kettle in a quiet kitchen',
    caption: '03 — Kitchen kettle',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-04-tea-insert.webp',
    alt: 'IF I COULD detail: tea steaming on a worn kitchen island, a quiet gesture of care',
    caption: '04 — Tea insert',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-05-hallway-vigil.webp',
    alt: 'IF I COULD still: a partner leaning in a hallway, holding the weight of the day',
    caption: '05 — Hallway vigil',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-06-water-glass.webp',
    alt: 'IF I COULD still: a glass of water set within reach while a partner rests',
    caption: '06 — Water glass',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-07-bedside.webp',
    alt: 'IF I COULD still: a partner seated at the bedside, offering presence instead of words',
    caption: '07 — Bedside',
    width: 1456,
    height: 816,
  },
  {
    src: '/media/if-i-could/if-i-could-08-end-card.webp',
    alt: 'IF I COULD end card: If I could take it away, I would. Migraine. Seen from the other side. An independent healthcare awareness concept.',
    caption: '08 — End card',
    width: 1456,
    height: 816,
  },
];

export const IF_I_COULD_PROCESS: Array<ProjectImage & { width: number; height: number }> = [
  {
    src: '/media/if-i-could/if-i-could-csg-moodboard.webp',
    alt: 'CSG PRO concept and Visual DNA moodboard for IF I COULD',
    caption: 'CSG PRO — concept and Visual DNA moodboard',
    width: 1710,
    height: 1400,
  },
  {
    src: '/media/if-i-could/if-i-could-csg-storyboard.webp',
    alt: 'CSG PRO nine-shot storyboard for IF I COULD',
    caption: 'CSG PRO — nine-shot storyboard',
    width: 1710,
    height: 1188,
  },
  {
    src: '/media/clip-factory/cf-ui-library.webp',
    alt: 'Clip Factory library grid of IF I COULD stills',
    caption: 'Clip Factory — Library',
    width: 1710,
    height: 1656,
  },
  {
    src: '/media/clip-factory/cf-ui-directions.webp',
    alt: 'Clip Factory Two directions editorial rationale for IF I COULD',
    caption: 'Clip Factory — Two directions',
    width: 1710,
    height: 1281,
  },
];

export const CLIP_FACTORY_INTERFACE: Array<ProjectImage & { width: number; height: number }> = [
  {
    src: '/media/clip-factory/cf-ui-library.webp',
    alt: 'Clip Factory Library grid showing a still library held as source material',
    caption: 'Library. The working interface, holding the stills as source material.',
    width: 1710,
    height: 1656,
  },
  {
    src: '/media/clip-factory/cf-ui-directions.webp',
    alt: 'Clip Factory Two directions view with editorial rationale before a direction is built',
    caption: 'Two directions. Editorial rationale before a direction is built.',
    width: 1710,
    height: 1281,
  },
];

export const NORDLYS_STILLS: Array<ProjectImage & { role: 'hero' | 'sequence' | 'detail' | 'motion' | 'landscape' }> = [
  { src: '/media/nordlys/nordlys-01-hero-ridge.webp', alt: 'NORDLYS hero: a solitary figure on a knife-edge ridge above fog and water', caption: 'Hero — ridge', role: 'hero' },
  { src: '/media/nordlys/nordlys-02-hero-ridge-profile.webp', alt: 'NORDLYS hero: profile of the ridge and the figure against open sky', caption: 'Hero — ridge profile', role: 'hero' },
  { src: '/media/nordlys/nordlys-03-hero-landscape-fog.webp', alt: 'NORDLYS landscape hero: a figure walking into fog across a dark plateau', caption: 'Hero — landscape fog', role: 'landscape' },
  { src: '/media/nordlys/nordlys-04-sequence-ridge-peak.webp', alt: 'NORDLYS sequence still: the figure at the ridge peak', caption: 'Sequence — ridge peak', role: 'sequence' },
  { src: '/media/nordlys/nordlys-05-sequence-plateau-walk.webp', alt: 'NORDLYS sequence still: walking the plateau', caption: 'Sequence — plateau walk', role: 'sequence' },
  { src: '/media/nordlys/nordlys-06-sequence-rear-stand.webp', alt: 'NORDLYS sequence still: rear view, standing in weather', caption: 'Sequence — rear stand', role: 'sequence' },
  { src: '/media/nordlys/nordlys-07-sequence-rear-walk.webp', alt: 'NORDLYS sequence still: rear view, walking away', caption: 'Sequence — rear walk', role: 'sequence' },
  { src: '/media/nordlys/nordlys-08-sequence-rear-product.webp', alt: 'NORDLYS sequence still: rear product view of the parka in landscape', caption: 'Sequence — rear product', role: 'sequence' },
  { src: '/media/nordlys/nordlys-09-detail-shell-folds.webp', alt: 'NORDLYS detail: shell fabric folds and seam', caption: 'Detail — shell folds', role: 'detail' },
  { src: '/media/nordlys/nordlys-10-detail-seam-snap.webp', alt: 'NORDLYS detail: seam and snap hardware', caption: 'Detail — seam and snap', role: 'detail' },
  { src: '/media/nordlys/nordlys-11-detail-hood-low-angle.webp', alt: 'NORDLYS detail: hood from a low angle', caption: 'Detail — hood, low angle', role: 'detail' },
  { src: '/media/nordlys/nordlys-12-triptych-clean.webp', alt: 'NORDLYS clean triptych of campaign frames', caption: 'Triptych — clean', role: 'sequence' },
  { src: '/media/nordlys/nordlys-13-motion-triptych.webp', alt: 'NORDLYS motion triptych: deliberate blur echoing the film’s kinetic frames', caption: 'Motion — triptych', role: 'motion' },
  { src: '/media/nordlys/nordlys-14-motion-ridge.webp', alt: 'NORDLYS motion frame on the ridge, deliberately blurred', caption: 'Motion — ridge', role: 'motion' },
  { src: '/media/nordlys/nordlys-15-motion-plateau-walk.webp', alt: 'NORDLYS motion frame of the plateau walk, deliberately blurred', caption: 'Motion — plateau walk', role: 'motion' },
  { src: '/media/nordlys/nordlys-16-motion-stride.webp', alt: 'NORDLYS motion frame of a stride, deliberately blurred', caption: 'Motion — stride', role: 'motion' },
];
