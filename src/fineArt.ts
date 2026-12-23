/** Museum-grade 1600×900 mixed-media tapestries from the fine-art-v3 pack. */

export type FineArtId = "pnw-tapestry" | "soundwave-chaos" | "pacific-wave-seattle" | "uv-crystal-cathedral";

export type FineArt = {
  id: FineArtId;
  file: string;
  width: 1600;
  height: 900;
  title: string;
  alt: string;
};

export const fineArt: Record<FineArtId, FineArt> = {
  "pnw-tapestry": {
    id: "pnw-tapestry",
    file: "/media/art/pnw-tapestry.webp",
    width: 1600,
    height: 900,
    title: "Pacific Northwest tapestry",
    alt: "Bioluminescent Pacific Northwest forest with liquid-chrome aurora, ultraviolet crystals, gold-leaf calligraphy, and torn wheatpaste edges",
  },
  "soundwave-chaos": {
    id: "soundwave-chaos",
    file: "/media/art/soundwave-chaos.webp",
    width: 1600,
    height: 900,
    title: "Soundwave chaos",
    alt: "Abstract neon cyan, magenta, and violet soundwave with liquid-chrome expressionist painting",
  },
  "pacific-wave-seattle": {
    id: "pacific-wave-seattle",
    file: "/media/art/pacific-wave-seattle.webp",
    width: 1600,
    height: 900,
    title: "Pacific wave over Seattle",
    alt: "Stylized chrome Pacific wave exploding in gold-leaf sunset drips over the Seattle skyline",
  },
  "uv-crystal-cathedral": {
    id: "uv-crystal-cathedral",
    file: "/media/art/uv-crystal-cathedral.webp",
    width: 1600,
    height: 900,
    title: "Ultraviolet crystal cathedral",
    alt: "Glowing ultraviolet Pixie Dust Quartz and Washington emerald jade crystal cathedral",
  },
};

