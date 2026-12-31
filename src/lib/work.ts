/**
 * Static case-study data for the public portfolio.
 * Add a project here and a matching route under `src/app/work/` — no CMS required.
 */

export type ProjectSlug = 'csg-pro' | 'clip-factory' | 'durindal' | 'nordlys' | 'if-i-could' | 'savile-row-trash-can';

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
  index: '01' | '02' | '03' | '04' | '05' | '06';
  title: string;
  kicker: string;
  classification: string;
  summary: string;
  approach: string;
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
    classification: 'Independent AI image tool',
    summary:
      'CSG PRO is a tool I built that turns a short brief into a set of AI-generated images in which the people, setting and product stay the same, as if everything came from one photo shoot. For one independent example, I started with two reference images and five words and made a series of pictures by the sea, with the same person wearing the same clothes and the same watch in every shot.',
    approach:
      "I built CSG PRO around the way I plan any photo shoot: decide where we are, who's in the picture and what each shot needs to show before anyone starts making images. The hardest part of using AI for a campaign is consistency, because one picture can be lovely and the next can change the person's face, clothes or surroundings. I separated those art-direction decisions into seven parts that carry from one image to the next, which let me build the watch series below from just two reference images and five words.",
    role: 'Creator, product designer, and creative director',
    scope: 'Product design, creative process and interface',
    appliesTo: [
      'A creative team can write a brief and use CSG PRO together, with everyone working from the same decisions.',
      'The person, lighting, clothing and product stay consistent across an entire series.',
      'The team makes its art-direction decisions before generating any images.',
      'This is an independent product; the case study shows the actual interface alongside the images.',
    ],
    cardImage: '/media/csg-pro/pan-hero.webp',
    cardAlt: 'A man wearing a watch at a coastal overlook, from a series of matching lifestyle images',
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
    classification: 'Independent AI film tool',
    summary:
      'Clip Factory is a tool I built that turns still images into short films with AI, following the same steps as a regular film shoot, from planning and approving each shot to reviewing and editing the footage. I built it for my own work and first used it to make films for Durindal.',
    approach:
      "I built Clip Factory for my own work. A folder of good still pictures doesn't automatically become a film, so I gave the process the same planning and approvals I'd use on a traditional shoot. For the first project I had 52 images from Durindal, and the challenge was deciding which ones would work in motion while still looking like the same brand. So I planned every shot and checked its cost before generating anything, and afterward I kept alternate clips available in case a shot didn't work. The film shown here, The Observer, is version 8, and I've since used the same process for If I Could.",
    role: 'Designed the tool; directed its first film',
    scope: 'Production process, directing and editing',
    appliesTo: [
      'A creative team can follow the same steps to turn a collection of still images into a film.',
      'For the first project, I started with 52 existing images and kept the film consistent with them.',
      'The director approves each shot and its cost before anything is generated.',
      'Clip Factory is my own independent tool; the first films made with it were for my client Durindal.',
    ],
    cardImage: '/media/films/observer-poster.webp',
    cardAlt: 'A frame from The Observer, the first film made with Clip Factory, for Durindal',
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
    classification: 'Client branding, website and film',
    summary:
      "Durindal is an intelligence and investigations firm that helps clients understand the people and businesses they're considering backing. I handled the strategy, writing and creative direction for its brand, website and a 32-second film around one message: know who you're trusting before you send the money.",
    approach:
      "Durindal's two founders came to me in 2024 asking for a website. They were a new company whose clients would rely on their judgment before committing very large amounts of money, and the way they presented themselves made them look new, so the project grew into a complete brand with its own identity, images and website. I chose dark interiors, rain and glass for the images to give the firm a discreet, established feeling, and I carried that look into the film for MOSAIC. When I revised that film, I replaced a few shots where the AI had produced unconvincing details, and one replacement, rain running down a pane of glass, suited the film better than the shot it replaced.",
    role: 'Writer, strategist, and creative director',
    scope: 'Brand, website and film',
    appliesTo: [
      "I took one client's brand from the initial strategy all the way to a website and a finished film.",
      'The writing, website, photographs and MOSAIC film all communicate the same idea.',
      'You can visit the live website at durindal.com and read what the founders said about the work.',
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
      'I invented NORDLYS, an imaginary brand of parkas for extreme weather, and made a campaign for it on my own. The campaign includes sixteen images and a 32-second vertical film, all built around the line “The parka built for the end of the map.”',
    approach:
      "I started NORDLYS with the line “The parka built for the end of the map.” and imagined the kind of place where you'd need that parka: black rock, thick fog and blowing snow, with almost no color anywhere. Using CSG PRO, I kept the same solitary figure and the same black parka across wide landscapes and close-ups of seams, snaps and fabric, so the viewer could feel the weather and still see the product. In the film I mixed quiet, still shots with blurred shots full of movement, and I ended it by letting the figure disappear into a whiteout that becomes the title card. When I first chose images for this page, the selection was all sharp, still pictures, and I realized it was missing that contrast, so I added four of the blurred frames from the film.",
    role: 'Art director and filmmaker',
    scope: 'Campaign concept, film and still images',
    appliesTo: [
      'I art-directed the product images, the campaign photographs and the 32-second vertical film.',
      'All sixteen images share the same person, parka and cold landscape, and four of them use the motion blur from the film.',
      'Every image supports the same campaign line.',
      'This is independent spec work that no client commissioned.',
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
      "I created If I Could on my own as a migraine-awareness campaign that isn't tied to any brand. It follows a partner caring for someone having a migraine, through small moments around their home.",
    approach:
      "I wanted to write about migraine, and I decided to tell the story from the point of view of the person who loves someone living with it. The challenge was to show how much it hurts without exaggerating the person's suffering or claiming to show a feeling that their partner can't actually see. So I followed the partner through the house as he waited by doorways, made tea and brought over a glass of water. There were two possible directions for the film, one set entirely inside the house and another that opened on a cold, dark sea; an early cut began with the sea, and in the next cut I moved the opening back into the kitchen. I'm still working on the film, so for now this page shows the still images.",
    role: 'Writer, art director, and creative director',
    scope: 'Concept, writing and images',
    appliesTo: [
      'The story is told through ordinary rooms and small acts of care, like making tea or bringing a glass of water.',
      'The campaign has no brand attached and is told from the point of view of someone who loves the person with migraine.',
      'I avoided trying to show what a migraine looks like, and I treated the person living with migraine with dignity.',
      "I used CSG PRO and Clip Factory for this independent project. The film isn't shown on this page.",
    ],
    cardImage: '/media/if-i-could/if-i-could-01-threshold.webp',
    cardAlt: 'IF I COULD still: a partner paused at a bedroom doorway, watching from the threshold',
    leadImage: '/media/if-i-could/if-i-could-01-threshold.webp',
    leadAlt: 'IF I COULD hero: a partner paused at a bedroom doorway, watching from the threshold',
    cardFit: 'cover',
  },
  {
    slug: 'savile-row-trash-can',
    href: '/work/savile-row-trash-can',
    index: '06',
    title: 'The Savile Row Trash Can',
    kicker: 'Supporting',
    classification: 'Independent creative experiment · A tribute to Paul Smith',
    summary:
      'A tribute to Paul Smith: an Alabama-built Mercedes ML350, tailored like a Savile Row suit. The car has not been built. All imagery is AI-assisted visualization.',
    approach:
      "Paul Smith's color-blocked Land Rover Defender is the idea. I chose the car: an Alabama-built ML350, the least likely candidate I could think of. I adapted his palette and panel layout to the W163's lines, took the suit into an expedition version, and used AI image and motion tools to see it in a studio, on a street, and in the wild.",
    role: 'Art direction, adaptation, and visualization',
    scope:
      'Choosing the car; adapting the palette and panel layout; the expedition take; naming; AI-assisted visualization; motion',
    appliesTo: [
      "This is a tribute to Paul Smith's color-blocked Land Rover Defender. The car has not been built.",
      'The work covers choosing the car, adapting the palette and panel layout to the W163, the expedition take, naming, and AI-assisted visualization.',
      'It is an unofficial design concept, not affiliated with Paul Smith, Land Rover or Mercedes-Benz.',
    ],
    cardImage: '/media/savile-row/hero-studio.webp',
    cardAlt: 'Color-blocked Mercedes ML350 in a studio, front three-quarter view',
    leadImage: '/media/savile-row/hero-studio.webp',
    leadAlt: 'Color-blocked Mercedes ML350 in a studio, front three-quarter view',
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
  { n: '01', name: 'Scene Foundation', line: 'I describe the setting so every image starts in the same place.' },
  { n: '02', name: 'Character Anchor', line: 'I define the person so they look like themselves throughout the series.' },
  { n: '03', name: 'Style Preset', line: 'I choose the photographic style and mood that the campaign will share.' },
  { n: '04', name: 'Shot Structure', line: 'I decide what each individual shot is meant to show.' },
  { n: '05', name: 'Cinematic Prompt', line: 'CSG PRO turns those decisions into written instructions for an AI image generator.' },
  { n: '06', name: 'Camera & Composition', line: 'I choose the lens, camera angle and framing for each shot.' },
  { n: '07', name: 'Render Parameters', line: 'I set the final image details so the series looks like it came from the same shoot.' },
] as const;

export const CSG_FORMATS = [
  { code: '/scene', line: 'A single finished image.' },
  { code: '/sequence', line: 'A sequence of six to eight images that tells a story.' },
  { code: '/campaign', line: 'A complete set of images for launching a product.' },
  { code: '/thumbnail', line: "A thumbnail designed to catch someone's attention." },
  { code: '/campaign_system', line: 'A collection of brand images a team can keep using.' },
  { code: '/world_builder', line: 'A full visual setting that a brand can use across projects.' },
] as const;

export const CSG_PANELS: ProjectImage[] = [
  {
    src: '/media/csg-pro/csg-01-brief-input.webp',
    alt: 'CSG PRO brief input: choose a single image, a campaign or sequence, or a thumbnail, then describe the idea',
    caption: "Writing the brief. I choose what kind of project I'm making and describe the idea.",
  },
  {
    src: '/media/csg-pro/csg-02-advanced-controls.webp',
    alt: 'CSG PRO advanced controls for film stock, lens kit, lighting style, and style presets',
    caption: "Extra controls. I can choose film stock, lenses and lighting, or reuse settings I've saved.",
    crop: 'controls',
  },
  {
    src: '/media/csg-pro/csg-03-how-it-works.webp',
    alt: 'CSG PRO how-to panel: write the brief, then generate the image',
    caption: 'Using the tool. I write the brief first and generate the image afterward, so most of my thinking happens before any picture exists.',
    crop: 'howto',
  },
  {
    src: '/media/csg-pro/csg-04-storyboard-structure.webp',
    alt: 'CSG PRO storyboard structure showing an eight-shot sequence with director and studio variants',
    caption: 'Planning a storyboard. I decide what each shot contributes before making any images.',
  },
  {
    src: '/media/csg-pro/csg-05-seven-layers.webp',
    alt: 'CSG PRO sales-page section: Seven layers. One coherent world.',
    caption: 'How the CSG PRO website explains its seven planning decisions.',
  },
];

export const CLIP_FACTORY_STAGES = [
  {
    n: '01',
    title: 'Library',
    body: "I begin with still images that already exist. For Durindal, I had 52 images that shared the brand's look.",
    image: {
      src: '/media/clip-factory/cf-01-library-52.webp',
      alt: 'Clip Factory library view of 52 Durindal stills',
      caption: 'Step 1 — Library. The 52 Durindal images I started with.',
    },
  },
  {
    n: '02',
    title: 'Frame assessment',
    body: "I look through the images and choose the ones that would work well in motion. Anything that doesn't fit the brand gets set aside.",
    image: {
      src: '/media/clip-factory/cf-02-frame-assessment.webp',
      alt: 'Clip Factory creative assessment of the Durindal still library',
      caption: 'Step 2 — Choosing which images to use.',
    },
  },
  {
    n: '03',
    title: 'Shot plan',
    body: 'For each chosen image, I write down what the shot should convey, how the camera should move and how it should be cropped. I review that plan before generating anything.',
    image: {
      src: '/media/clip-factory/cf-03-shot-plan-structure.webp',
      alt: 'Clip Factory shot plan structure before generation',
      caption: 'Step 3 — The shot plan, reviewed before any video is made.',
    },
  },
  {
    n: '04',
    title: 'Cost and approval',
    body: 'Each attempt shows its current cost. Nothing is generated until I approve both the plan and the cost.',
    image: {
      src: '/media/clip-factory/cf-04-take-cost-approval.webp',
      alt: 'Clip Factory per-take cost and approval controls before a take exists',
      caption: 'Step 4 — Checking the cost and approving the shot.',
    },
  },
  {
    n: '05',
    title: 'Generated takes',
    body: "The approved shots come back as short video clips. I can see each clip's length and cost and compare it with the original plan.",
    image: {
      src: '/media/clip-factory/cf-05-generated-takes.webp',
      alt: 'Clip Factory returned take after approval, with player and counted cost',
      caption: 'Step 5 — A finished clip with its cost recorded.',
    },
  },
  {
    n: '06',
    title: 'Clip review',
    body: "I watch the clips together and keep alternate versions on hand. If a shot isn't good enough, I can leave it out and still continue with the rest of the film.",
    image: {
      src: '/media/clip-factory/cf-06-clip-review.webp',
      alt: 'Clip Factory review board with six ready clips and alternates',
      caption: 'Step 6 — Reviewing six ready clips, along with alternates and shots I held back.',
    },
  },
  {
    n: '07',
    title: 'Film assembly',
    body: 'I put the approved clips together into a film, where I can still change the timing, order and titles. The Observer is the film that came out of this first project.',
    image: {
      src: '/media/clip-factory/cf-07-film-assembly-v8.webp',
      alt: 'Clip Factory film assembly timeline for The Observer v8',
      caption: 'Step 7 — The edited version of The Observer, ready to export.',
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

export const SAVILE_ROW_FILM: FilmAsset = {
  src: '/media/savile-row/evolution-film.mp4',
  poster: '/media/savile-row/evolution-film-poster.webp',
  label: 'A Mercedes wagon morphs through the decades into the color-blocked ML350',
  aspect: 'landscape',
  durationLabel: '7 seconds',
};

export const SAVILE_ROW_PALETTE = [
  '#1A477B',
  '#54849E',
  '#394550',
  '#667F72',
  '#A46673',
  '#254956',
  '#E8B23A',
  '#141414',
] as const;

export const SAVILE_ROW_TURNTABLE: Array<ProjectImage & { width: number; height: number }> = [
  {
    src: '/media/savile-row/turntable-01.webp',
    alt: 'Color-blocked ML350, front view',
    caption: '01 — Front',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-02.webp',
    alt: 'Color-blocked ML350, front three-quarter view',
    caption: '02 — Front three-quarter',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-03.webp',
    alt: 'Color-blocked ML350, side profile',
    caption: '03 — Profile',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-04.webp',
    alt: 'Color-blocked ML350, rear three-quarter view',
    caption: '04 — Rear three-quarter',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-05.webp',
    alt: 'Color-blocked ML350, rear view',
    caption: '05 — Rear',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-06.webp',
    alt: 'Color-blocked ML350, opposite rear three-quarter view',
    caption: '06 — Rear three-quarter',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-07.webp',
    alt: 'Color-blocked ML350, opposite side profile',
    caption: '07 — Profile',
    width: 449,
    height: 309,
  },
  {
    src: '/media/savile-row/turntable-08.webp',
    alt: 'Color-blocked ML350, opposite front three-quarter view',
    caption: '08 — Front three-quarter',
    width: 449,
    height: 309,
  },
];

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
    caption: 'A black dossier, the main image for the brand',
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
    caption: 'Field map',
    width: 1200,
    height: 896,
  },
  {
    src: '/media/durindal/dur-carabiner.webp',
    alt: 'Durindal identity translated into a machined carabiner',
    caption: 'The brand on a metal carabiner',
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
      'A coastal campaign for a watch. The same person, light and clothes appear in every image, and the close-ups show the same watch.',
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
    input: 'One brief covering the seven decisions above.',
    output:
      'Images for an imaginary outdoor brand, including wide landscapes, the same person throughout and close-ups of the parka.',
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
    classification: 'Client work',
    input: "The founders' idea for their company, turned into the same seven decisions.",
    output:
      'Dark, discreet images of offices and documents, with the same look carried into the campaign film.',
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
    caption: 'CSG PRO — the concept and mood board',
    width: 1710,
    height: 1400,
  },
  {
    src: '/media/if-i-could/if-i-could-csg-storyboard.webp',
    alt: 'CSG PRO nine-shot storyboard for IF I COULD',
    caption: 'CSG PRO — a storyboard of nine shots',
    width: 1710,
    height: 1188,
  },
  {
    src: '/media/clip-factory/cf-ui-library.webp',
    alt: 'Clip Factory library grid of IF I COULD stills',
    caption: 'Clip Factory — the collection of still images',
    width: 1710,
    height: 1656,
  },
  {
    src: '/media/clip-factory/cf-ui-directions.webp',
    alt: 'Clip Factory Two directions editorial rationale for IF I COULD',
    caption: 'Clip Factory — two possible directions for the film',
    width: 1710,
    height: 1281,
  },
];

export const CLIP_FACTORY_INTERFACE: Array<ProjectImage & { width: number; height: number }> = [
  {
    src: '/media/clip-factory/cf-ui-library.webp',
    alt: 'Clip Factory Library grid showing a still library held as source material',
    caption: 'The library of still images for If I Could.',
    width: 1710,
    height: 1656,
  },
  {
    src: '/media/clip-factory/cf-ui-directions.webp',
    alt: 'Clip Factory Two directions view with editorial rationale before a direction is built',
    caption: 'Two possible ways to tell the If I Could story, with the reasons for each.',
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
  { src: '/media/nordlys/nordlys-13-motion-triptych.webp', alt: 'NORDLYS motion triptych: deliberate blur echoing the film’s kinetic frames', caption: 'Motion blur — three frames', role: 'motion' },
  { src: '/media/nordlys/nordlys-14-motion-ridge.webp', alt: 'NORDLYS motion frame on the ridge, deliberately blurred', caption: 'Motion — ridge', role: 'motion' },
  { src: '/media/nordlys/nordlys-15-motion-plateau-walk.webp', alt: 'NORDLYS motion frame of the plateau walk, deliberately blurred', caption: 'Motion — plateau walk', role: 'motion' },
  { src: '/media/nordlys/nordlys-16-motion-stride.webp', alt: 'NORDLYS motion frame of a stride, deliberately blurred', caption: 'Motion — stride', role: 'motion' },
];
