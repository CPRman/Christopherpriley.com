export const ch03Master = {
  title: "Chapter 3 — Captain Christopher: Taking Flight",
  kicker: "Mastered 4K60 · Native 4K60 Master, QC Passed",
  artwork: {
    webp: "/ch03-title-frame.webp",
    webpLarge: "/ch03-title-frame-2560.webp",
    jpeg: "/ch03-title-frame.jpg",
    alt: "Chapter 03 title frame: Captain Christopher, Taking Flight, over Mt. Baker from the Cessna wing",
  },
  specs: [
    { label: "Runtime", value: "09:53 · native 4K60" },
    { label: "Picture", value: "3840×2160 · 4K60" },
    { label: "Frame rate", value: "60 fps CFR" },
    { label: "Video", value: "H.264 High · 28.9 Mbps" },
    { label: "Color", value: "bt709" },
    { label: "Audio", value: "330 kbps · 48 kHz stereo AAC" },
    { label: "Master", value: "2.16 GB" },
    { label: "Release", value: "@CPRman on YouTube" },
  ],
  summary:
    "Chapter 3 is mastered at native 4K60. Runtime is 09:53. The edit is 60 beat-synced segments: a 4K animated title card, 58 peak moments, and a golden-hour sunset outro, scored to CiViLX’s Winged Things and Last Call. The release destination is the @CPRman YouTube channel.",
  edit: [
    { label: "Title card", value: "4K animated title card" },
    { label: "Peak moments", value: "58 beat-synced segments" },
    { label: "Outro", value: "Golden-hour sunset outro" },
    { label: "Score", value: "Winged Things and Last Call" },
  ],
} as const;

export type ChapterStatus = "complete" | "production" | "queued";

export const reelRuntime = {
  total: "1-hour premiere",
  mastered: "50:57",
  masteredCount: "7 of 8",
  remaining: "Chapter 8",
  shots: "360 shots",
  sources: "106 source videos",
} as const;

export const reelChapters: {
  n: string;
  title: string;
  runtime: string;
  status: ChapterStatus;
  badge: string;
  body: string;
  details: string[];
}[] = [
  {
    n: "01",
    title: "SkiSurfing",
    runtime: "06:40",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Pacific Northwest wave-surfing, freestyle competitions, Long Beach and Westport beach events, and the DVD era.",
    details: [
      "Pacific Northwest wave-surfing and freestyle competitions sit at the front of the hour.",
      "He hosted beach events at Long Beach and Westport, Washington.",
      "The DVD era includes Waterproof and The Breakers.",
      "The chapter is scored to CiViLX Railguns through Highway One Oh One.",
    ],
  },
  {
    n: "02",
    title: "Early CiViLX",
    runtime: "06:13",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Seattle EDM and drum-and-bass roots, live sets, multi-instrument studio sessions, and early visual experiments.",
    details: [
      "The chapter stays with the Seattle EDM and drum-and-bass roots of CiViLX.",
      "Live sets and multi-instrument studio sessions carry the middle of the cut.",
      "Early visual experiments sit beside the first recordings.",
    ],
  },
  {
    n: "03",
    title: "Captain Christopher",
    runtime: "09:53",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Flight school at Regal Air, the Part 61 Private Pilot License in April 2021, and Pacific Northwest flying.",
    details: [
      "After a life-altering event, he went back to flight school at Regal Air, starting in September 2019.",
      "He earned his Part 61 Private Pilot License in April 2021.",
      "The films stay with Pacific Northwest flying: beach airports, Mt. Baker, the San Juan Islands, and the Cascades.",
      "Captain Christopher is a personal handle for this chapter.",
    ],
  },
  {
    n: "04",
    title: "Drone Life",
    runtime: "08:22",
    status: "complete",
    badge: "Mastered 4K60",
    body: "FAA Part 107 aerial cinematography across Washington coastlines, mountains, and cities.",
    details: [
      "He is certified as an FAA Part 107 drone pilot, dated December 2024.",
      "The aerials cover Washington coastlines, mountains, and cities.",
      "Later catalog pieces include native 4K60 work and the 2026 8K60 films.",
    ],
  },
  {
    n: "05",
    title: "Off-Road & Crawlers",
    runtime: "06:58",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Pacific Northwest trails, scale RC crawlers, and backcountry exploration.",
    details: [
      "Jeep and ORV trails across Washington sit with the backcountry films.",
      "Scale RC crawlers keep a smaller, slower line through the same dirt and rock.",
      "Named passages already on the site include Walker Valley ORV and Split Rock.",
    ],
  },
  {
    n: "06",
    title: "Rolling & Coastline",
    runtime: "05:01",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Downtown Seattle Onewheel and electric-vehicle group rides, Scooter Bobomb, and coastal runs.",
    details: [
      "He managed large Onewheel and electric-vehicle group rides around downtown Seattle.",
      "For several years he rode the local Seattle scooter scene as Scooter Bobomb.",
      "Coastal runs take in Ocean Shores, Orcas Island, and the longer shoreline films.",
    ],
  },
  {
    n: "07",
    title: "Rockhound",
    runtime: "07:52",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Washington jade field trips, wet-saw lapidary work, Northwest JadeFest, and Gem Stone Wood stones.",
    details: [
      "Washington jade field trips open the chapter, then the shop work.",
      "Wet-saw lapidary cutting covers rhodonite and jade.",
      "Northwest JadeFest sits with the public jade years.",
      "Pixie Dust UV Quartz, Moonglow Calcite, and Gem Stone Wood close the stone passage.",
      "The chapter is scored to CiViLX Fusion through Carbon.",
    ],
  },
  {
    n: "08",
    title: "CiViLX 2026 / ECHOES Finale",
    runtime: "In Production",
    status: "production",
    badge: "In Production",
    body: "The remaining chapter before the full 1-hour premiere on @CPRman: The System, Father, ECHOES, BASES, and the Genisly 2026 creative wave.",
    details: [
      "Chapter 8 is the last unfinished master before the full 1-hour premiere on @CPRman.",
      "The cut is planned around The System, Father, ECHOES, BASES, and the Genisly 2026 creative wave.",
      "ECHOES cinematic trailers have been produced. They are not on YouTube yet.",
    ],
  },
];
