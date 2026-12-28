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
  total: "01:00:34",
  mastered: "01:00:34",
  masteredCount: "8 of 8",
  remaining: "Queued for @CPRman",
  shots: "360 shots",
  sources: "106 source videos",
} as const;

export const careerReelMaster = {
  title: "Career Video Reel",
  kicker: "8 of 8 Chapters Mastered — Full 1-Hour Native 4K60 Master (01:00:34)",
  artwork: {
    webp: "/career-reel-1hr-thumb.webp",
    webpLarge: "/career-reel-1hr-thumb-2560.webp",
    jpeg: "/career-reel-1hr-thumb.jpg",
    alt: "Career Video Reel thumbnail: Christopher Riley, native 4K 60fps, with SkiSurfing, CiViLX, Captain Christopher, mountain flight, RC crawler, Onewheel, jade, and a night portrait",
  },
  summary:
    "The full 1-hour Career Video Reel is mastered at native 4K60. Runtime is 01:00:34. All eight chapters are complete. Both native 4K60 masters are queued for @CPRman YouTube.",
} as const;

export const photographyShowcase = {
  title: "High-Res Photography Showcase",
  kicker: "Native 4K60 · 117 Curated Photos · 05:46",
  runtime: "05:46",
  photoCount: "117",
  artwork: {
    webp: "/photography-showcase-thumb.webp",
    webpLarge: "/photography-showcase-thumb-2560.webp",
    jpeg: "/photography-showcase-thumb.jpg",
    alt: "Photography Showcase thumbnail: Christopher Riley, native 4K 60fps, with coastal water, snow flight, PWC riding, a waterfall canyon, forest aerials, and polished jade",
  },
  soundtrack: ["Winged Things", "Life Or A Dream", "Father"] as const,
  summary:
    "The matching High-Res Photography Showcase is complete: 117 curated photos, 05:46, native 4K60. The original CiViLX soundtrack is Winged Things, Life Or A Dream, and Father. Both native 4K60 masters are queued for @CPRman YouTube.",
} as const;

export const reelChapters: {
  n: string;
  title: string;
  start: string;
  runtime: string;
  status: ChapterStatus;
  badge: string;
  body: string;
  details: string[];
}[] = [
  {
    n: "01",
    title: "Origins — SkiSurfing & the 50-Country DVDs",
    start: "00:00:00",
    runtime: "06:40",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Pacific Northwest wave-surfing, freestyle competitions, Long Beach and Westport beach events, and the DVD era.",
    details: [
      "The chapter opens the hour at 00:00:00 and runs 06:40.",
      "Pacific Northwest wave-surfing and freestyle competitions sit at the front of the hour.",
      "He hosted beach events at Long Beach and Westport, Washington.",
      "The DVD era includes Waterproof and The Breakers. The four SkiSurfing movie DVDs sold in 50+ countries.",
      "The chapter is scored to CiViLX Railguns through Highway One Oh One.",
    ],
  },
  {
    n: "02",
    title: "Early CiViLX — The First Videos",
    start: "00:06:40",
    runtime: "06:13",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Seattle EDM and drum-and-bass roots, live sets, multi-instrument studio sessions, and early visual experiments.",
    details: [
      "The chapter starts at 00:06:40 and runs 06:13.",
      "The chapter stays with the Seattle EDM and drum-and-bass roots of CiViLX.",
      "Live sets and multi-instrument studio sessions carry the middle of the cut.",
      "Early visual experiments sit beside the first recordings.",
    ],
  },
  {
    n: "03",
    title: "Captain Christopher — Taking Flight",
    start: "00:12:53",
    runtime: "09:53",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Flight school at Regal Air, the Part 61 Private Pilot License in April 2021, and Pacific Northwest flying.",
    details: [
      "The chapter starts at 00:12:53 and runs 09:53.",
      "After a life-altering event, he went back to flight school at Regal Air, starting in September 2019.",
      "He earned his Part 61 Private Pilot License in April 2021.",
      "The films stay with Pacific Northwest flying: beach airports, Mt. Baker, the San Juan Islands, and the Cascades.",
      "Captain Christopher is a personal handle for this chapter.",
    ],
  },
  {
    n: "04",
    title: "Drone Life — Above the Northwest & Hawaii",
    start: "00:22:46",
    runtime: "08:22",
    status: "complete",
    badge: "Mastered 4K60",
    body: "FAA Part 107 aerial cinematography across Washington coastlines, mountains, cities, and later Hawaii films.",
    details: [
      "The chapter starts at 00:22:46 and runs 08:22.",
      "He is certified as an FAA Part 107 drone pilot, dated December 2024.",
      "The aerials cover Washington coastlines, mountains, and cities.",
      "Later catalog pieces include native 4K60 work and the 2026 8K60 films, including Hawaii 2026.",
    ],
  },
  {
    n: "05",
    title: "Off-Road & Crawlers — Dirt, Rock, and Trails",
    start: "00:31:07",
    runtime: "06:58",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Pacific Northwest trails, scale RC crawlers, and backcountry exploration.",
    details: [
      "The chapter starts at 00:31:07 and runs 06:58.",
      "Jeep and ORV trails across Washington sit with the backcountry films.",
      "Scale RC crawlers keep a smaller, slower line through the same dirt and rock.",
      "Named passages already on the site include Walker Valley ORV and Split Rock.",
    ],
  },
  {
    n: "06",
    title: "Rolling & Coastline — Onewheel, Streets, and Shores",
    start: "00:38:05",
    runtime: "05:01",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Downtown Seattle Onewheel and electric-vehicle group rides, Scooter Bobomb, and coastal runs.",
    details: [
      "The chapter starts at 00:38:05 and runs 05:01.",
      "He managed large Onewheel and electric-vehicle group rides around downtown Seattle.",
      "For several years he rode the local Seattle scooter scene as Scooter Bobomb.",
      "Coastal runs take in Ocean Shores, Orcas Island, and the longer shoreline films.",
    ],
  },
  {
    n: "07",
    title: "Rockhound — Jade, Quartz & Gem Stone Wood",
    start: "00:43:05",
    runtime: "07:52",
    status: "complete",
    badge: "Mastered 4K60",
    body: "Washington jade field trips, wet-saw lapidary work, Northwest JadeFest, and Gem Stone Wood stones.",
    details: [
      "The chapter starts at 00:43:05 and runs 07:52.",
      "Washington jade field trips open the chapter, then the shop work.",
      "Wet-saw lapidary cutting covers rhodonite and jade.",
      "Northwest JadeFest sits with the public jade years.",
      "Pixie Dust UV Quartz, Moonglow Calcite, and Gem Stone Wood close the stone passage.",
      "The chapter is scored to CiViLX Fusion through Carbon.",
    ],
  },
  {
    n: "08",
    title: "CiViLX 2026, ECHOES & The Seattle Finale",
    start: "00:50:57",
    runtime: "09:37",
    status: "complete",
    badge: "Mastered 4K60",
    body: "The closing chapter of the 1-hour master: CiViLX 2026, ECHOES cinematic trailers, and a Seattle finale.",
    details: [
      "The chapter starts at 00:50:57 and runs 09:37, closing the 01:00:34 master.",
      "CiViLX 2026 work includes Father, a tribute to his late father, and the later remakes.",
      "ECHOES cinematic trailers sit in the cut. They are not on YouTube yet. ECHOES was discontinued in December 2026.",
      "The hour closes on a Seattle aerial.",
      "The full 1-hour native 4K60 master is queued for @CPRman YouTube.",
    ],
  },
];

export const photographyChapters: {
  n: string;
  title: string;
  start: string;
  photos: string;
  body: string;
  details: string[];
}[] = [
  {
    n: "01",
    title: "Opening & Chapter 1: Early Roots & The Seattle Era",
    start: "00:00",
    photos: "10 photos",
    body: "The opening stills stay with early roots and the Seattle years.",
    details: [
      "The showcase opens at 00:00 with 10 photos.",
      "The passage stays general: Cupertino roots, the move to Seattle, and the early city years.",
    ],
  },
  {
    n: "02",
    title: "SkiSurfing & PWC Freestyle",
    start: "00:33",
    photos: "14 photos",
    body: "Wave-surfing, freestyle riding, and the personal-watercraft years.",
    details: [
      "The chapter starts at 00:33 with 14 photos.",
      "The stills sit with SkiSurfing, Long Beach and Westport beach events, and the DVD-era riding.",
    ],
  },
  {
    n: "03",
    title: "Aviation & Captain Christopher",
    start: "01:14",
    photos: "20 photos",
    body: "Flight school, Pacific Northwest flying, and the Captain Christopher films.",
    details: [
      "The chapter starts at 01:14 with 20 photos.",
      "Captain Christopher is a personal handle for the flying chapter.",
      "The stills stay with the Cessna, beach airports, and mountain flying.",
    ],
  },
  {
    n: "04",
    title: "Drone Life & PNW Aerials",
    start: "02:12",
    photos: "16 photos",
    body: "Part 107 aerials across Washington coastlines, mountains, and cities.",
    details: [
      "The chapter starts at 02:12 with 16 photos.",
      "The stills stay with Drone Life aerials from the Pacific Northwest catalog.",
    ],
  },
  {
    n: "05",
    title: "Off-Road, Crawlers & Coastline",
    start: "02:58",
    photos: "16 photos",
    body: "Trails, scale crawlers, Onewheel, and shoreline rides.",
    details: [
      "The chapter starts at 02:58 with 16 photos.",
      "The stills take in Washington trails, RC crawling, and coastal rolling.",
    ],
  },
  {
    n: "06",
    title: "Rockhound — Washington Jade & UV Minerals",
    start: "03:45",
    photos: "17 photos",
    body: "Washington jade, ultraviolet minerals, and Gem Stone Wood shop work.",
    details: [
      "The chapter starts at 03:45 with 17 photos.",
      "The stills stay with jade field trips, lapidary cutting, and ultraviolet quartz.",
      "Sensitive mineral locations stay unpublished.",
    ],
  },
  {
    n: "07",
    title: "CiViLX & The 2026 Creative Wave",
    start: "04:34",
    photos: "15 photos",
    body: "CiViLX recordings, music-video stills, and the 2026 creative wave.",
    details: [
      "The chapter starts at 04:34 with 15 photos.",
      "The stills sit with CiViLX and the 2026 software and film wave, including Genisly, BASES, and ECHOES.",
    ],
  },
  {
    n: "08",
    title: "In Memory of Dad — Tribute Finale",
    start: "05:18",
    photos: "9 photos",
    body: "A quiet closing tribute. The longer family notes stay off this page.",
    details: [
      "The chapter starts at 05:18 with 9 photos and closes the 05:46 showcase.",
      "The passage is a tribute to his late father, scored in part to CiViLX Father.",
      "Private family details stay off the public site.",
    ],
  },
];
