export const ch03Master = {
  title: "Chapter 3 — Captain Christopher: Taking Flight",
  kicker: "Complete · Full Native 4K60 Master, QC Passed",
  artwork: {
    webp: "/ch03-title-frame.webp",
    webpLarge: "/ch03-title-frame-2560.webp",
    jpeg: "/ch03-title-frame.jpg",
    alt: "Chapter 03 title frame: Captain Christopher, Taking Flight, over Mt. Baker from the Cessna wing",
  },
  specs: [
    { label: "Runtime", value: "9:52 · 592.92s" },
    { label: "Picture", value: "3840×2160 · 4K60" },
    { label: "Frame rate", value: "60 fps CFR" },
    { label: "Video", value: "H.264 High · 28.9 Mbps" },
    { label: "Color", value: "bt709" },
    { label: "Audio", value: "330 kbps · 48 kHz stereo AAC" },
    { label: "Master", value: "2.16 GB" },
    { label: "Release", value: "@CPRman on YouTube" },
  ],
  summary:
    "The full native 4K60 master of Chapter 3 is complete and QC passed. Runtime is 9:52. The edit is 60 beat-synced segments: a 4K animated title card, 58 peak moments, and a golden-hour sunset outro, scored to CiViLX’s Winged Things and Last Call. The release destination is the @CPRman YouTube channel.",
  edit: [
    { label: "Title card", value: "4K animated title card" },
    { label: "Peak moments", value: "58 beat-synced segments" },
    { label: "Outro", value: "Golden-hour sunset outro" },
    { label: "Score", value: "Winged Things and Last Call" },
  ],
} as const;

export type ChapterStatus = "complete" | "production" | "queued";

export const reelRuntime = {
  total: "1:00:36",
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
}[] = [
  {
    n: "01",
    title: "Origins: SkiSurfing & the 50-Country DVDs (2001–2008)",
    runtime: "08:06",
    status: "queued",
    badge: "Queued",
    body: "Queued for the 1-hour 4K60 career reel.",
  },
  {
    n: "02",
    title: "Early CiViLX: The First Videos (2013–2016)",
    runtime: "06:21",
    status: "queued",
    badge: "Queued",
    body: "Queued for the 1-hour 4K60 career reel.",
  },
  {
    n: "03",
    title: "Captain Christopher: Taking Flight",
    runtime: "09:52",
    status: "complete",
    badge: "Complete",
    body: "Complete (Native 4K60 Master, 60 segments, 2.16 GB, QC passed; scored to CiViLX Winged Things & Last Call).",
  },
  {
    n: "04",
    title: "Drone Life: Above the Northwest & Hawaii",
    runtime: "08:21",
    status: "production",
    badge: "In Production",
    body: "In Production (Native 4K60 — 16 drone masters incl. 8K Hawaii/July 4 downloaded, beat-aligned CiViLX Life Or A Dream -> In A Dream audio mastered, 4K60 title card rendered, rendering segments).",
  },
  {
    n: "05",
    title: "Off-Road & Crawlers: Dirt, Rock, and Trails",
    runtime: "06:57",
    status: "queued",
    badge: "Queued",
    body: "Queued for the 1-hour 4K60 career reel.",
  },
  {
    n: "06",
    title: "Rolling & Coastline: Onewheel, Streets, and Shores",
    runtime: "05:00",
    status: "queued",
    badge: "Queued",
    body: "Queued for the 1-hour 4K60 career reel.",
  },
  {
    n: "07",
    title: "Rockhound: Jade, Quartz & Gem Stone Wood",
    runtime: "08:00",
    status: "queued",
    badge: "Queued",
    body: "Queued for the 1-hour 4K60 career reel.",
  },
  {
    n: "08",
    title: "CiViLX 2026, ECHOES & The Seattle Finale",
    runtime: "08:00",
    status: "queued",
    badge: "Queued",
    body: "Queued for the 1-hour 4K60 career reel.",
  },
];
