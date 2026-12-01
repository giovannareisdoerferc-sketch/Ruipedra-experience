import type { ImageAsset, Localized, SourceRef } from "./types";

/* ------------------------------------------------------------------ */
/* Types — mirror a future CMS "materials" collection                  */
/* ------------------------------------------------------------------ */

export type StoneCategory = "limestone";
export type ColourFamily = "cream" | "beige" | "blue-grey" | "grey" | "rose" | "mixed";
export type Grain = "fine" | "medium" | "coarse";
/** Finishes are NOT published per material — the list is ready for validated data. */
export type Finish = "polished" | "honed" | "brushed" | "sawn" | "bush-hammered" | "sandblasted" | "split";
export type Application = "facade" | "flooring" | "cladding" | "paving" | "steps" | "landscape" | "interior";
export type Availability = "on-request" | "available" | "limited";

export type TechnicalData = {
  density?: string;
  waterAbsorption?: string;
  compressiveStrength?: string;
  flexuralStrength?: string;
  abrasionResistance?: string;
  standard?: string;
};

export type Material = {
  id: string;
  slug: string;
  /** Commercial name, never translated. */
  name: string;
  category: StoneCategory;
  quarryId: string;
  /** Indicative tonality, derived from the published name/photograph. */
  colour: ColourFamily;
  grain?: Grain;
  /** Commercial grades published for this stone. */
  grades?: string[];
  finishes: Finish[];
  applications: Application[];
  description: Localized;
  /** Verified statements with their source. */
  facts: { text: Localized; source: SourceRef }[];
  image: ImageAsset | null;
  gallery: ImageAsset[];
  /** Macro crop of the published photograph. */
  closeup: string | null;
  /** Square texture used by the 3D showcase. */
  texture: string | null;
  technicalData: TechnicalData | null;
  featured: boolean;
  availabilityStatus: Availability;
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const img = (file: string, name: string, n?: number): ImageAsset => ({
  src: `/images/materials/${file}.webp`,
  alt: {
    pt: `Superfície de pedra natural ${name}${n ? ` — fotografia ${n}` : ""}`,
    en: `${name} natural stone surface${n ? ` — photograph ${n}` : ""}`,
  },
  origin: "company",
});

const SOURCE_MOCA: Material["facts"][number] = {
  text: {
    pt: "A pedra Moca apresenta vergada na sua superfície e é mais macia do que a Moleanos.",
    en: "Moca stone shows natural veining (vergada) on its surface and is softer than Moleanos.",
  },
  source: "ALT20-01-0853-FEDER-046365",
};
const SOURCE_MOLEANOS: Material["facts"][number] = {
  text: {
    pt: "A pedra Moleanos é lisa e de maior dureza do que a Moca.",
    en: "Moleanos stone is smooth and harder than Moca.",
  },
  source: "ALT20-01-0853-FEDER-046365",
};
const SOURCE_EMPHASIS: Material["facts"][number] = {
  text: {
    pt: "O portefólio da RUIPEDRA tem ênfase nos calcários Moleanos e Moca Creme.",
    en: "RUIPEDRA's portfolio places particular emphasis on Moleanos and Moca Creme limestones.",
  },
  source: "ALT20-01-0853-FEDER-046365",
};

const base = {
  category: "limestone" as const,
  finishes: [] as Finish[],
  applications: [] as Application[],
  technicalData: null,
  availabilityStatus: "on-request" as const,
};

/* ------------------------------------------------------------------ */
/* Data — names, quarries and grades as published on ruipedra.pt       */
/* ------------------------------------------------------------------ */

export const materials: Material[] = [
  {
    ...base,
    id: "m-01",
    slug: "moleanos-creme",
    name: "Moleanos Creme",
    quarryId: "moleanos",
    colour: "cream",
    description: {
      pt: "Calcário de tonalidade creme extraído pela RUIPEDRA na pedreira de Moleanos, no distrito de Leiria. Uma pedra de superfície lisa e de maior dureza, que a empresa destaca no seu portefólio.",
      en: "A cream-toned limestone extracted by RUIPEDRA at the Moleanos quarry in the Leiria district. A smooth, harder stone that the company highlights in its portfolio.",
    },
    facts: [SOURCE_MOLEANOS, SOURCE_EMPHASIS],
    image: img("moleanos-creme-1", "Moleanos Creme", 1),
    gallery: [
      img("moleanos-creme-1", "Moleanos Creme", 1),
      img("moleanos-creme-2", "Moleanos Creme", 2),
      img("moleanos-creme-3", "Moleanos Creme", 3),
    ],
    closeup: "/images/materials/moleanos-creme-closeup.webp",
    texture: "/textures/moleanos-creme.jpg",
    featured: true,
  },
  {
    ...base,
    id: "m-02",
    slug: "moca-creme-grao-fino-relvinha",
    name: "Moca Creme Grão Fino · Relvinha",
    quarryId: "moca-creme",
    colour: "cream",
    grain: "fine",
    description: {
      pt: "Variante de grão fino do calcário Moca Creme, também designada Relvinha, extraída na pedreira Moca Creme, no distrito de Santarém.",
      en: "The fine-grain variety of Moca Creme limestone, also known as Relvinha, extracted at the Moca Creme quarry in the Santarém district.",
    },
    facts: [SOURCE_MOCA, SOURCE_EMPHASIS],
    image: img("moca-creme-grao-fino-relvinha-1", "Moca Creme Grão Fino Relvinha"),
    gallery: [img("moca-creme-grao-fino-relvinha-1", "Moca Creme Grão Fino Relvinha")],
    closeup: "/images/materials/moca-creme-grao-fino-relvinha-closeup.webp",
    texture: "/textures/moca-creme-grao-fino-relvinha.jpg",
    featured: true,
  },
  {
    ...base,
    id: "m-03",
    slug: "moca-creme-grao-medio",
    name: "Moca Creme Grão Médio",
    quarryId: "moca-creme",
    colour: "cream",
    grain: "medium",
    description: {
      pt: "Variante de grão médio do calcário Moca Creme, extraída na pedreira Moca Creme, no distrito de Santarém.",
      en: "The medium-grain variety of Moca Creme limestone, extracted at the Moca Creme quarry in the Santarém district.",
    },
    facts: [SOURCE_MOCA],
    image: img("moca-creme-grao-medio-1", "Moca Creme Grão Médio"),
    gallery: [img("moca-creme-grao-medio-1", "Moca Creme Grão Médio")],
    closeup: "/images/materials/moca-creme-grao-medio-closeup.webp",
    texture: "/textures/moca-creme-grao-medio.jpg",
    featured: false,
  },
  {
    ...base,
    id: "m-04",
    slug: "moca-creme-grao-grosso",
    name: "Moca Creme Grão Grosso · Clássico",
    quarryId: "moca-creme",
    colour: "cream",
    grain: "coarse",
    description: {
      pt: "Variante de grão grosso do calcário Moca Creme, também designada Clássico, extraída na pedreira Moca Creme, no distrito de Santarém.",
      en: "The coarse-grain variety of Moca Creme limestone, also known as Clássico, extracted at the Moca Creme quarry in the Santarém district.",
    },
    facts: [SOURCE_MOCA],
    image: img("moca-creme-grao-grosso-1", "Moca Creme Grão Grosso"),
    gallery: [img("moca-creme-grao-grosso-1", "Moca Creme Grão Grosso")],
    closeup: "/images/materials/moca-creme-grao-grosso-closeup.webp",
    texture: "/textures/moca-creme-grao-grosso.jpg",
    featured: false,
  },
  {
    ...base,
    id: "m-05",
    slug: "moca-creme",
    name: "Moca Creme",
    quarryId: "moca-creme",
    colour: "cream",
    grades: ["Grão fino / Relvinha", "Grão médio", "Grão grosso / Clássico"],
    description: {
      pt: "Calcário creme da pedreira Moca Creme, no distrito de Santarém, disponível em três granulometrias publicadas pela empresa.",
      en: "Cream limestone from the Moca Creme quarry in the Santarém district, published by the company in three grain sizes.",
    },
    facts: [SOURCE_MOCA, SOURCE_EMPHASIS],
    image: img("moca-creme-1", "Moca Creme"),
    gallery: [img("moca-creme-1", "Moca Creme")],
    closeup: "/images/materials/moca-creme-closeup.webp",
    texture: "/textures/moca-creme.jpg",
    featured: true,
  },
  {
    ...base,
    id: "m-06",
    slug: "semi-rijo",
    name: "Semi-Rijo",
    quarryId: "salgueira",
    colour: "beige",
    grades: ["Grão fino", "Grão médio", "Grão grosso", "Com vergada"],
    description: {
      pt: "Referência da pedreira da Salgueira, no distrito de Santarém. Segundo a empresa, alia características da Moca ao impacto visual da Moleanos — lisa e uniforme.",
      en: "A reference from the Salgueira quarry in the Santarém district. According to the company, it combines characteristics of Moca with the visual impact of Moleanos — smooth and uniform.",
    },
    facts: [
      {
        text: {
          pt: "Nova referência introduzida com a pedreira da Salgueira, aliando a Moca à superfície lisa e uniforme da Moleanos.",
          en: "A new reference introduced with the Salgueira quarry, pairing Moca with the smooth, uniform surface of Moleanos.",
        },
        source: "ALT20-01-0853-FEDER-046365",
      },
    ],
    image: img("semi-rijo-1", "Semi-Rijo"),
    gallery: [img("semi-rijo-1", "Semi-Rijo")],
    closeup: "/images/materials/semi-rijo-closeup.webp",
    texture: "/textures/semi-rijo.jpg",
    featured: true,
  },
  {
    ...base,
    id: "m-07",
    slug: "moleanos-azul",
    name: "Moleanos Azul",
    quarryId: "moleanos",
    colour: "blue-grey",
    grades: ["Azul Claro", "Azul Escuro"],
    description: {
      pt: "Calcário de tonalidade azulada da pedreira de Moleanos, no distrito de Leiria, publicado nas variantes Azul Claro e Azul Escuro.",
      en: "A bluish limestone from the Moleanos quarry in the Leiria district, published in Light Blue (Azul Claro) and Dark Blue (Azul Escuro) varieties.",
    },
    facts: [SOURCE_MOLEANOS],
    image: img("moleanos-azul-1", "Moleanos Azul"),
    gallery: [img("moleanos-azul-1", "Moleanos Azul")],
    closeup: "/images/materials/moleanos-azul-closeup.webp",
    texture: "/textures/moleanos-azul.jpg",
    featured: false,
  },
  {
    ...base,
    id: "m-08",
    slug: "atlantico-azul",
    name: "Atlântico Azul",
    quarryId: "cadoico",
    colour: "blue-grey",
    description: {
      pt: "Calcário extraído na pedreira do Cadoiço, no distrito de Leiria.",
      en: "Limestone extracted at the Cadoiço quarry in the Leiria district.",
    },
    facts: [],
    image: img("atlantico-azul-1", "Atlântico Azul"),
    gallery: [img("atlantico-azul-1", "Atlântico Azul")],
    closeup: "/images/materials/atlantico-azul-closeup.webp",
    texture: "/textures/atlantico-azul.jpg",
    featured: true,
  },
  {
    ...base,
    id: "m-09",
    slug: "atlantico-cinza",
    name: "Atlântico Cinza",
    quarryId: "cadoico",
    colour: "grey",
    description: {
      pt: "Calcário de tonalidade cinza extraído na pedreira do Cadoiço, no distrito de Leiria.",
      en: "A grey-toned limestone extracted at the Cadoiço quarry in the Leiria district.",
    },
    facts: [],
    image: img("atlantico-cinza-1", "Atlântico Cinza"),
    gallery: [img("atlantico-cinza-1", "Atlântico Cinza")],
    closeup: "/images/materials/atlantico-cinza-closeup.webp",
    texture: "/textures/atlantico-cinza.jpg",
    featured: false,
  },
  {
    ...base,
    id: "m-10",
    slug: "rosal",
    name: "Rosal",
    quarryId: "codacal",
    colour: "rose",
    description: {
      pt: "Calcário de tonalidade rosada extraído na pedreira do Codaçal, no distrito de Leiria.",
      en: "A rose-toned limestone extracted at the Codaçal quarry in the Leiria district.",
    },
    facts: [
      {
        text: {
          pt: "A exploração da pedreira do Codaçal alargou os tipos de materiais próprios disponíveis.",
          en: "Opening the Codaçal quarry broadened the range of the company's own materials.",
        },
        source: "POCI-02-0853-FEDER-181020",
      },
    ],
    image: img("rosal-1", "Rosal", 1),
    gallery: [img("rosal-1", "Rosal", 1), img("rosal-2", "Rosal", 2)],
    closeup: "/images/materials/rosal-closeup.webp",
    texture: "/textures/rosal.jpg",
    featured: true,
  },
  {
    ...base,
    id: "m-11",
    slug: "rosal-extra",
    name: "Rosal Extra",
    quarryId: "codacal",
    colour: "rose",
    description: {
      pt: "Referência da pedreira do Codaçal, no distrito de Leiria. Fotografia e características a disponibilizar pela empresa.",
      en: "A reference from the Codaçal quarry in the Leiria district. Photography and characteristics to be provided by the company.",
    },
    facts: [],
    image: null,
    gallery: [],
    closeup: null,
    texture: null,
    featured: false,
  },
  {
    ...base,
    id: "m-12",
    slug: "moleanos-mix",
    name: "Moleanos Mix",
    quarryId: "moleanos",
    colour: "mixed",
    description: {
      pt: "Referência da pedreira de Moleanos, no distrito de Leiria. Fotografia e características a disponibilizar pela empresa.",
      en: "A reference from the Moleanos quarry in the Leiria district. Photography and characteristics to be provided by the company.",
    },
    facts: [SOURCE_MOLEANOS],
    image: null,
    gallery: [],
    closeup: null,
    texture: null,
    featured: false,
  },
];

export function getMaterial(slug: string): Material | undefined {
  return materials.find((m) => m.slug === slug);
}

export function getRelatedMaterials(material: Material, count = 3): Material[] {
  const sameQuarry = materials.filter((m) => m.slug !== material.slug && m.quarryId === material.quarryId);
  const sameColour = materials.filter(
    (m) => m.slug !== material.slug && m.quarryId !== material.quarryId && m.colour === material.colour,
  );
  const rest = materials.filter((m) => m.slug !== material.slug && !sameQuarry.includes(m) && !sameColour.includes(m));
  return [...sameQuarry, ...sameColour, ...rest].filter((m) => m.image).slice(0, count);
}

/** Lightweight shape passed to client components (no long text). */
export type MaterialSummary = Pick<
  Material,
  "slug" | "name" | "category" | "quarryId" | "colour" | "grain" | "finishes" | "applications" | "featured"
> & { image: { src: string; alt: string } | null; excerpt: string };
