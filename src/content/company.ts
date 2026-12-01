import type { Localized, SourceRef } from "./types";

/**
 * Verified company information.
 * Source: public website https://www.ruipedra.pt/ (consulted 2026-11-29)
 * and the public project sheets (PDF) linked from it.
 * Anything not listed here is NOT verified and must be shown as
 * "[REQUIRES COMPANY VALIDATION]".
 */

export const company = {
  legalName: "RUIPEDRA – World of Natural Stone, S.A.",
  shortName: "RUIPEDRA",
  founded: 1994,
  staffApprox: 100, // "cerca de 100 colaboradores" — ruipedra.pt
  factoriesCount: 3, // "três fábricas com tecnologia de ponta" — ruipedra.pt
  quarriesCount: 5, // "cinco pedreiras de pedra calcária" — ruipedra.pt
  region: {
    pt: "Casais Monizes, Serra d'Aire e Candeeiros — zona centro de Portugal",
    en: "Casais Monizes, Serra d'Aire e Candeeiros — central Portugal",
  } satisfies Localized,
  values: {
    pt: ["Qualidade", "Profissionalismo", "Variedade", "Inovação", "Competência", "Satisfação de Clientes"],
    en: ["Quality", "Professionalism", "Variety", "Innovation", "Competence", "Customer Satisfaction"],
  } satisfies Localized<string[]>,
  source: "ruipedra.pt" as SourceRef,
} as const;

export type Quarry = {
  id: string;
  name: string;
  district: "Santarém" | "Leiria";
  stones: string[];
};

/** Quarries — names, districts and extracted stones exactly as published. */
export const quarries: Quarry[] = [
  {
    id: "moca-creme",
    name: "Moca Creme",
    district: "Santarém",
    stones: ["Moca Creme grão fino / Relvinha", "Moca Creme grão médio", "Moca Creme grão grosso / Clássico"],
  },
  {
    id: "salgueira",
    name: "Salgueira",
    district: "Santarém",
    stones: [
      "Semi-Rígido – Grão Fino",
      "Semi-Rígido – Grão Médio",
      "Semi-Rígido – Grão Grosso",
      "Semi-Rígido – com Vergada",
    ],
  },
  {
    id: "moleanos",
    name: "Moleanos",
    district: "Leiria",
    stones: ["Moleanos Creme", "Moleanos Azul Claro", "Moleanos Azul Escuro", "Moleanos Mix"],
  },
  { id: "codacal", name: "Codaçal", district: "Leiria", stones: ["Rosal", "Rosal Extra"] },
  { id: "cadoico", name: "Cadoiço", district: "Leiria", stones: ["Atlântico Azul", "Atlântico Cinza"] },
];

export type Facility = {
  id: string;
  name: string;
  milestone: Localized;
  municipality: string;
  parish: string;
  district: string;
};

/** Industrial units as published on ruipedra.pt. */
export const facilities: Facility[] = [
  {
    id: "sede",
    name: "Sede – Casais Monizes",
    milestone: { pt: "Construída em 1994", en: "Built in 1994" },
    municipality: "Rio Maior",
    parish: "Alcobertas",
    district: "Santarém",
  },
  {
    id: "fabrica-1",
    name: "Fábrica 1 – Casais Monizes",
    milestone: { pt: "Construída em 1994", en: "Built in 1994" },
    municipality: "Rio Maior",
    parish: "Alcobertas",
    district: "Santarém",
  },
  {
    id: "fabrica-2",
    name: "Fábrica 2 – Casais Monizes",
    milestone: { pt: "Construída em 1999", en: "Built in 1999" },
    municipality: "Rio Maior",
    parish: "Alcobertas",
    district: "Santarém",
  },
  {
    id: "fabrica-3",
    name: "Fábrica 3 – Ataíja de Cima",
    milestone: { pt: "Adquirida em 2005", en: "Acquired in 2005" },
    municipality: "Alcobaça",
    parish: "Aljubarrota",
    district: "Leiria",
  },
];

/** Product typology published on ruipedra.pt ("Produtos"). */
export const productTypes: Localized<string[]> = {
  pt: [
    "Blocos",
    "Chapas",
    "Produtos em CNC",
    "Ladrilhos",
    "Lajeado",
    "Cubos / Paralelepípedos",
    "Lancil",
    "Revestimentos",
    "Fachadas",
    "Pavimentos",
    "Cantarias",
    "Degraus",
    "Balaústres",
    "Colunas",
    "Bancos / Mesas",
    "Limitadores de Trânsito",
    "Pedras Rústicas",
    "Peças Trabalhadas",
  ],
  en: [
    "Blocks",
    "Slabs",
    "CNC products",
    "Tiles",
    "Flagstones",
    "Cubes / Setts",
    "Kerbs",
    "Cladding",
    "Façades",
    "Flooring",
    "Ashlar work",
    "Steps",
    "Balusters",
    "Columns",
    "Benches / Tables",
    "Traffic bollards",
    "Rustic stone",
    "Worked pieces",
  ],
};

/** Contacts exactly as published on ruipedra.pt. */
export const contacts = {
  email: "geral@ruipedra.pt",
  sites: [
    {
      id: "casais-monizes",
      label: { pt: "Sede, Fábrica 1 e Fábrica 2", en: "Headquarters, Factory 1 and Factory 2" } satisfies Localized,
      address: ["Rua da Chousa Velha, nº 2", "Casais Monizes", "2040-015 Alcobertas", "Portugal"],
      phones: ["+351 243 409 090", "+351 966 927 761"],
    },
    {
      id: "ataija",
      label: { pt: "Fábrica 3", en: "Factory 3" } satisfies Localized,
      address: ["Estrada Nacional Nº1 (IC2) km 98", "Ataíja de Cima", "2460-713 Aljubarrota", "Portugal"],
      phones: ["+351 262 508 691"],
    },
  ],
  social: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/people/Ruipedra-SA/100078223008559/" },
    { id: "instagram", label: "Instagram", href: "https://instagram.com/ruipedrapt" },
  ],
} as const;

export type FundedProject = {
  code: string;
  title: string;
  programme: string;
  objective: Localized;
  region?: string;
  approved?: string;
  period?: string;
  eligibleCost: string;
  euSupport: string;
  summary: Localized<string[]>;
  pdf: string;
  source: SourceRef;
};

/**
 * Co-funded projects — transcribed from the public project sheets
 * linked on ruipedra.pt. Amounts in EUR exactly as published.
 */
export const fundedProjects: FundedProject[] = [
  {
    code: "COMPETE2030-FEDER-00354600",
    title: "Smart Stones – Sustainable, Circular and Digital",
    programme: "COMPETE 2030 · FEDER",
    objective: {
      pt: "Reforçar a posição competitiva da RUIPEDRA no mercado internacional.",
      en: "Strengthen RUIPEDRA's competitive position in the international market.",
    },
    eligibleCost: "10.197.241,12 €",
    euSupport: "4.078.896,45 €",
    summary: {
      pt: [
        "Diversificação do portefólio: produto ampliado com acabamentos computorizados para assemblagem.",
        "Reforço da economia circular: novo produto que resulta dos desperdícios.",
        "Incremento da produtividade associado a tecnologia emergente e robotizada.",
        "Reforço da sustentabilidade e da digitalização da operação.",
      ],
      en: [
        "Portfolio diversification: an extended product with computerised finishing for assembly.",
        "Circular economy: a new product made from production waste.",
        "Higher productivity through emerging and robotised technology.",
        "Stronger sustainability and digitalisation of operations.",
      ],
    },
    pdf: "https://www.ruipedra.pt/COMPETE2030-FEDER-00354600.pdf",
    source: "COMPETE2030-FEDER-00354600",
  },
  {
    code: "POCI-02-0853-FEDER-181020",
    title: "Portuguese stone building the world",
    programme: "COMPETE 2020 · FEDER",
    objective: {
      pt: "Reforçar a competitividade das pequenas e médias empresas.",
      en: "Strengthen the competitiveness of small and medium-sized enterprises.",
    },
    region: "Centro e Alentejo",
    approved: "01/06/2022",
    period: "01/05/2022 – 30/06/2023",
    eligibleCost: "9.485.208,40 €",
    euSupport: "1.897.041,68 €",
    summary: {
      pt: [
        "Reforço da capacidade de extração das pedreiras de Moleanos, Moca e Salgueira.",
        "Exploração da pedreira do Codaçal, alargando os materiais próprios disponíveis.",
        "Acabamento dos blocos nas pedreiras, sem necessidade de os deslocar às fábricas.",
        "Reforço da capacidade da fábrica de Casais Monizes.",
      ],
      en: [
        "Increased extraction capacity at the Moleanos, Moca and Salgueira quarries.",
        "Opening of the Codaçal quarry, broadening the company's own materials.",
        "Block finishing at the quarries, with no need to transport them to the factories.",
        "Increased capacity at the Casais Monizes factory.",
      ],
    },
    pdf: "https://www.ruipedra.pt/POCI-02-0853-FEDER-181020.pdf",
    source: "POCI-02-0853-FEDER-181020",
  },
  {
    code: "ALT20-01-0853-FEDER-046365",
    title: "Alargamento e enriquecimento da oferta da RUIPEDRA",
    programme: "Alentejo 2020 · FEDER",
    objective: {
      pt: "Reforçar a competitividade das PME.",
      en: "Strengthen SME competitiveness.",
    },
    region: "Rio Maior e Santarém",
    approved: "11/12/2019",
    period: "17/09/2019 – 31/12/2021",
    eligibleCost: "4.972.324,18 €",
    euSupport: "2.237.545,88 €",
    summary: {
      pt: [
        "Reforço da capacidade de extração da pedreira Moca.",
        "Exploração da pedreira da Salgueira, com uma nova referência de pedra.",
        "Reforço da capacidade tecnológica da fábrica de Casais Monizes.",
      ],
      en: [
        "Increased extraction capacity at the Moca quarry.",
        "Opening of the Salgueira quarry, adding a new stone reference.",
        "Technological upgrade of the Casais Monizes factory.",
      ],
    },
    pdf: "https://www.ruipedra.pt/ALT20-01-0853-FEDER-046365.pdf",
    source: "ALT20-01-0853-FEDER-046365",
  },
];

/**
 * Statement about the integrated process — from project sheet
 * ALT20-01-0853-FEDER-046365: "empresa integrada verticalmente, em que todo
 * o processo produtivo é desenvolvido internamente, desde a exploração à
 * transformação e comercialização de blocos e produtos finais."
 */
export const verticalIntegration: Localized = {
  pt: "Uma empresa verticalmente integrada: todo o processo produtivo é desenvolvido internamente, da exploração à transformação e comercialização de blocos e produtos finais.",
  en: "A vertically integrated company: the entire production process is carried out in-house, from extraction to processing and the sale of blocks and finished products.",
};
