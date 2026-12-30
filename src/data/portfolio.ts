export type ModelId =
  | "drone"
  | "kitchen"
  | "toaster"
  | "livingroom"
  | "hammer"
  | "axe";

export interface ProjectImage {
  src: string;
  srcSet?: string;
  sizes?: string;
  label: string;
  alt: string;
}

export interface ShowcaseProject {
  id: ModelId;
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  tools: string[];
  topology: string;
  renderType: string;
  description: string;
  highlights: string[];
  images: ProjectImage[];
  behanceUrl: string;
}

export interface ArchiveStudy {
  id: string;
  title: string;
  subtitle: string;
  spanClass: string;
  surfaceTint: string;
  modelId?: ModelId;
  previewImage?: string;
  tag: string;
  tools: string[];
  note: string;
  variant: "image" | "wireframe" | "uv" | "procedural";
}

export interface ToolItem {
  name: string;
  shortCode: string;
  role: string;
  badgeColor: string;
}

export const ARTIST_PROFILE = {
  name: "Sumaiya Khatun",
  shortName: "SUMAIYA KHATUN",
  role: "3D Modeling Artist",
  tagline: "3D MODELING · PRODUCT VIZ · HARD-SURFACE · ARCHITECTURE",
  location: "Jadavpur, Kolkata",
  country: "INDIA",
  availability:
    "Open to 3D modeling internships, product visualization briefs & studio work for 2026–2027.",
  bio: "I’m an aspiring 3D artist who enjoys creating 3D models and exploring product visualization. I’m passionate about learning new techniques, improving my modeling skills, and bringing creative ideas to life. I’m excited to gain hands-on experience, work on interesting projects, and grow as a 3D artist.",
  email: "sumaiyakhatun4044@gmail.com",
  phoneDisplay: "+91 80019 84044",
  phoneHref: "tel:+918001984044",
  linkedinUrl:
    "https://www.linkedin.com/in/sumaiya-khatun-420b81229?utm_source=share_via&utm_content=profile&utm_medium=me",
  behanceUrl: "https://www.behance.net/sumaiyakhatun13",
  portraitSrc: "/images/sumaiya-portrait.jpg",
  versionStamp: "2026 . VER . 01",
  education: [
    {
      level: "Professional Education",
      title: "Diploma in Multimedia and Animation with GenAI",
      institution: "CAD Centre, Jadavpur University",
      period: "Jan 2026 – Dec 2026",
    },
    {
      level: "Education",
      title: "Higher Secondary (10+2)",
      institution: "Dakshin Rasulpur High School (WBBSE)",
      period: "2021 – 2023",
    },
  ],
  skills: [
    "Basic Architectural 3D Modeling",
    "Hard-Surface Modeling",
    "Polygon Modeling",
    "Modeling of Interior Objects & Architectural Elements",
    "3D Asset Creation",
  ],
  languages: ["English", "Hindi", "Bengali", "Korean"],
} as const;

export const TOOLS_STACK: ToolItem[] = [
  {
    name: "3ds Max",
    shortCode: "3DS",
    role: "Architectural & Interior Elements",
    badgeColor: "#BCE0F4",
  },
  {
    name: "Blender",
    shortCode: "BLD",
    role: "Hard-Surface & Product Viz",
    badgeColor: "#FF6B42",
  },
  {
    name: "Maya",
    shortCode: "MYA",
    role: "Sub-D Polygon Topology",
    badgeColor: "#B8E6D8",
  },
  {
    name: "V-Ray",
    shortCode: "VRY",
    role: "Studio Lighting & Shaders",
    badgeColor: "#FEF09A",
  },
  {
    name: "Houdini",
    shortCode: "HOU",
    role: "Procedural Asset Studies",
    badgeColor: "#FFD4EB",
  },
  {
    name: "After Effects",
    shortCode: "AE",
    role: "Turntable Compositing",
    badgeColor: "#C8C6FF",
  },
  {
    name: "Photoshop",
    shortCode: "PS",
    role: "Textures & Color Grading",
    badgeColor: "#BCE0F4",
  },
  {
    name: "Illustrator",
    shortCode: "AI",
    role: "Vector Decals & Profiles",
    badgeColor: "#FFE0B5",
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "drone",
    slug: "compact-folding-quadcopter-drone",
    index: "01",
    title: "COMPACT FOLDING DRONE",
    category: "HARD-SURFACE & PRODUCT VIZ",
    year: "2026",
    tools: ["Blender", "Maya", "Photoshop"],
    topology: "Sub-D Hard-Surface Assembly",
    renderType: "2 Camera Angles",
    description:
      "Detailed compact quadcopter drone assembly modeled with aerodynamic matte-white fuselage shells, dual forward obstacle sensors, stabilized 3-axis gimbal camera, brushless motor copper windings, and folding rotor arms.",
    highlights: [
      "Multi-part hard-surface chassis with crisp panel seams & recessed vents",
      "Exposed brushless motor stator coils, rotor hub fasteners & gimbal cage",
      "Studio rim lighting in Blender Eevee highlighting silhouette & bevels",
    ],
    images: [
      {
        src: "/projects/drone-hero.jpg",
        srcSet: "/projects/drone-hero-sm.jpg 960w, /projects/drone-hero.jpg 1920w",
        sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 48vw",
        label: "Hero Three-Quarter View",
        alt: "3D hard-surface render of a compact white folding quadcopter drone with front obstacle sensors and stabilized gimbal camera",
      },
      {
        src: "/projects/drone-alt.jpg",
        label: "Motor & Gimbal Detail",
        alt: "Close-up 3D render of the drone brushless motor copper windings, propeller blades, and front sensor housing",
      },
    ],
    behanceUrl: "https://www.behance.net/gallery/260673847/Drone-Modeling",
  },
  {
    id: "kitchen",
    slug: "open-kitchen-and-dining-interior",
    index: "02",
    title: "OPEN KITCHEN & DINING INTERIOR",
    category: "ARCHITECTURAL INTERIOR",
    year: "2026",
    tools: ["3ds Max", "Blender", "V-Ray", "Photoshop"],
    topology: "Interior ArchViz Scene",
    renderType: "2 Camera Angles",
    description:
      "Full interior architectural scene combining a timber-and-navy island kitchen, recessed cabinet cove lighting, gooseneck sink fixtures, wire-frame bar stools, warm wooden dining set, and dusk patio glass doors.",
    highlights: [
      "Dual camera staging covering dining nook & kitchen elevation",
      "Custom modeled cabinets, built-in oven, sink faucet & furniture",
      "Warm artificial cove illumination balanced with dusk exterior light",
    ],
    images: [
      {
        src: "/projects/kitchen-dining-wide.jpg",
        label: "Wide Dining & Patio View",
        alt: "3D architectural interior render showing wooden dining table, bar stools, kitchen island, and dusk glass door",
      },
      {
        src: "/projects/kitchen-dining-island.jpg",
        label: "Kitchen Island & Cabinetry",
        alt: "Alternate angle of the 3D kitchen interior highlighting wooden overhead cabinets, under-cabinet lighting, wall oven, and navy island",
      },
    ],
    behanceUrl: "https://www.behance.net/sumaiyakhatun13",
  },
  {
    id: "toaster",
    slug: "two-slice-retro-toaster",
    index: "03",
    title: "TWO-SLICE RETRO TOASTER",
    category: "PRODUCT VISUALIZATION",
    year: "2026",
    tools: ["Blender", "Maya", "V-Ray"],
    topology: "Hard-Surface Sub-D",
    renderType: "Studio Product Render",
    description:
      "Clean consumer appliance visualization exploring glossy crimson painted metal curvature, matte brushed-silver front fascia, slide carriage lever, tactile control buttons, and rotary browning dial.",
    highlights: [
      "Smooth rounded outer shell with crisp bevel edge highlights",
      "Detailed control cluster: slide lever, three buttons & rotary dial",
      "Top dual-slot cutout with embossed caution relief detail",
    ],
    images: [
      {
        src: "/projects/retro-toaster.jpg",
        label: "Three-Quarter Studio Shot",
        alt: "3D product render of a glossy red and brushed silver two-slice toaster with front dial and control buttons",
      },
    ],
    behanceUrl: "https://www.behance.net/sumaiyakhatun13",
  },
  {
    id: "livingroom",
    slug: "timber-lounge-and-living-room",
    index: "04",
    title: "TIMBER LOUNGE & LIVING SPACE",
    category: "INTERIOR OBJECTS & ARCHVIZ",
    year: "2026",
    tools: ["3ds Max", "V-Ray", "Photoshop"],
    topology: "Modular Interior Assets",
    renderType: "Interior Elevation Render",
    description:
      "Serene timber-framed living room featuring slatted wooden partition screens, credenza storage with green accents, low architectural coffee table, wooden chair, sheer curtains, and twin indoor plants.",
    highlights: [
      "Custom wooden shoji-style sliding screen and slatted room divider",
      "Recessed ceiling cove lighting paired with soft sheer window bounce",
      "Hand-placed interior props: sofa, credenza, ceramics & indoor foliage",
    ],
    images: [
      {
        src: "/projects/timber-living-room.jpg",
        label: "Symmetrical Living Room View",
        alt: "3D interior render of a minimalist timber living room with slatted wood screens, coffee table, chair, and potted plants",
      },
    ],
    behanceUrl: "https://www.behance.net/sumaiyakhatun13",
  },
  {
    id: "hammer",
    slug: "forged-claw-hammer-prop",
    index: "05",
    title: "FORGED CLAW HAMMER",
    category: "HARD-SURFACE PROP",
    year: "2026",
    tools: ["Maya", "Blender", "V-Ray"],
    topology: "Clean Quad Prop Mesh",
    renderType: "Low-Key Studio Study",
    description:
      "Single-hero hard-surface prop modeling study combining a contoured forged steel claw head, octagonal striking bell, varnished hardwood neck, and spiral-grooved black grip.",
    highlights: [
      "Smooth transition from cylindrical striking neck to curved claw",
      "Multi-material shading across brushed steel, satin wood & rubber",
      "Dramatic overhead studio spotlighting for form readability",
    ],
    images: [
      {
        src: "/projects/claw-hammer.jpg",
        label: "Studio Rim-Lit Render",
        alt: "3D hard-surface render of a claw hammer with steel head and wood-and-black handle on a dark studio surface",
      },
    ],
    behanceUrl: "https://www.behance.net/sumaiyakhatun13",
  },
  {
    id: "axe",
    slug: "stylized-iron-battle-axe",
    index: "06",
    title: "STYLIZED IRON BATTLE AXE",
    category: "3D ASSET CREATION",
    year: "2026",
    tools: ["Maya", "Blender", "Photoshop"],
    topology: "Game / Hero Prop Mesh",
    renderType: "Warm Key Prop Render",
    description:
      "Hero weapon and prop asset featuring a beveled forged-iron crescent blade with weathered edge shading, dark metal socket collars, curved wooden haft, and wrapped red handle bands.",
    highlights: [
      "Crisp blade bevel edge catching specular rim highlights",
      "Curved organic wood haft with notched top cap & metal collars",
      "Segmented red wrap texture along the lower handle grip",
    ],
    images: [
      {
        src: "/projects/battle-axe.jpg",
        label: "Warm Studio Backdrop",
        alt: "3D prop render of a stylized iron battle axe with wooden curved shaft and red wrapped grip",
      },
    ],
    behanceUrl: "https://www.behance.net/sumaiyakhatun13",
  },
];

export const ARCHIVE_STUDIES: ArchiveStudy[] = [
  {
    id: "study-01",
    title: "KITCHEN ELEVATION ANGLE 02",
    subtitle: "Alternate cabinetry & cove lighting pass",
    spanClass: "md:col-span-7",
    surfaceTint: "#BCE0F4",
    modelId: "kitchen",
    previewImage: "/projects/kitchen-dining-island.jpg",
    tag: "ALTERNATE ANGLE",
    tools: ["3ds Max", "V-Ray"],
    note: "Secondary camera framing showcasing the built-in wall oven, overhead grain cabinets, and island overhang.",
    variant: "image",
  },
  {
    id: "study-02",
    title: "LOW-KEY SPECULAR PROP PASS",
    subtitle: "Brushed steel & wood handle shading",
    spanClass: "md:col-span-5",
    surfaceTint: "#FF6B42",
    modelId: "hammer",
    previewImage: "/projects/claw-hammer.jpg",
    tag: "HARD-SURFACE",
    tools: ["Maya", "Blender"],
    note: "Testing metallic roughness contrast against a dark matte studio sweep.",
    variant: "image",
  },
  {
    id: "study-03",
    title: "GLOSS CURVATURE & DIALS",
    subtitle: "Consumer appliance bevel highlights",
    spanClass: "md:col-span-4",
    surfaceTint: "#FEF09A",
    modelId: "toaster",
    previewImage: "/projects/retro-toaster.jpg",
    tag: "PRODUCT VIZ",
    tools: ["Blender", "V-Ray"],
    note: "Clean support edges keeping crimson reflections smooth around slot cutouts.",
    variant: "image",
  },
  {
    id: "study-04",
    title: "TEXEL & UV CHECKER TILE",
    subtitle: "Uniform 2K pack efficiency",
    spanClass: "md:col-span-4",
    surfaceTint: "#FFD4EB",
    tag: "UV LAYOUT",
    tools: ["Blender", "Photoshop"],
    note: "Maintaining clean UV island orientation for wood grain & brushed metal maps.",
    variant: "uv",
  },
  {
    id: "study-05",
    title: "WEAPON SILHOUETTE & WRAP",
    subtitle: "Edge bevel & leather grip texture",
    spanClass: "md:col-span-4",
    surfaceTint: "#EFECE3",
    modelId: "axe",
    previewImage: "/projects/battle-axe.jpg",
    tag: "PROP ASSET",
    tools: ["Maya", "Photoshop"],
    note: "Reading blade chamfer and wrapped grip silhouette under warm directional shadow.",
    variant: "image",
  },
  {
    id: "study-06",
    title: "SHOJI SCREEN & INTERIOR PROPS",
    subtitle: "Architectural daylight & cove balance",
    spanClass: "md:col-span-7",
    surfaceTint: "#E4EFE7",
    modelId: "livingroom",
    previewImage: "/projects/timber-living-room.jpg",
    tag: "INTERIOR",
    tools: ["3ds Max", "V-Ray"],
    note: "Full room composition balancing sheer curtain bounce with ceiling cove light.",
    variant: "image",
  },
  {
    id: "study-07",
    title: "CONCENTRIC SUB-D TOPOLOGY",
    subtitle: "Quad ring routing study",
    spanClass: "md:col-span-5",
    surfaceTint: "#C8C6FF",
    modelId: "toaster",
    previewImage: "/projects/concentric-subd-topology.jpg",
    tag: "TOPOLOGY",
    tools: ["Maya", "Houdini"],
    note: "Eliminating pinching around recessed slots and circular dial cutouts.",
    variant: "image",
  },
];
