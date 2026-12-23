/** 2026 chrome/neon wildstyle murals from the graffiti-2026-v2 pack. */

export type MuralId =
  | "cpr-extreme-cprcade"
  | "dangerous-meat"
  | "skisurfing"
  | "civilx"
  | "gem-stone-wood"
  | "scooter-bobomb"
  | "bases"
  | "echoes"
  | "elivanna-ai-lab"
  | "captain-christopher";

export type Mural = {
  id: MuralId;
  file: string;
  width: 1600;
  height: 900;
  title: string;
  kicker: string;
  alt: string;
};

export const murals: Record<MuralId, Mural> = {
  "cpr-extreme-cprcade": {
    id: "cpr-extreme-cprcade",
    file: "/media/murals/cpr-extreme-cprcade.webp",
    width: 1600,
    height: 900,
    title: "CPR Extreme / CPRcade",
    kicker: "1998–2002 · gaming network",
    alt: "2026 chrome wildstyle mural for CPR Extreme and CPRcade",
  },
  "dangerous-meat": {
    id: "dangerous-meat",
    file: "/media/murals/dangerous-meat.webp",
    width: 1600,
    height: 900,
    title: "Dangerous Meat",
    kicker: "1990s Seattle band years",
    alt: "2026 chrome wildstyle mural for Dangerous Meat",
  },
  skisurfing: {
    id: "skisurfing",
    file: "/media/murals/skisurfing.webp",
    width: 1600,
    height: 900,
    title: "SkiSurfing",
    kicker: "Coastal freestyle films",
    alt: "2026 chrome wildstyle mural for SkiSurfing",
  },
  civilx: {
    id: "civilx",
    file: "/media/murals/civilx.webp",
    width: 1600,
    height: 900,
    title: "CiViLX",
    kicker: "Electronic music",
    alt: "2026 chrome wildstyle mural for CiViLX",
  },
  "gem-stone-wood": {
    id: "gem-stone-wood",
    file: "/media/murals/gem-stone-wood.webp",
    width: 1600,
    height: 900,
    title: "Gem Stone Wood",
    kicker: "Pacific Northwest minerals",
    alt: "2026 chrome wildstyle mural for Gem Stone Wood",
  },
  "scooter-bobomb": {
    id: "scooter-bobomb",
    file: "/media/murals/scooter-bobomb.webp",
    width: 1600,
    height: 900,
    title: "Scooter Bobomb",
    kicker: "Seattle ride culture",
    alt: "2026 chrome wildstyle mural for Scooter Bobomb",
  },
  bases: {
    id: "bases",
    file: "/media/murals/bases.webp",
    width: 1600,
    height: 900,
    title: "BASES",
    kicker: "Fight for the Way Home",
    alt: "2026 chrome wildstyle mural for BASES: Fight for the Way Home",
  },
  echoes: {
    id: "echoes",
    file: "/media/murals/echoes.webp",
    width: 1600,
    height: 900,
    title: "ECHOES",
    kicker: "Off-road simulator experiment",
    alt: "2026 chrome wildstyle mural for ECHOES",
  },
  "elivanna-ai-lab": {
    id: "elivanna-ai-lab",
    file: "/media/murals/elivanna-ai-lab.webp",
    width: 1600,
    height: 900,
    title: "Elivanna AI Lab",
    kicker: "Local AI experiments",
    alt: "2026 chrome wildstyle mural for the Elivanna AI Lab",
  },
  "captain-christopher": {
    id: "captain-christopher",
    file: "/media/murals/captain-christopher.webp",
    width: 1600,
    height: 900,
    title: "Captain Christopher",
    kicker: "Aviation & drone films",
    alt: "2026 chrome wildstyle mural for Captain Christopher",
  },
};

export const muralList: Mural[] = [
  murals["captain-christopher"],
  murals.civilx,
  murals["cpr-extreme-cprcade"],
  murals["dangerous-meat"],
  murals.skisurfing,
  murals["scooter-bobomb"],
  murals["gem-stone-wood"],
  murals.bases,
  murals.echoes,
  murals["elivanna-ai-lab"],
];

export function muralById(id: MuralId): Mural {
  return murals[id];
}
