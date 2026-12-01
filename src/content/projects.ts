import type { ImageAsset } from "./types";

/**
 * Portfolio photographs published (without captions) in the "Portfólio"
 * section of ruipedra.pt.
 *
 * Project names, clients, architects, locations and the stones used are NOT
 * published, so none are stated here. `application` describes only what is
 * visible in the photograph. Every entry needs company validation.
 */
export type PortfolioItem = {
  id: string;
  image: ImageAsset;
  application: "facade" | "interior" | "paving" | "exterior" | "wall";
  orientation: "landscape" | "portrait";
  title: null; // intentionally empty until validated
  location: null;
  materialSlug: null;
};

const item = (
  n: number,
  application: PortfolioItem["application"],
  orientation: PortfolioItem["orientation"],
  altPt: string,
  altEn: string,
): PortfolioItem => {
  const id = String(n).padStart(2, "0");
  return {
    id,
    image: { src: `/images/projects/portfolio-${id}.webp`, alt: { pt: altPt, en: altEn }, origin: "company" },
    application,
    orientation,
    title: null,
    location: null,
    materialSlug: null,
  };
};

export const portfolio: PortfolioItem[] = [
  item(1, "exterior", "landscape", "Moradia contemporânea com piscina e pavimentos exteriores em pedra clara", "Contemporary residence with pool and light stone exterior paving"),
  item(2, "facade", "landscape", "Fachada curva revestida a pedra calcária clara, vista de baixo", "Curved façade clad in light limestone, seen from below"),
  item(3, "facade", "landscape", "Edifício de vários pisos com fachada em pedra natural clara", "Multi-storey building with a light natural stone façade"),
  item(4, "interior", "landscape", "Átrio interior amplo com pavimento em pedra polida", "Spacious interior lobby with a polished stone floor"),
  item(5, "wall", "portrait", "Lareira exterior revestida com blocos de pedra de face rústica", "Outdoor fireplace clad in rustic-faced stone blocks"),
  item(6, "interior", "portrait", "Parede interior em pedra com iluminação rasante dourada", "Interior stone wall with warm grazing light"),
  item(7, "facade", "landscape", "Moradia de volumes brancos com revestimento em pedra", "White volumetric house with stone cladding"),
  item(8, "facade", "landscape", "Conjunto residencial com fachadas angulares em pedra clara", "Residential complex with angular light stone façades"),
  item(9, "interior", "portrait", "Escadaria interior com degraus em pedra escura", "Interior staircase with dark stone steps"),
  item(10, "facade", "landscape", "Edifício de linguagem clássica com fachada em pedra", "Classical-style building with a stone façade"),
  item(11, "paving", "landscape", "Espaço público pedonal com pavimento em lajes de pedra", "Pedestrian public space paved with stone slabs"),
  item(12, "wall", "landscape", "Fachada em pedra com acabamento texturado", "Stone façade with a textured finish"),
  item(13, "interior", "landscape", "Zona de estar interior com pavimento em pedra clara", "Interior lounge with light stone flooring"),
  item(14, "paving", "landscape", "Pavimento exterior em pedra com elementos de drenagem", "Exterior stone paving with drainage elements"),
  item(15, "facade", "landscape", "Edifício urbano com fachada curva em pedra clara", "Urban building with a curved light stone façade"),
  item(16, "interior", "portrait", "Entrada interior com parede de pedra e iluminação", "Interior entrance with an illuminated stone wall"),
];
