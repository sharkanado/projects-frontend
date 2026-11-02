// Photos for the public pages. Files live in public/images/ (optimised copies;
// originals are in design-assets/originals/, outside the build).
// A slot falls back to a labelled placeholder if its file is missing or `src` is null.
export type PhotoSlotConfig = {
  id: string;
  label: string;
  brief: string;
  src: string | null;
  alt: string;
};

export const IMAGES = {
  hero: {
    id: "hero",
    label: "Zdjęcie główne",
    brief: "Pies w salce, ostra mordka, sprzęt w tle",
    src: "/images/hero.jpg",
    alt: "Dalmatyńczyk odpoczywający na niebieskim legowisku w salce Psi Kwadrat",
  },
  nosework: {
    id: "nosework",
    label: "Nosework",
    brief: "Pies węszący przy sprzęcie",
    src: "/images/nosework.jpg",
    alt: "Pies węszący przy fioletowym krążku podczas treningu nosework",
  },
  fitness: {
    id: "fitness",
    label: "Fitness dla psa",
    brief: "Pies na sprzęcie do fitnessu",
    src: "/images/fitness.jpg",
    alt: "Dalmatyńczyk stojący na piłce do fitnessu",
  },
  obedience: {
    id: "obedience",
    label: "Obedience",
    brief: "Pies przy pachołkach",
    src: "/images/obedience.jpg",
    alt: "Radosny pies przy pomarańczowych pachołkach",
  },
  play: {
    id: "play",
    label: "Zabawa",
    brief: "Pies z zabawką",
    src: "/images/play.jpg",
    alt: "Pies trzymający patyk między żółtymi zabawkami",
  },
  enrichment: {
    id: "enrichment",
    label: "Węszenie",
    brief: "Pies przy zabawce na przysmaki",
    src: "/images/enrichment.jpg",
    alt: "Pies przy różowej zabawce na przysmaki",
  },
  treats: {
    id: "treats",
    label: "Przysmaki",
    brief: "Pies przy koszykach z przysmakami",
    src: "/images/treats.jpg",
    alt: "Dalmatyńczyk przy koszykach z przysmakami",
  },
} satisfies Record<string, PhotoSlotConfig>;
