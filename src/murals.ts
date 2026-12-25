/** Chrome/neon wildstyle murals. Classic-era pieces keep historical kickers; 2026 products keep the 2026 wave. */

export type MuralId =
  | "cpr-extreme"
  | "cprcade"
  | "dangerous-meat"
  | "skisurfing"
  | "civilx"
  | "gem-stone-wood"
  | "scooter-bobomb"
  | "bases"
  | "echoes"
  | "elivanna-ai-lab"
  | "captain-christopher"
  | "genisly"
  | "odysseus"
  | "chris-coder"
  | "gemtrail"
  | "civilx-video-studio";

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
  "cpr-extreme": {
    id: "cpr-extreme",
    file: "/media/murals/cpr-extreme.webp",
    width: 1600,
    height: 900,
    title: "CPR Extreme",
    kicker: "Late 1990s · gaming news website",
    alt: "Chrome wildstyle mural for CPR Extreme, the late-1990s gaming news website",
  },
  cprcade: {
    id: "cprcade",
    file: "/media/murals/cprcade.webp",
    width: 1600,
    height: 900,
    title: "CPRcade",
    kicker: "2000–2002 · multiplayer gaming app",
    alt: "Chrome wildstyle mural for CPRcade, the 2000–2002 multiplayer gaming app",
  },
  "dangerous-meat": {
    id: "dangerous-meat",
    file: "/media/murals/dangerous-meat.webp",
    width: 1600,
    height: 900,
    title: "Dangerous Meat",
    kicker: "1990s Seattle band years",
    alt: "Chrome wildstyle mural for Dangerous Meat",
  },
  skisurfing: {
    id: "skisurfing",
    file: "/media/murals/skisurfing.webp",
    width: 1600,
    height: 900,
    title: "SkiSurfing",
    kicker: "2003–2008 · coastal freestyle films",
    alt: "Chrome wildstyle mural for SkiSurfing",
  },
  civilx: {
    id: "civilx",
    file: "/media/murals/civilx.webp",
    width: 1600,
    height: 900,
    title: "CiViLX",
    kicker: "2013–2026 · electronic music",
    alt: "Chrome wildstyle mural for CiViLX",
  },
  "gem-stone-wood": {
    id: "gem-stone-wood",
    file: "/media/murals/gem-stone-wood.webp",
    width: 1600,
    height: 900,
    title: "Gem Stone Wood",
    kicker: "2020–2026 · Pacific Northwest minerals",
    alt: "Chrome wildstyle mural for Gem Stone Wood",
  },
  "scooter-bobomb": {
    id: "scooter-bobomb",
    file: "/media/murals/scooter-bobomb.webp",
    width: 1600,
    height: 900,
    title: "Scooter Bobomb",
    kicker: "Seattle ride culture",
    alt: "Chrome wildstyle mural for Scooter Bobomb",
  },
  bases: {
    id: "bases",
    file: "/media/murals/bases.webp",
    width: 1600,
    height: 900,
    title: "BASES",
    kicker: "2026 · Fight for the Way Home",
    alt: "2026 chrome wildstyle mural for BASES: Fight for the Way Home",
  },
  echoes: {
    id: "echoes",
    file: "/media/murals/echoes.webp",
    width: 1600,
    height: 900,
    title: "ECHOES",
    kicker: "2026 · off-road simulator experiment",
    alt: "2026 chrome wildstyle mural for ECHOES",
  },
  "elivanna-ai-lab": {
    id: "elivanna-ai-lab",
    file: "/media/murals/elivanna-ai-lab.webp",
    width: 1600,
    height: 900,
    title: "Elivanna AI Lab",
    kicker: "2026 · local AI experiments",
    alt: "2026 chrome wildstyle mural for the Elivanna AI Lab",
  },
  "captain-christopher": {
    id: "captain-christopher",
    file: "/media/murals/captain-christopher.webp",
    width: 1600,
    height: 900,
    title: "Captain Christopher",
    kicker: "2020–2026 · aviation & drone films",
    alt: "Chrome wildstyle mural for Captain Christopher",
  },
  genisly: {
    id: "genisly",
    file: "/media/murals/genisly.webp",
    width: 1600,
    height: 900,
    title: "Genisly",
    kicker: "December 2026 · independent software",
    alt: "2026 chrome wildstyle mural for Genisly",
  },
  odysseus: {
    id: "odysseus",
    file: "/media/murals/odysseus.webp",
    width: 1600,
    height: 900,
    title: "Odysseus",
    kicker: "2026 · local AI workstation",
    alt: "2026 chrome wildstyle mural for Odysseus",
  },
  "chris-coder": {
    id: "chris-coder",
    file: "/media/murals/chris-coder.webp",
    width: 1600,
    height: 900,
    title: "Chris Coder",
    kicker: "2026 · programming environment",
    alt: "2026 chrome wildstyle mural for Chris Coder",
  },
  gemtrail: {
    id: "gemtrail",
    file: "/media/murals/gemtrail.webp",
    width: 1600,
    height: 900,
    title: "GemTrail",
    kicker: "2026 · mineral GPS field app",
    alt: "2026 chrome wildstyle mural for GemTrail",
  },
  "civilx-video-studio": {
    id: "civilx-video-studio",
    file: "/media/murals/civilx-video-studio.webp",
    width: 1600,
    height: 900,
    title: "CiViLX Video Studio",
    kicker: "2026 · desktop video editor",
    alt: "2026 chrome wildstyle mural for CiViLX Video Studio",
  },
};

export const muralList: Mural[] = [
  murals.genisly,
  murals.bases,
  murals.echoes,
  murals["elivanna-ai-lab"],
  murals.odysseus,
  murals["chris-coder"],
  murals.gemtrail,
  murals["civilx-video-studio"],
  murals["captain-christopher"],
  murals.civilx,
  murals["cpr-extreme"],
  murals.cprcade,
  murals["dangerous-meat"],
  murals.skisurfing,
  murals["scooter-bobomb"],
  murals["gem-stone-wood"],
];

export function muralById(id: MuralId): Mural {
  return murals[id];
}
