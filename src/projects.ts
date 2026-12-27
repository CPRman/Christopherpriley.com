/**
 * Structured 30-project universe extracted from the December 23, 2026 master biography handoff.
 * Status labels follow Section 30: published work is kept distinct from active builds,
 * prototypes, experimental research, proposed media, and discontinued experiments.
 */

export type ProjectStatus =
  | "published"
  | "established"
  | "active"
  | "beta"
  | "prototype"
  | "experimental"
  | "discontinued"
  | "proposed"
  | "unpublished";

export type ProjectWorld = "games" | "ai" | "music" | "geology" | "ride" | "craft";

export type ProjectLink = { label: string; href: string };

export type UniverseProject = {
  n: string;
  id: string;
  title: string;
  world: ProjectWorld;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  deeper: string[];
  era: string;
  mural?: string;
  links?: ProjectLink[];
};

export const statusCopy: Record<ProjectStatus, string> = {
  published: "Published / released work",
  established: "Established practice",
  active: "Active build",
  beta: "Beta / testing",
  prototype: "Prototype",
  experimental: "Experimental research",
  discontinued: "Discontinued experiment",
  proposed: "Proposed / in development",
  unpublished: "Unpublished preservation work",
};

export const worldCopy: Record<ProjectWorld, { title: string; kicker: string }> = {
  games: { title: "Games & interactive worlds", kicker: "Playable experiments and published interfaces" },
  ai: { title: "AI & experimental computing lab", kicker: "Local tools, memory, and research" },
  music: { title: "Music & nightlife", kicker: "CiViLX, band years, and the club chapter" },
  geology: { title: "Gem Stone Wood & geology", kicker: "Jade, quartz, teaching, and field work" },
  ride: { title: "Aviation, action sports & ride culture", kicker: "Land, water, and air" },
  craft: { title: "Craft, teaching & independent sites", kicker: "The through-line of building" },
};

export const universeProjects: UniverseProject[] = [
  {
    n: "01",
    id: "civilx",
    title: "CiViLX",
    world: "music",
    status: "published",
    statusLabel: "Published catalog",
    era: "2013–2026",
    summary:
      "Christopher’s electronic music identity: a self-taught producer writing cinematic, drum-and-bass, and concept-driven work under CiViLX.",
    deeper: [
      "The catalog is distributed across Spotify, Apple Music, Bandcamp, Mixcloud, ReverbNation, SoundCloud, and Beatport.",
      "He writes music and lyrics, plays most instruments and sings, with guitar as his favorite, and prefers to score his own films and games with original CiViLX tracks.",
      "He composed the 12-track electronic rock opera The System.",
      "CiViLX Records is the independent branding and publishing identity around the catalog.",
    ],
    mural: "/media/murals/civilx.webp",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/artist/74xFsXaVj4Hur5N9POQ2JY" },
      { label: "Facebook · DJ CiViLX", href: "https://www.facebook.com/DJCiViLX/" },
    ],
  },
  {
    n: "02",
    id: "civilx-records",
    title: "CiViLX Records",
    world: "music",
    status: "established",
    statusLabel: "Independent branding",
    era: "2013–2026",
    summary: "The publishing and catalog identity around CiViLX releases, artwork, and promotion.",
    deeper: [
      "Used for independent music publishing, catalog management, radio submissions, and music-video production.",
      "Promotional work has included international outreach and automated release workflows.",
    ],
    mural: "/media/murals/civilx.webp",
  },
  {
    n: "03",
    id: "the-system",
    title: "The System",
    world: "music",
    status: "published",
    statusLabel: "Concept album",
    era: "CiViLX catalog",
    summary: "A 12-track electronic rock opera he composed, one of the flagship CiViLX projects.",
    deeper: [
      "Track list: Dark Tripper, Drones, Girls and Boys, In A Dream, Our Time, Railguns, Sing With Me, Sinister, The Bassment, The System, Utopia, Winged Things.",
      "The later career-reel chapters reuse pieces from this world, including Winged Things and In A Dream.",
    ],
    mural: "/media/murals/civilx.webp",
  },
  {
    n: "04",
    id: "i-made-this",
    title: "I Made This",
    world: "music",
    status: "published",
    statusLabel: "Original album",
    era: "2011",
    summary: "An original CiViLX album in the published catalog, kept beside The System as a named body of work.",
    deeper: ["Presented here as a published album title from the December 2026 handoff, without invented chart or sales claims."],
    mural: "/media/murals/civilx.webp",
  },
  {
    n: "05",
    id: "gem-stone-wood",
    title: "Gem Stone Wood",
    world: "geology",
    status: "established",
    statusLabel: "Mineral business",
    era: "2020–2026",
    summary:
      "Christopher’s mineral, gemstone, and lapidary practice: prospecting, cutting, polishing, teaching, and selling Pacific Northwest material.",
    deeper: [
      "After geology at the University of Washington online, he prospected local Washington minerals with his Jeep and dirt bikes, including an 80-mile electric dirt bike.",
      "Washington jade field hunting and wet-saw lapidary cutting of rhodonite and jade sit with the shop work.",
      "Northwest JadeFest is part of the public jade circuit around that field and shop work.",
      "The workshop covers jade, quartz, calcite, fluorescent minerals, lapidary rough, handmade jewelry, and educational specimens.",
      "Pixie Dust UV Quartz and Moonglow Calcite are trade or descriptive names, not formal mineralogical classifications.",
      "Public doors: gemstonewood.com and the Gem Stone Wood Facebook page.",
    ],
    mural: "/media/murals/gem-stone-wood.webp",
    links: [
      { label: "gemstonewood.com", href: "https://gemstonewood.com" },
      { label: "Facebook", href: "https://www.facebook.com/gemstonewoodcom" },
    ],
  },
  {
    n: "06",
    id: "gsw-mobile",
    title: "Gem Stone Wood Mobile",
    world: "geology",
    status: "active",
    statusLabel: "Active digital build",
    era: "2020s",
    summary: "A digital companion for the mineral business: catalog, education, photography, and shop pathways.",
    deeper: [
      "Development has included a business website, mobile application work, a digital mineral catalog, and educational content.",
      "Treat store availability as unverified unless a public listing is confirmed.",
    ],
    mural: "/media/murals/gem-stone-wood.webp",
  },
  {
    n: "07",
    id: "gemtrail",
    title: "GemTrail",
    world: "geology",
    status: "beta",
    statusLabel: "Android beta",
    era: "2026",
    summary:
      "A mineral-exploration and GPS mapping application grown from Christopher’s own jade and rockhounding field work.",
    deeper: [
      "Objectives include private mineral locations, offline maps, trail recording, community submissions, tide information, and educational media.",
      "Android builds have been compiled and tested; development reached the 0.5.x series. Web and iOS expansion has been explored.",
      "The public product site is gt.genisly.com. Do not describe GemTrail as publicly released on every platform. Mining-claim coordinates stay private.",
    ],
    mural: "/media/murals/gemtrail.webp",
    links: [{ label: "Visit gt.genisly.com", href: "https://gt.genisly.com" }],
  },
  {
    n: "08",
    id: "rocks-for-kids",
    title: "Rocks for Kids",
    world: "geology",
    status: "established",
    statusLabel: "Education initiative",
    era: "Gem Stone Wood years",
    summary: "A beginner-facing geology thread: rocks, minerals, and field curiosity for younger learners.",
    deeper: ["Sits beside jade field trips, jewelry instruction, and GemTrail educational content."],
    mural: "/media/murals/gem-stone-wood.webp",
  },
  {
    n: "09",
    id: "crystal-cave",
    title: "Crystal Cave",
    world: "geology",
    status: "prototype",
    statusLabel: "Interactive education",
    era: "2026 · GemTrail world",
    summary: "A multi-zone educational environment developed as part of the GemTrail world.",
    deeper: ["Presented as an interactive teaching space, not as a commercially shipped game."],
    mural: "/media/murals/gemtrail.webp",
  },
  {
    n: "10",
    id: "bases",
    title: "BASES: Fight for the Way Home",
    world: "games",
    status: "active",
    statusLabel: "Active multiplayer game",
    era: "2026",
    summary:
      "A top-down multiplayer space-combat and tactics game spanning Android, Windows, and a dedicated server.",
    deeper: [
      "Play includes team warfare, capture-the-flag, survival, holdout, computer opponents, and original CiViLX soundtrack work.",
      "Selected arenas: War Zone, Iron Ring, Outer Reach, Holdout.",
      "Capacity figures in development notes are targets, not independently load-tested public claims.",
      "Project records mention a December 15, 2026 Microsoft Store certification milestone. Public listing availability should be verified before treating the game as widely released.",
    ],
    mural: "/media/murals/bases.webp",
    links: [{ label: "bases.site", href: "https://bases.site" }],
  },
  {
    n: "11",
    id: "bases-android",
    title: "BASES Android",
    world: "games",
    status: "beta",
    statusLabel: "Beta 4 cycle",
    era: "2026",
    summary: "The Android client: touch controls, signed packages, multiplayer repairs, and Google Play preparation.",
    deeper: ["Android work continued after the Windows-native rebuild was set aside."],
    mural: "/media/murals/bases.webp",
  },
  {
    n: "12",
    id: "bases-windows",
    title: "BASES Windows",
    world: "games",
    status: "active",
    statusLabel: "Windows client",
    era: "2026",
    summary: "The Windows game client for BASES, distinct from a later native rebuild that Christopher canceled.",
    deeper: [
      "A separate Windows-native redevelopment was undertaken, then canceled after Christopher was dissatisfied with the result.",
      "That rebuild is preserved here as an experimental branch, not as the current public client.",
    ],
    mural: "/media/murals/bases.webp",
  },
  {
    n: "13",
    id: "bases-server",
    title: "BASES Dedicated Server",
    world: "games",
    status: "active",
    statusLabel: "Server software",
    era: "2026",
    summary: "Dedicated Windows multiplayer server software for BASES arenas.",
    deeper: ["Supports LAN and internet multiplayer development, with configurable game modes."],
    mural: "/media/murals/bases.webp",
  },
  {
    n: "14",
    id: "bases-controller",
    title: "BASES Server Controller",
    world: "games",
    status: "active",
    statusLabel: "Server tools",
    era: "2026",
    summary: "A graphical controller for multiplayer server configuration, instance management, and player-count monitoring.",
    deeper: ["Part of the BASES client/server split Christopher directed."],
    mural: "/media/murals/bases.webp",
  },
  {
    n: "15",
    id: "echoes",
    title: "ECHOES",
    world: "games",
    status: "discontinued",
    statusLabel: "Discontinued December 2026",
    era: "2026",
    summary:
      "Extreme Climb and Hill Offroad Endurance Simulator: a 1975-era off-road racing experiment in Unreal Engine 5.",
    deeper: [
      "The work covered vehicle chassis, suspension, terrain, weather, cameras, and computer-controlled drivers.",
      "Development notes mention a large paint and fleet catalog. Those figures describe the experiment, not a shipped product.",
      "ECHOES was never established as a completed commercial racing simulator. Christopher discontinued it in December 2026 after persistent driving and visual-quality issues.",
    ],
    mural: "/media/murals/echoes.webp",
    links: [{ label: "echoesracing.com", href: "https://echoesracing.com" }],
  },
  {
    n: "16a",
    id: "cpr-extreme",
    title: "CPR Extreme",
    world: "games",
    status: "published",
    statusLabel: "Late-1990s website",
    era: "Late 1990s",
    summary:
      "The late-1990s gaming news website Christopher built and ran at cprextreme.com. News, reviews, chat, and a Seattle staff desk.",
    deeper: [
      "Archived from December 5, 1998. The February 2, 1999 staff page lists him as Editor in Chief / Prez.",
      "He covered Microsoft Meltdown 99 and ran the CPR Extreme Beta Pool for game testing.",
      "CPR Extreme is a website chapter. CPRcade is a separate 2000–2002 multiplayer gaming app.",
    ],
    mural: "/media/murals/cpr-extreme.webp",
  },
  {
    n: "16b",
    id: "cprcade",
    title: "CPRcade",
    world: "games",
    status: "published",
    statusLabel: "2000–2002 gaming app",
    era: "2000–2002",
    summary:
      "The 2000–2002 multiplayer gaming app he created and led: MiniTeXt chat, Server Finder, CPR Radio, and File Friend.",
    deeper: [
      "Released to the public by August 17, 2000. He calls CPRcade his pride.",
      "Christopher interviewed at RealNetworks in Seattle across three day-long interviews under NDAs before they launched RealArcade.",
      "CPRcade is an app chapter, kept separate from the CPR Extreme website.",
    ],
    mural: "/media/murals/cprcade.webp",
  },
  {
    n: "16",
    id: "battles",
    title: "BATTLES",
    world: "games",
    status: "experimental",
    statusLabel: "Experimental 3D combat",
    era: "Experimental",
    summary: "An independent Unreal Engine combat-game experiment for Windows.",
    deeper: [
      "Development included 3D environments, combat mechanics, timed objectives, and fictional endgame systems.",
      "A complete feature list and final release status are not established from the current record.",
    ],
  },
  {
    n: "17",
    id: "virtual-raver",
    title: "Virtual Raver",
    world: "games",
    status: "prototype",
    statusLabel: "Prototype world",
    era: "2017",
    summary: "An immersive electronic-music festival experiment combining CiViLX culture with Unreal Engine spaces.",
    deeper: [
      "Historical working names include Virtual Raver 2069 and Virtual Raver 2169.",
      "The prototype explored neon festival islands, avatars, dance floors, and original electronic music.",
    ],
    mural: "/media/murals/civilx.webp",
  },
  {
    n: "18",
    id: "elivanna",
    title: "Elivanna",
    world: "ai",
    status: "experimental",
    statusLabel: "Active experimental AI",
    era: "2026",
    summary:
      "A personal AI assistant project aimed at spoken conversation, memory, and on-device usefulness.",
    deeper: [
      "Former internal name: Evolution AI. Platform focus: Android.",
      "Objectives include speech recognition, text-to-speech, persistent memory, research, and a curious conversational personality.",
      "Elivanna is a custom application. Existing models and libraries have been involved. It is not presented as an original foundation model trained from scratch.",
    ],
    mural: "/media/murals/elivanna-ai-lab.webp",
  },
  {
    n: "19",
    id: "odysseus",
    title: "Odysseus",
    world: "ai",
    status: "established",
    statusLabel: "Local AI workstation",
    era: "2026",
    summary: "A locally operated AI computing environment used to support Christopher’s creative and technical projects.",
    deeper: [
      "Odysseus ran on Windows with Linux through WSL2 and GPU-accelerated local work.",
      "It served as an early environment for later standalone tools, including CiViLX Video Studio and Chris Coder.",
      "Specific machine credentials and private configuration details are omitted.",
    ],
    mural: "/media/murals/odysseus.webp",
  },
  {
    n: "20",
    id: "civilx-video-studio",
    title: "CiViLX Video Studio",
    world: "ai",
    status: "active",
    statusLabel: "Active desktop editor",
    era: "2026",
    summary: "A custom Windows video editor built for music videos, drone footage, and cinematic outdoor films.",
    deeper: [
      "The editor grew out of Odysseus work and moved toward a native desktop application.",
      "Development covers timeline editing, color workflows for drone footage, transcription, and local processing.",
      "The public product site is cvs.genisly.com. Standalone reliability, long preview sessions, and export behavior remain areas that still need verification.",
    ],
    mural: "/media/murals/civilx-video-studio.webp",
    links: [{ label: "Visit cvs.genisly.com", href: "https://cvs.genisly.com" }],
  },
  {
    n: "21",
    id: "chris-coder",
    title: "Chris Coder",
    world: "ai",
    status: "active",
    statusLabel: "Active programming environment",
    era: "2026",
    summary: "A native Windows AI-assisted programming environment built around project memory and local context.",
    deeper: [
      "Former project identity: Helix, later reused for internal project-intelligence work.",
      "Goals include source editing, debugging, persistent project memory, and beginner teaching projects.",
      "The public product site is cc.genisly.com. Release functionality and complete standalone operation should be verified before public claims.",
    ],
    mural: "/media/murals/chris-coder.webp",
    links: [{ label: "Visit cc.genisly.com", href: "https://cc.genisly.com" }],
  },
  {
    n: "22",
    id: "helix",
    title: "HELIX",
    world: "ai",
    status: "active",
    statusLabel: "Project intelligence layer",
    era: "2026",
    summary: "Project intelligence and dependency-mapping work developed inside Chris Coder.",
    deeper: ["HELIX is a component of the programming environment, not a separate commercial product."],
    mural: "/media/murals/chris-coder.webp",
  },
  {
    n: "23",
    id: "gppu",
    title: "GPPU",
    world: "ai",
    status: "experimental",
    statusLabel: "Experimental computing concept",
    era: "2026",
    summary: "A research concept for accelerating demanding simulation and graphics workloads on existing hardware.",
    deeper: [
      "Motivated in part by ECHOES-scale simulation demands: particles, sand, terrain, physics, and rendering.",
      "GPPU is not manufactured hardware, a patented processor, or a commercially released accelerator.",
    ],
  },
  {
    n: "24",
    id: "research-preservation",
    title: "Geological Research Preservation",
    world: "geology",
    status: "unpublished",
    statusLabel: "Unpublished archive work",
    era: "Unpublished archive",
    summary:
      "A preservation and digitization effort for historical geological research documents, kept private until permission is granted.",
    deeper: [
      "The work concerns scanning, organization, search, and educational access.",
      "Original scientific research stays attributed to its original author.",
      "Documents, scans, extracted research, and private family details remain unpublished.",
    ],
    mural: "/media/murals/gem-stone-wood.webp",
  },
  {
    n: "25",
    id: "reverend-christopher",
    title: "Reverend Christopher",
    world: "craft",
    status: "established",
    statusLabel: "Ministerial identity",
    era: "Established practice",
    summary: "Christopher is an ordained minister and has officiated ceremonies for friends.",
    deeper: [
      "Public speaking and independent commentary have been explored under this identity.",
      "Sensitive family or legal history is omitted from this public page.",
    ],
  },
  {
    n: "26",
    id: "according-to-chris",
    title: "According to Chris",
    world: "craft",
    status: "proposed",
    statusLabel: "Proposed commentary project",
    era: "Proposed",
    summary: "A proposed independent podcast and video project. No published episode slate is confirmed here.",
    deeper: ["Described as proposed or in development until published episodes are confirmed."],
  },
  {
    n: "27",
    id: "aerial-cinematography",
    title: "Aerial Cinematography",
    world: "ride",
    status: "published",
    statusLabel: "Published films",
    era: "2020–2026",
    summary: "Drone, aviation, and action-camera films that feed music videos, geology trips, and the career reel.",
    deeper: [
      "Captain Christopher flying films and Drone Life aerials live on @CPRman.",
      "Captain Christopher is a personal handle for the flying-film chapter. He trained at Regal Air Flight School from 2019 and earned his Part 61 Private Pilot License in April 2021. He is also certified as an FAA Part 107 drone pilot, dated December 2024.",
      "The work favors high-resolution footage, careful color, and cinematic pacing.",
    ],
    mural: "/media/murals/captain-christopher.webp",
    links: [{ label: "@CPRman", href: "https://www.youtube.com/@CPRman" }],
  },
  {
    n: "28",
    id: "jade-education",
    title: "Jade Education",
    world: "geology",
    status: "established",
    statusLabel: "Field teaching",
    era: "Gem Stone Wood years",
    summary: "Field trips, festivals, videos, and hands-on jewelry instruction around Pacific Northwest jade.",
    deeper: [
      "Christopher has taught beginners how to recognize jade and how to make simple handmade pieces.",
      "Washington jade field trips and Northwest JadeFest sit with that teaching work.",
      "Sensitive mineral locations and claim details stay unpublished.",
    ],
    mural: "/media/murals/gem-stone-wood.webp",
  },
  {
    n: "29",
    id: "rc-courses",
    title: "RC Course Development",
    world: "ride",
    status: "established",
    statusLabel: "Hands-on practice",
    era: "Ride years",
    summary: "Radio-controlled crawling, obstacle courses, and physical terrain experiments.",
    deeper: ["This shop-floor curiosity sits beside the off-road films and the ECHOES vehicle experiments."],
  },
  {
    n: "30",
    id: "independent-websites",
    title: "Independent Website Development",
    world: "craft",
    status: "established",
    statusLabel: "Ongoing practice",
    era: "1993–2026",
    summary: "Decades of websites, communities, and project pages across music, minerals, games, and software.",
    deeper: [
      "Recent public project sites include Genisly, Chris Coder, GemTrail, CiViLX Video Studio, Gem Stone Wood, BASES, and ECHOES.",
      "The practice covers hosting, DNS, HTTPS, and companion pages for apps and games.",
    ],
    links: [
      { label: "Visit genisly.com", href: "https://genisly.com" },
      { label: "Visit cc.genisly.com", href: "https://cc.genisly.com" },
      { label: "Visit gt.genisly.com", href: "https://gt.genisly.com" },
      { label: "Visit cvs.genisly.com", href: "https://cvs.genisly.com" },
    ],
  },
];

export const systemTracks = [
  "Dark Tripper",
  "Drones",
  "Girls and Boys",
  "In A Dream",
  "Our Time",
  "Railguns",
  "Sing With Me",
  "Sinister",
  "The Bassment",
  "The System",
  "Utopia",
  "Winged Things",
] as const;

export function projectsByWorld(world: ProjectWorld): UniverseProject[] {
  return universeProjects.filter((project) => project.world === world);
}
