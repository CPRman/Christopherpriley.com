export const INVENTORY_DATE = "December 17, 2026";

export const creatorCreed =
  "Investigate. Explore. Identify. Prospect. Locate. Collect. Classify. Process. Create. Produce. Display. Sell.";

export const channels = {
  cprman: "https://www.youtube.com/@CPRman",
  civilx: "https://www.youtube.com/@civilxmusic",
} as const;

export type Discipline = "tech" | "gaming" | "sports" | "music" | "aviation" | "gems";

export type TimelineFilter = "all" | Discipline;

export const disciplineLabel: Record<Discipline, string> = {
  tech: "Tech & Web",
  gaming: "Gaming",
  sports: "Action Sports & Film",
  music: "Music",
  aviation: "Aviation & Outdoors",
  gems: "Gemstones & Games",
};

export const timelineFilters: { id: TimelineFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tech", label: "Tech & Web" },
  { id: "gaming", label: "Gaming" },
  { id: "sports", label: "Action Sports & Film" },
  { id: "music", label: "Music" },
  { id: "aviation", label: "Aviation & Outdoors" },
  { id: "gems", label: "Gemstones & Games" },
];

export type ArchiveLink = { label: string; href: string };

export type TimelineEntry = {
  id: string;
  years: string;
  title: string;
  place: string;
  disciplines: Discipline[];
  summary: string;
  details: string[];
  more?: { href: string; label: string };
};

export const timeline: TimelineEntry[] = [
  {
    id: "atari",
    years: "Age 6",
    title: "First computer: an Atari 800",
    place: "Cupertino, California",
    disciplines: ["tech"],
    summary:
      "The January 1998 CPR International resume records that he got his first computer, an Atari 800, at age 6. He grew up in Cupertino with an electrician father and a recreational-therapist mother.",
    details: [
      "His father’s work sat with systems and machines. His mother’s work sat with play, the outdoors, and community. Both sides stayed with him.",
      "In fifth grade he taught his teachers how to use the school’s TRS-80 computers.",
      "At Kennedy Junior High in Cupertino he served as a TA for Mr. Ogden’s computer classes.",
      "Childhood time around video-game creator David Heller came through his best friend Adam.",
      "By junior high school he was already teaching computer classes.",
    ],
  },
  {
    id: "monte-vista",
    years: "1984–1988",
    title: "Monta Vista High School",
    place: "Cupertino, California",
    disciplines: [],
    summary: "The 2020 resume opens here: Monta Vista High School, Cupertino, California.",
    details: ["Cupertino roots, before the studios and the companies."],
  },
  {
    id: "de-anza",
    years: "1989–1992",
    title: "De Anza Junior College",
    place: "Cupertino, California",
    disciplines: [],
    summary: "General education at De Anza Junior College, still in Cupertino.",
    details: ["Listed on the 2020 resume for 1989–1992."],
  },
  {
    id: "pike",
    years: "",
    title: "Pike Graphics",
    place: "Cupertino, California",
    disciplines: ["tech"],
    summary:
      "Graphic designer, and project-management lead on logo and advertising layouts. The resume describes him as a key player in advertising design distributed to thousands of customers.",
    details: [
      "Around ages 18–19 he helped his buddy Stuart Pike at Pike Graphics in Cupertino, working Macs and Adobe desktop publishing, in exchange for stick time on Stuart’s WWII flight sim.",
      "That shop time opened a long design and IT career.",
      "This overlapped the last of college and the opening of his own practice.",
    ],
  },
  {
    id: "seattle-move",
    years: "May 15, 1993",
    title: "Move to Seattle",
    place: "From Cupertino, California",
    disciplines: ["tech"],
    summary: "Originally from Cupertino, he moved to Seattle on May 15, 1993.",
    details: ["The January 1998 CPR International resume records the move."],
  },
  {
    id: "dangerous-meat",
    years: "1997",
    title: "Dangerous Meat",
    place: "Seattle, Washington",
    disciplines: ["music"],
    summary:
      "A 1990s Seattle band origin. The 2017 staff bio says he moved to Seattle in 1993 to play guitar in a grunge band and ended up on bass in a metal band. The recovered 1997 Dangerous Meat page lists Christopher Riley aka CPRman on bass.",
    details: [
      "The official Dangerous Meat site at cprinternational.com/dm/ is archived from May 30, 1997. The lineup line reads “Christopher Riley aka:CPRman on bass.” The page copyright is 1997.",
      "The original handmade Dangerous Meat logo is preserved as sitepix danger.gif from cprinternational.com/sitepix.html.",
      "This band chapter is separate from the later CiViLX electronic music project.",
    ],
    more: { href: "#dangerous-meat", label: "Dangerous Meat" },
  },
  {
    id: "practice",
    years: "May 1993–later closed",
    title: "Christopher Computing · CPR International · Seattle Software Manufacturing Operations",
    place: "Seattle, Washington",
    disciplines: ["tech"],
    summary:
      "Owner and operator of a long Seattle IT practice. The 2020 resume credits 260+ commercial and end-user websites, portals, and web communities. He later put that practice on hold and closed the IT business.",
    details: [
      "The downtown Seattle IT office sat on the 29th floor of 1000 2nd Ave.",
      "The same resume lists him as co-founder and developer of Biziful Business Development.",
      "CPR International is archived from May 30, 1997, with sections for design, advertising, a network, chat, and gaming, plus later jet-ski and skisurfing areas.",
      "Two 1998 captures of cprinternational.com/resume.html survive: a January 20, 1998 “Christopher Riley Resume,” and a May 23, 1998 page headed “Resume 10/97.”",
      "CPR Extreme, at cprextreme.com, is the late-1990s gaming news website he built and ran. It is archived from December 5, 1998.",
      "cprin.com is archived from March 2002.",
      "Christopher Computing’s recovered homepage says the practice was founded in 1993. SEASMO’s April 7, 2019 about page says Seattle Software Manufacturing Operations was founded in 2018.",
    ],
    more: { href: "#archives", label: "Company archives" },
  },
  {
    id: "early-seattle",
    years: "By January 1998",
    title: "Early Seattle technical work",
    place: "Seattle, Washington",
    disciplines: ["tech"],
    summary:
      "The January 1998 resume lists Seattle Laptop, custom graphics workstations, and Network Wiring Services, alongside alpha and beta testing and an EMT certification.",
    details: [
      "Seattle Laptop: 2 years as a hardware and software troubleshooter.",
      "3 years building custom high-end graphics workstations.",
      "Network Wiring Services: network maintenance.",
      "Subspace alpha tester, ICQ alpha tester, and Microsoft Memphis (Windows 98) beta tester.",
      "Emergency Medical Technician (EMT) certification.",
    ],
  },
  {
    id: "cpr-extreme",
    years: "Late 1990s · archived from December 5, 1998",
    title: "CPR Extreme",
    place: "cprextreme.com",
    disciplines: ["tech", "gaming"],
    summary:
      "CPR Extreme was the late-1990s gaming news website Christopher built and ran. At its peak it was described as the 3rd largest gaming news website in the world.",
    details: [
      "Archived pages cover gaming news, reviews, chat, and radio.",
      "February 2, 1999 staff listing: Christopher Riley, aka CPRman, Editor in Chief / Prez.",
      "He covered Microsoft Meltdown 99, three days downtown Seattle focused on DirectX, including a private Matrox G400 showing.",
      "The CPR Extreme Beta Pool organized game testing.",
    ],
    more: { href: "#cprextreme", label: "CPR Extreme" },
  },
  {
    id: "network",
    years: "1996–1998 onward",
    title: "CPR International Gaming Network",
    place: "On the early web",
    disciplines: ["gaming"],
    summary:
      "The network that held CPRcade and HotMods. HotMods carries a 1996–2001 copyright. CPRcade pages carry a 1998 copyright.",
    details: [
      "cprinternational.com is archived from May 30, 1997.",
      "Gaming areas on that site included Asheron's Call with a CPRmap, plus Quake, a sim section, and Dominion.",
      "cprinternational.com/vrml/ held early 3D virtual-reality web worlds, including a mall and a well room. The directory is archived from May 23, 1998.",
      "cprac.com, captured in June 2002, is “CPRmans Asherons Call Site,” with The Agency clan listed at 120 people on February 28, 2002. He ran one of the game’s larger allegiances.",
      "Christopher’s account: in SubSpace he led the #1 squad Assassin’s, with Leader CPRman, and took 1st Place in WarZoneWest in October 1997.",
      "Later years included World of Warcraft, PUBG, and lifelong flight simming.",
    ],
    more: { href: "#cprcade", label: "Read CPRcade & HotMods" },
  },
  {
    id: "cprcade",
    years: "2000–2002",
    title: "CPRcade",
    place: "Multiplayer gaming app",
    disciplines: ["gaming"],
    summary:
      "The 2000–2002 multiplayer gaming app he created and led. MiniTeXt chat, Server Finder, CPR Radio, and File Friend. The August 17, 2000 archive page says he released it to the public.",
    details: [
      "The 2020 resume says he “created and lead the development team in the creation of the first multiplayer gaming interface ever named ‘CPRcade.’”",
      "He calls CPRcade his pride.",
      "The earliest archived CPRcade page is a bug-report form from October 10, 1999. The public app years are 2000–2002.",
      "2002 cprcade.com snapshots are framesets that load the site from cprextreme.com/cprcade/ (April 6, 2002) and later cprin.com/cprcade/ (October 16, 2002).",
      "Christopher interviewed at RealNetworks in Seattle across three day-long interviews under NDAs before they launched RealArcade. He describes inventions inside CPRcade that still do not exist today.",
      "Later cprcade.com snapshots from 2004–2006 are unrelated parked pages.",
    ],
    more: { href: "#cprcade", label: "The CPRcade chapter" },
  },
  {
    id: "hotmods",
    years: "c. 2001",
    title: "HotMods.com",
    place: "CPR International Gaming Network",
    disciplines: ["gaming"],
    summary:
      "Game add-ons, with news signed “ModMaster (CPRman).” The October 5, 2001 add-ons page itemizes the catalog. The resume says he produced over 10 popular add-ons still in use.",
    details: [
      "The October 5, 2001 list covers Tribes maps and a crosshair addon, Half-Life skins and graphics configs, SubSpace Plasma Pack, StarCraft map packs, a TAK combat map pack, and MotoCross Madness and SODA Racing track packs.",
      "Later pages add Plasma Pack III for Continuum and CPRman’s Best of Grand Prix Legends Tribute.",
      "The page calls HotMods an affiliate of the CPR International Gaming Network, with site design and maintenance by CPR International.",
    ],
    more: { href: "#hotmods", label: "The HotMods shelf" },
  },
  {
    id: "jetskinews",
    years: "2001–2007",
    title: "JetSkiNews.com",
    place: "Seattle practice",
    disciplines: ["tech", "sports"],
    summary:
      "Built JetSkiNews.com to 20,000 pages of content, the personal-watercraft site his resume calls the world’s largest, and later sold the site. He kept the forums as admin and as a user, held the search rankings, managed advertising, negotiated the sale, and consulted for a year through the transition.",
    details: [
      "Christopher’s account of the start: he built the business plan, brand, website jetskimechanic.com, and tagline “Because no one remembers second place” for early client Robert Sand. In March 2010 he shared jetskimechanic.com as a site he had recently finished. That shop is still running more than 25 years later.",
      "When the top PWC news site twice refused to sell ad space, he launched JetSkiNews.com himself. His account is that it overtook that site and became the world’s largest PWC news and information source within 3 months.",
      "The recovered record puts the site at 20,000 pages of content. That figure is Christopher’s own; it does not appear in the archived page text.",
      "Homepage “Total JSN Users” grows from 724 on February 24, 2004 to 13,115 on October 12, 2007.",
      "Homepage captures begin March 27, 2002. Full content pages fall in July–November 2003. Later captures run through 2020 under subsequent ownership.",
      "An archived user profile for CPRman exists from January 31, 2004. The later Chris_Riley forum profile lists Administrator, 2,494 posts, joined June 11, 2003.",
      "In April 2002, cprinternational.com/jetski/ held a Shockwave intro.",
    ],
    more: { href: "#films", label: "JetSkiNews & the DVDs" },
  },
  {
    id: "skisurfing",
    years: "2003–2008",
    title: "SkiSurfing",
    place: "Seattle, Washington",
    disciplines: ["sports"],
    summary:
      "Wrote, produced, directed, and released four sports movies that sold in 50+ countries. He is a 3-time regional freestyle champion jetskier and hosted bi-monthly jetski wave-surfing beach events at Long Beach and Westport, WA. The resume dates the films 2003–2008. The site itself is archived from June 5, 2002.",
    details: [
      "He reworked the osCommerce sales site. The resume records #1 Google rankings for categories including “jet ski video” and “jet ski DVD.”",
      "All four DVD titles were recovered from the catalog. v3.0 Waterproof was added July 19, 2005; v4 The Breakers was added September 13, 2005. On June 15 and November 5, 2006 they are the top four bestsellers.",
      "He is a 3-time regional freestyle champion jetskier. The 2002–2009 rider profile and the 2004 sponsor page record freestyle riding and competition in region #3.",
      "He hosted bi-monthly jetski wave-surfing beach events at Long Beach and Westport, Washington.",
      "SkiSurfing also sold freestyle and racing accessories and apparel alongside the DVDs.",
      "In December 2020 he noted that the four SkiSurfing movie DVDs had sold over 5,000 copies in over 50 countries.",
      "In 2011 he was asked to manage the Tastin’ N Racin’ freestyle event, held that June at Lake Sammamish for Region #3 APBA watercross racing. He wrote up the tentative schedule and the freestyle rules that May.",
      "Breaking his leg practicing backflip pre-jumps shifted him, in his words, “from an athlete to an administrator.” He bought into PNW PWC racing, served as PWC liaison on the Washington State Boating Safety Council, and worked with the American Watercraft Association on rider rights.",
      "Tagline on the early site: “SkiSurfing.Com - JetSki Surfing - The New Age of Surfing is Powered!”",
      "DVD masters and rips were not on the public YouTube channels inventoried December 17, 2026.",
    ],
    more: { href: "#films", label: "The four DVDs" },
  },
  {
    id: "nightlife-dj",
    years: "~10 years, retired",
    title: "Seattle nightlife club DJ",
    place: "Seattle nightlife clubs",
    disciplines: ["music"],
    summary:
      "A distinct ~10-year run, now retired, as a Seattle nightlife club DJ. This chapter is separate from CiViLX, his EDM and drum-and-bass music project.",
    details: [
      "Venue names stay general: Seattle nightlife clubs.",
      "In July and August 2011, he played DJ sets at Club Broadway in Everett and posted clips of his mixing there.",
    ],
    more: { href: "#dj-era", label: "The DJ era" },
  },
  {
    id: "early-civilx",
    years: "2013–2016",
    title: "Early CiViLX",
    place: "Seattle",
    disciplines: ["music"],
    summary:
      "Seattle electronic music. The oldest YouTube upload is “Civil X - The Hack,” April 18, 2013. The 2016 originals of “I Don’t Know You” and “There Was A Time” went up April 24, 2016.",
    details: [
      "The 2017 staff bio says he moved to Seattle in 1993 to play guitar in a grunge band and ended up on bass in a metal band, then built CiViLX as a self-taught producer.",
      "He plays most instruments and sings, with guitar as his favorite, and composed the 12-track electronic rock opera The System.",
      "ReverbNation ranked CiViLX #1 Seattle EDM on March 25, 2013. civilxmusic.com is archived from January 10, 2015.",
      "CiViLX Radio, the ElectroGoGo Night series, and Virtual Raver are recovered from the 2015–2019 site.",
      "Earlier still, in September 2010, he shared “Whalesong” as his first track and his first finished piece of electronica. By June 2011 he had ten songs uploaded, playing all the instruments and doing the lyrics and recording himself.",
    ],
    more: { href: "#civilx", label: "The CiViLX arc" },
  },
  {
    id: "henthorn",
    years: "Sep 2016–Jan 2017",
    title: "Henthorn Enterprises",
    place: "Edmonds, Washington",
    disciplines: ["tech", "sports"],
    summary:
      "Web developer: full-stack development, design, SEO, marketing, graphics, video editing, 360 video, and virtual reality applications.",
    details: ["Dated September 2016–January 2017 on the 2020 resume."],
  },
  {
    id: "tucker",
    years: "Apr 2018–Dec 2018",
    title: "Tucker Industries",
    place: "Seattle, Washington",
    disciplines: ["tech"],
    summary:
      "Business and IT lead. Twenty-three sites, full-floor IT and internet, external servers, and two network operation centers.",
    details: ["Dated April 2018–December 2018 on the 2020 resume."],
  },
  {
    id: "civilx-now",
    years: "2020–2026",
    title: "CiViLX, the later recordings",
    place: "Seattle",
    disciplines: ["music"],
    summary:
      "About 130 published tracks, distributed through Symphonic, and carried on Spotify, Apple Music, Bandcamp, ReverbNation, and Mixcloud. Alongside the releases, he has an extensive history of DJ work and live mixes.",
    details: [
      "2026 productions on @civilxmusic: Carbon (feat. Dirty Pony), Drama, Get Down On The Floor Now, Life Or A Dream (part 4), Father (part 5, a tribute to his late father), and official music-video remakes of “I Don’t Know You” and “There Was A Time.”",
      "His CiViLX work includes extensive DJ sets and live mixes, alongside the published EDM and drum-and-bass tracks.",
      "Three live streams were posted on April 17, 2020.",
      "As of the December 17, 2026 inventory, the @civilxmusic Videos tab held 139 videos totaling 9:38:02.",
    ],
    more: { href: "#civilx", label: "Hear the arc" },
  },
  {
    id: "flight-school",
    years: "Sep 2019–Apr 2021",
    title: "Flight school & Private Pilot License",
    place: "Washington",
    disciplines: ["aviation"],
    summary:
      "After a life-altering event, he put a 30-year IT business on hold and went back to flight school, after tens of thousands of simulator hours. Captain Christopher is a personal handle for this chapter.",
    details: [
      "His own line from those years: “I fly like a bird, swim like a fish.”",
      "Six months into flight school he closed the IT business: “I’ll never do IT again!!!”",
      "He trained at Regal Air Flight School, starting in September 2019, and earned his Part 61 Private Pilot License in April 2021. He flies regularly.",
      "He is also certified as an FAA Part 107 drone pilot, dated December 2024. Captain Christopher is a personal title for the flying films.",
    ],
    more: { href: "#aviation", label: "Flying films" },
  },
  {
    id: "captain",
    years: "2020–2026",
    title: "Captain Christopher",
    place: "Washington skies",
    disciplines: ["aviation"],
    summary:
      "141 flying videos on @CPRman, about 874 minutes. Cessna 150M films, beach-airport landings at Copalis Beach and Ocean Shores, Mt. Baker, the San Juan Islands, and the Cascades. Captain Christopher is the personal handle on those films.",
    details: [
      "The catalog includes a film he marks as his 100th flying video.",
      "It also includes a Campbell River helicopter ride on Vancouver Island, filmed July 29, 2022.",
      "The My Flying Videos playlist holds 136 films, about 875 minutes. The 141 figure is the broader flying catalog.",
      "Catalog titles stay as published on YouTube. Captain Christopher remains a personal handle for the films.",
    ],
    more: { href: "#gallery", label: "Flying films" },
  },
  {
    id: "drone",
    years: "2020–2026",
    title: "Drone Life",
    place: "Pacific Northwest, and farther",
    disciplines: ["aviation"],
    summary:
      "119 drone videos, about 522 minutes, in native 4K and 4K60, with 8K60 in 2026. “July 4 take 4” and “Hawaii 2026” are the 8K60 examples.",
    details: [
      "The most-viewed @CPRman video in the December 17, 2026 inventory is “Amazing American 2025 July 4th Fireworks Ocean Shores Drone Footage With Sound And Music,” at 2,900 views.",
      "The Drone Life playlist holds 128 films, about 527 minutes. The 119 figure is the drone catalog used alongside it.",
    ],
    more: { href: "#gallery", label: "Drone films" },
  },
  {
    id: "offroad",
    years: "2020–2026",
    title: "Off-road, Sur Ron & RC crawling",
    place: "Washington trails",
    disciplines: ["aviation"],
    summary:
      "Jeep 4xe and ORV wheeling, a Sur Ron electric dirt bike with about 80 miles of range, and 21 RC crawling videos. The same Jeep and dirt bikes later carried the mineral prospecting.",
    details: [
      "The off-road catalog is about 42 videos and 219 minutes.",
      "Named passages include Walker Valley ORV, Split Rock, and the Sur Ron film “Walker Valley Sur Ron Electric Dirt Bike Action FULL.”",
    ],
    more: { href: "#gallery", label: "Trail films" },
  },
  {
    id: "motorcycles",
    years: "Lifetime",
    title: "A lifetime of riding",
    place: "A lifetime of riding",
    disciplines: ["aviation"],
    summary: "Motorcycles, cars, boats, scooters, and long seasons of riding sit beside the trails and coast films.",
    details: ["A recovered garage and dock inventory is kept with the outdoor record for visitors who open this chapter."],
  },
  {
    id: "coast",
    years: "2020–2026",
    title: "Onewheel & the coast",
    place: "Seattle, Orcas Island, Ocean Shores, Crescent Beach",
    disciplines: ["aviation"],
    summary:
      "Onewheel, scooter, and bike rides around Seattle, Orcas Island, Ocean Shores, and Crescent Beach. For several years he ruled the local Seattle scooter scene as Scooter Bobomb, and he managed large Onewheel and electric-vehicle group rides around downtown Seattle.",
    details: [
      "The onewheel, scooter, and bike catalog is 17 videos, about 73 minutes.",
      "The OneWheelin playlist holds 10 films, about 48 minutes.",
      "For several years he ruled the local Seattle scooter scene as Scooter Bobomb.",
      "The first “Scooterbobomb” post in his Facebook archive is dated July 1, 2012.",
      "He managed large Onewheel and electric-vehicle group rides around downtown Seattle.",
    ],
    more: { href: "#gallery", label: "Coast films" },
  },
  {
    id: "emf",
    years: "2013–2014",
    title: "The Everything Matters Foundation",
    place: "Seattle, including Georgetown and the International District",
    disciplines: [],
    summary:
      "Well before COVID, Christopher rallied his Scooter Bobomb community, volunteers, and nurse friends to bring sanitary supplies and hot meals into Seattle streets that needed them. After the runs he took the volunteer crew to Kau Kau in the International District.",
    details: [
      "Nurse friends offered free checkups while the crew handed out supplies.",
      "Where pre-cooked hot food was not legally allowed, they boiled huge pots of water and handed out Cup Noodles and instant hot food.",
      "The routes included tough spots even police avoided, including under I-5 near Georgetown.",
      "The Everything Matters Foundation sits with the Scooter Bobomb years as a community and service chapter.",
      "His Facebook archive dates the work to 2013–2014: an August 5, 2013 check-in for the “Scooter Bobomb Give Back Help The Homeless Ride II,” a September 21, 2013 call for donated clothing for men, women, and children, and an April 3, 2014 foundation run handing out water and clothes.",
    ],
    more: { href: "#community", label: "Community & service" },
  },
  {
    id: "gems",
    years: "Since January 2020",
    title: "Gem Stone Wood",
    place: "Washington, and the shows",
    disciplines: ["gems"],
    summary:
      "A mineral business selling local minerals and jade. After geology at the University of Washington online, he never looked back. He prospects local Washington minerals, cuts and polishes his own stones, and runs large Facebook mineral and jade groups.",
    details: [
      "The 12-verb creator creed sits with this work: Investigate. Explore. Identify. Prospect. Locate. Collect. Classify. Process. Create. Produce. Display. Sell. Each venture fuels the next.",
      "He took geology at UW online, then prospected local Washington minerals with his Jeep and dirt bikes, including an 80-mile electric dirt bike.",
      "His Facebook profile lists him as owner of Gem Stone Wood from January 1, 2020. In June 2021 he posted that he was halfway through his geology 351 class, and that August he wrote that he had been studying geology for almost two years.",
      "An ultraviolet mineral he calls Pixie Dust Quartz. A short under that name was uploaded June 3, 2026, and as of October 2026 it is described as a new discovery.",
      "Washington jade field trips, wet-saw lapidary cutting of rhodonite and jade, and Northwest JadeFest sit with the same shop years.",
      "Moonglow Calcite is a trade or descriptive name he uses beside the jade and quartz work, not a formal mineralogical classification.",
      "The GemStoneWood playlist holds 119 films, about 309 minutes.",
      "The rockhounding catalog counted separately is 102 videos (about 310 minutes) and 36 shorts.",
      "As of December 17, 2026 the @CPRman Shorts tab held 63 shorts totaling 1:22:56, dominated by jade, rock, and lapidary clips.",
      "Chapter 7 of the career reel, Rockhound — Jade, Quartz & Gem Stone Wood, is mastered at native 4K60, 07:52, starting at 00:43:05, scored to CiViLX Fusion through Carbon.",
    ],
    more: { href: "#stones", label: "Stones & Pixie Dust" },
  },
  {
    id: "echoes",
    years: "2026 · discontinued December 2026",
    title: "ECHOES",
    place: "Southern California & Baja",
    disciplines: ["gaming", "gems"],
    summary:
      "Extreme Climb and Hill Offroad Endurance Simulator. A 1975-era Southern California and Baja desert off-road racing experiment from the 2026 software wave.",
    details: [
      "Cinematic trailers have been produced. None are on YouTube.",
      "ECHOES was discontinued in December 2026 after persistent driving and visual-quality issues.",
      "Chapter 8 of the career reel, CiViLX 2026, ECHOES & The Seattle Finale, is mastered at native 4K60, 09:37, starting at 00:50:57. The cut uses those cinematics, then a Seattle aerial.",
      "The ECHOES site, echoesracing.com, was shared on December 15, 2026.",
    ],
    more: { href: "#echoes", label: "The simulator" },
  },
  {
    id: "bases-2026",
    years: "2026",
    title: "BASES: Fight for the Way Home",
    place: "Seattle software wave",
    disciplines: ["gaming", "tech"],
    summary:
      "A 2026 top-down multiplayer space-combat and tactics game spanning Android, Windows, and a dedicated server.",
    details: [
      "Play includes team warfare, capture-the-flag, survival, holdout, computer opponents, and original CiViLX soundtrack work.",
      "The public project site is bases.site.",
      "On December 15, 2026 he posted his first Microsoft Store publication: BASES for Windows.",
    ],
    more: { href: "#games", label: "BASES in the creative universe" },
  },
  {
    id: "genisly-2026",
    years: "December 2026",
    title: "Genisly and the 2026 software wave",
    place: "Seattle, Washington",
    disciplines: ["tech", "gaming", "gems"],
    summary:
      "Genisly launched in December 2026 as Christopher’s independent software company. The same wave holds BASES, ECHOES, Elivanna, Chris Coder, GemTrail, and CiViLX Video Studio.",
    details: [
      "Genisly is the umbrella portal at genisly.com.",
      "Chris Coder lives at cc.genisly.com. GemTrail lives at gt.genisly.com. CiViLX Video Studio lives at cvs.genisly.com.",
      "GemTrail reached Google Play in November 2026; he posted “im on google play store!” on November 12, 2026.",
      "Elivanna is the local AI assistant.",
      "BASES and ECHOES sit with this 2026 software wave as the multiplayer and off-road experiments.",
    ],
    more: { href: "#software", label: "Open the Genisly spotlight" },
  },
];

export type Playable = {
  id: string;
  title: string;
  short?: boolean;
};

export type GalleryCategory = "reel" | "flying" | "drone" | "offroad" | "coast" | "rock" | "music";

export type GalleryVideo = Playable & {
  category: GalleryCategory;
  channel: "@CPRman" | "@civilxmusic";
  duration?: string;
  year?: string;
  badge?: string;
  note?: string;
};

export const galleryFilters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reel", label: "Career reel & showcase" },
  { id: "flying", label: "Flying" },
  { id: "drone", label: "Drone" },
  { id: "offroad", label: "Off-Road & Crawlers" },
  { id: "coast", label: "Coast & Rolling" },
  { id: "rock", label: "Rockhounding / GSW" },
  { id: "music", label: "CiViLX Music Videos" },
];

export const galleryLedes: Record<GalleryCategory, string> = {
  reel: "The 1-hour career reel and the photography showcase, both native 4K60, on @CPRman.",
  flying: "141 flying videos on @CPRman, about 874 minutes. Five standouts. Titles stay as published. Captain Christopher is a personal handle.",
  drone: "119 drone videos, about 522 minutes, from 4K60 to the 2026 8K60 pieces.",
  offroad: "About 42 off-road videos and 21 RC crawling videos. Four standouts.",
  coast: "Seventeen onewheel, scooter, and bike videos, about 73 minutes. Three standouts.",
  rock: "Jade, quartz, and lapidary. The GemStoneWood playlist holds 119 films.",
  music: "The story arc, the 2016 originals, and the 2026 remakes.",
};

export const videos: GalleryVideo[] = [
  {
    id: "LqUQalm8XYY",
    title: "Christopher Riley Video Career Reel 1hr 4k60",
    category: "reel",
    channel: "@CPRman",
    duration: "1:00:34",
    year: "2026",
    badge: "4K60",
    note: "Eight chapters, scored to CiViLX music.",
  },
  {
    id: "QAoLIKzgd6s",
    title: "Christopher Riley photography showcase 4k60",
    category: "reel",
    channel: "@CPRman",
    duration: "5:46",
    year: "2026",
    badge: "4K60",
    note: "117 curated photos.",
  },
  {
    id: "hXGFEhUAGTs",
    title: "Copalis Beach Washington Airport Take Off Cessna C150M 1976 Captain Christopher High Res",
    category: "flying",
    channel: "@CPRman",
    duration: "4:22",
    year: "2022",
    badge: "4K30",
  },
  {
    id: "1MS8JpfkXRE",
    title: "Flying my Cessna 150 around Mt Baker on the Backside Washington state amazing scenes and beauty",
    category: "flying",
    channel: "@CPRman",
    duration: "2:36",
  },
  {
    id: "qrVltj31cZE",
    title: "Another day in Paradise... my 100th flying video  :)",
    category: "flying",
    channel: "@CPRman",
    duration: "12:50",
    year: "2024",
    badge: "4K60",
    note: "His 100th flying video",
  },
  {
    id: "imAGWBJ7phY",
    title: "Flying my Cessna 150M from Everett to Friday Harbor on a beautiful summer afternoon.",
    category: "flying",
    channel: "@CPRman",
    duration: "5:17",
    year: "2023",
    badge: "4K30",
  },
  {
    id: "RoXss6G7D0M",
    title: "Captain Christopher Copalis Beach Landing and Take Off 9 18 22",
    category: "flying",
    channel: "@CPRman",
    duration: "6:47",
  },
  {
    id: "cBJXg0o174Y",
    title: "Amazing American 2025 July 4th Fireworks Ocean Shores Drone Footage With Sound And Music",
    category: "drone",
    channel: "@CPRman",
    duration: "38:22",
    year: "2025",
    badge: "4K60",
    note: "Most-viewed @CPRman video as of December 17, 2026 · 2,900 views",
  },
  {
    id: "MYzCexq0Qms",
    title: "July 4 take 4",
    category: "drone",
    channel: "@CPRman",
    duration: "6:41",
    year: "2026",
    badge: "8K60",
  },
  {
    id: "e913FDwBJow",
    title: "Seattle Skyline @ Night",
    category: "drone",
    channel: "@CPRman",
    duration: "5:44",
  },
  {
    id: "7A53wwwcaFI",
    title: "Hawaii 2026",
    category: "drone",
    channel: "@CPRman",
    duration: "8:52",
    year: "2026",
    badge: "8K60",
  },
  {
    id: "Pf7yZ8U3Jk0",
    title: "walker Valley ORV park easy Qualifier gate jeep mount vernon washington",
    category: "offroad",
    channel: "@CPRman",
    duration: "1:23",
  },
  {
    id: "mqCeX-ruan0",
    title: "Split Rock we made it!!!",
    category: "offroad",
    channel: "@CPRman",
    duration: "6:04",
    year: "2021",
    badge: "1920×1440",
    note: "Also cataloged with the rockhounding films",
  },
  {
    id: "7eAfM4lM-Lg",
    title: "Walker Valley Sur Ron Electric Dirt Bike Action FULL",
    category: "offroad",
    channel: "@CPRman",
    duration: "25:58",
    year: "2023",
    badge: "4K30",
  },
  {
    id: "P9CuSwsqFDI",
    title: "Evergreen State Fairgrounds Diehard RC Outdoor Crawl Course",
    category: "offroad",
    channel: "@CPRman",
    duration: "7:51",
    year: "2023",
    badge: "4K30",
  },
  {
    id: "Drj5nsxWfEQ",
    title: "Ocean Shores Onewheelin 7 23 22",
    category: "coast",
    channel: "@CPRman",
    duration: "13:27",
    year: "2022",
    badge: "1080p",
  },
  {
    id: "o_KMAkaaT-M",
    title: "onewheeling around capitol hill and Seattle waterfront",
    category: "coast",
    channel: "@CPRman",
    duration: "3:59",
  },
  {
    id: "ShA0nBPqF4M",
    title: "flying and hanging out on orcas island onewheel",
    category: "coast",
    channel: "@CPRman",
    duration: "1:51",
    year: "2024",
    badge: "4K60",
  },
  {
    id: "mZmOH5Sz8Xc",
    title: "White Lightning Jade, a top-tier material renowned for its superior hardness and sharpness",
    category: "rock",
    channel: "@CPRman",
    duration: "1:19",
    note: "1,400 views as of December 17, 2026",
  },
  {
    id: "COxwqe2vMCw",
    title: "The Master Jade Toki",
    category: "rock",
    channel: "@CPRman",
    duration: "1:26",
  },
  {
    id: "EjG1fW0OvnY",
    title: "Monterey Bay Jade Festival 2026",
    category: "rock",
    channel: "@CPRman",
    duration: "3:23",
    year: "2026",
    badge: "Vertical 4K60",
  },
  {
    id: "m9EmQhedosA",
    title: "Jade Field trip w/Christopher Riley- gemstonewood - June '24",
    category: "rock",
    channel: "@CPRman",
    duration: "6:45",
  },
  {
    id: "pRYtyrf9kEc",
    title: "Pixie Dust Quartz",
    category: "rock",
    channel: "@CPRman",
    duration: "1:46",
    year: "2026",
    badge: "8K-class vertical",
    short: true,
    note: "Uploaded June 3, 2026",
  },
  {
    id: "MfWzbz0i2LQ",
    title: "Civil X - The Hack",
    category: "music",
    channel: "@CPRman",
    duration: "2:17",
    year: "2013",
    badge: "720p",
    note: "Oldest YouTube upload · April 18, 2013",
  },
  {
    id: "zpeYHUBUBmw",
    title: "CiViLX - I Don't Know You",
    category: "music",
    channel: "@civilxmusic",
    duration: "3:07",
    year: "2016",
    badge: "720p",
    note: "2016 original · April 24, 2016",
  },
  {
    id: "haQv-V_nw04",
    title: "CiViLX - There Was A Time",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:27",
    year: "2016",
    badge: "1080p",
    note: "2016 original · April 24, 2016",
  },
  {
    id: "u18HcdQo6vY",
    title: "CiViLX - I Saw You Crying",
    category: "music",
    channel: "@civilxmusic",
    duration: "3:56",
    year: "2016",
    badge: "1080p",
    note: "Most-viewed @civilxmusic video in the December 17, 2026 inventory · 1,500 views",
  },
  {
    id: "Kw-7qKzcUOQ",
    title: "Civil X The Ave Official Music Video",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:36",
  },
  {
    id: "1Cd3eJVyyno",
    title: "CiViLX - Carbon (feat. Dirty Pony) [Official Music Video]",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:28",
    year: "2026",
  },
  {
    id: "iVC5FBrDj6g",
    title: "CiViLX - Drama [Official Music Video]",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:24",
    year: "2026",
    badge: "1080p24",
    note: "November 19, 2026",
  },
  {
    id: "TE0c742p9tA",
    title: "CiViLX - Get Down On The Floor Now [Official Music Video]",
    category: "music",
    channel: "@civilxmusic",
    duration: "3:19",
    year: "2026",
  },
  {
    id: "arQHFes4eZo",
    title: "CiViLX - Life Or A Dream [Official Music Video]",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:29",
    year: "2026",
    note: "Part 4",
  },
  {
    id: "OD60oG3KNlA",
    title: "CiViLX - Father [Official Music Video]",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:46",
    year: "2026",
    badge: "1080p24",
    note: "Part 5 · a tribute to his late father · December 2, 2026",
  },
  {
    id: "Igkz2H2ocvA",
    title: "CiViLX - I Don't Know You (Official Music Video Remake)",
    category: "music",
    channel: "@civilxmusic",
    duration: "3:10",
    year: "2026",
    note: "2026 remake",
  },
  {
    id: "qCb0JMSBlSI",
    title: "CiViLX - There Was A Time [Official Music Video Remake]",
    category: "music",
    channel: "@civilxmusic",
    duration: "4:27",
    year: "2026",
    badge: "1080p30",
    note: "2026 remake · December 17, 2026",
  },
];

export const storyArc: { videoId: string; kicker: string }[] = [
  { videoId: "MfWzbz0i2LQ", kicker: "2013 · oldest upload" },
  { videoId: "zpeYHUBUBmw", kicker: "April 24, 2016 · original" },
  { videoId: "haQv-V_nw04", kicker: "April 24, 2016 · original" },
  { videoId: "Igkz2H2ocvA", kicker: "2026 remake" },
  { videoId: "qCb0JMSBlSI", kicker: "2026 remake · December 17" },
  { videoId: "arQHFes4eZo", kicker: "2026 · part 4" },
  { videoId: "OD60oG3KNlA", kicker: "2026 · part 5" },
  { videoId: "1Cd3eJVyyno", kicker: "2026 · with Dirty Pony" },
  { videoId: "iVC5FBrDj6g", kicker: "2026 · November 19" },
  { videoId: "TE0c742p9tA", kicker: "2026" },
  { videoId: "Kw-7qKzcUOQ", kicker: "Official music video" },
  { videoId: "u18HcdQo6vY", kicker: "September 2, 2016" },
];

export const playlists = [
  "CiViLX - Rum N Ass (12)",
  "CiVilX - Winged Things (15)",
  "CiViLX Music Videos (12)",
  "CiViLX - Singles (7)",
  "CiViLX - Theory (15)",
  "CiViLX - The System (12)",
  "CiViLX - My Psychosis (15)",
  "CiViLX - Cash For Gold (16)",
  "CiViLX - Games (13)",
  "CiViLX - I Lust I Need I Want I Bleed (14)",
];

export const cprcadeFeatures = [
  {
    name: "The interface",
    text: "A multiplayer gaming interface he created and led. The 2020 resume calls it the first one ever named CPRcade. He calls it his pride.",
  },
  {
    name: "MiniTeXt",
    text: "Menu name: MiniTeXt Friendly Chat. The archive says MiniTeXt is basically a small version of NotePad.",
  },
  {
    name: "Server Finder",
    text: "Listed by name on the CPRcade menus, beside the arcade, the radio, and the chat.",
  },
  {
    name: "CPR Radio",
    text: "The archive describes CPRadio as an internet streaming MP3 radio station, reached from a pull-down menu inside CPRcade.",
  },
  {
    name: "File Friend",
    text: "Drag-and-drop file email, listed with the other tools on the CPRcade pages.",
  },
];

export const hotmods = [
  "SubSpace Plasma Pack",
  "HalfLife Skins Pack",
  "Tribes HV Crosshair",
  "TAK Combat Pack",
  "CPR Tribes Maps",
  "StarCraft Map Pack",
];

export const dvds: {
  n: string;
  title: string;
  added?: string;
  description?: string;
  note?: string;
  href: string;
}[] = [
  {
    n: "01",
    title: "SkiSurfing 2003 Freestyle Jetski DVD",
    added: "Wednesday 28 January, 2004",
    description:
      "All the video included on the SkiSurfing site mostly in higher resolution as well as trick clips and a 2003 Still Image Slideshow. This includes: The Dreamer Day @ The Beach JetFest 2003 Magnuson Park Trick Videos My First Freestyle And much much more!",
    note: "In February 2004 it was also listed as “Free SkiSurfing 2003 Freestyle Jetski DVD,” with the line “You pay shipping only!”",
    href: "https://web.archive.org/web/20050301095235/http://www.skisurfing.com/catalog/product_info.php/products_id/176",
  },
  {
    n: "02",
    title: "SkiSurfing v2.0 2004 Jetski DVD",
    added: "Sunday 09 January, 2005",
    description:
      "All the 2004 videos included on the SkiSurfing site mostly in higher resolution as well as a 2004 Still Image Surf Slideshow. This includes: Magnuson Snohomish River Run Benecia Night Racing Richland Racing Scooteney Freestyle and Racing Scooteney Fun Stuff And much much more!",
    note: "Retail bulk options were offered, in lots of 20 or 40 DVDs. Prices were not in the recovered extract.",
    href: "https://web.archive.org/web/20060615172329/http://www.skisurfing.com/catalog2/product_info.php/cPath/34/products_id/225",
  },
  {
    n: "03",
    title: "SkiSurfing v3.0 Waterproof - Real People Real Surf",
    added: "Tuesday 19 July, 2005",
    description:
      "60 minutes of Real People in Real Surf filmed right here in the great North West. 2 days of beach freeriding near Seaside Oregon, and Long Beach Washington. This is a great video to watch for those people trying to learn to ride in surf. Lots of slow motion action as well as all the entry and exits so you can really see how the action works!",
    note: "The product page lists high-resolution video with Dolby surround sound.",
    href: "https://web.archive.org/web/20060615172335/http://www.skisurfing.com/catalog2/product_info.php/cPath/34/products_id/228",
  },
  {
    n: "04",
    title: "SkiSurfing v4 The Breakers - Sand, Salt, Sun, and Surf",
    added: "Tuesday 13 September, 2005",
    description:
      "Over an hour of viewable content. 35 minute Breakers movie, + a 10 minute movie called Splash, and seperate bloopers make this a great action DVD. Most of the action is in the form of big airs, and uber surf rides. Plus a 411 picture surf gallery w/music.",
    href: "https://web.archive.org/web/20060615172322/http://www.skisurfing.com/catalog2/product_info.php/cPath/34/products_id/229",
  },
];

export const trickNames = [
  "180° Tailstand",
  "CSub",
  "Hood Wave",
  "SkiSurfing",
  "Submerging (Subs!)",
  "TableTop",
  "Tailspin",
  "Wife Soaker",
  "Bulldog",
];

export const videoPlaces = [
  "Lake Sammamish 5-10-03",
  "Coulon Park Renton 3-30-03",
  "Green Peter Lake 3-23-03",
  "Paco's Wreck 3-23-03",
  "Oregon Trip 3-15-03",
  "Magnuson Park 2-27-03",
  "Magnuson Park 2-22-03",
];

export const heroJumps = [
  { href: "#story", label: "Living biography" },
  { href: "#community", label: "Everything Matters Foundation" },
  { href: "#universe", label: "Creative universe" },
  { href: "#vault", label: "1998–2003 graffiti vault" },
  { href: "#gallery", label: "High-res stills" },
  { href: "#cinema", label: "Music & cinema hub" },
  { href: "#timeline", label: "Timeline, 1984–2026" },
  { href: "#reel", label: "Career reel & photography showcase" },
];

export const chapterJumps = [
  { href: "#top", id: "top", label: "Prologue" },
  { href: "#murals", id: "murals", label: "Murals" },
  { href: "#story", id: "story", label: "Story" },
  { href: "#community", id: "community", label: "Community" },
  { href: "#universe", id: "universe", label: "Creative Universe" },
  { href: "#gallery", id: "gallery", label: "Gallery" },
  { href: "#vault", id: "vault", label: "Originals Vault" },
  { href: "#cinema", id: "cinema", label: "Cinema & CiViLX" },
];

export const nav = [
  { href: "#top", id: "top", label: "Prologue" },
  { href: "/book/", id: "book", label: "Book" },
  { href: "/music/", id: "music", label: "Music" },
  { href: "/explore/", id: "explore", label: "Explore" },
  { href: "#murals", id: "murals", label: "Murals" },
  { href: "#story", id: "story", label: "Story" },
  { href: "#community", id: "community", label: "Community" },
  { href: "#universe", id: "universe", label: "Universe" },
  { href: "#software", id: "software", label: "Genisly" },
  { href: "#gallery", id: "gallery", label: "Gallery" },
  { href: "#vault", id: "vault", label: "Vault" },
  { href: "#cinema", id: "cinema", label: "Cinema" },
  { href: "#father", id: "father", label: "Father" },
  { href: "#reel", id: "reel", label: "Reel" },
];

export const companyArchives: ArchiveLink[] = [
  {
    label: "Resume · January 20, 1998",
    href: "https://web.archive.org/web/19980120044625/http://www.cprinternational.com:80/resume.html",
  },
  {
    label: "Resume 10/97 · May 23, 1998",
    href: "https://web.archive.org/web/19980523132937/http://www.cprinternational.com:80/resume.html",
  },
  {
    label: "seasmo.com · June 29, 2017",
    href: "https://web.archive.org/web/20170629135306/http://www.seasmo.com/",
  },
  {
    label: "SEASMO about · April 7, 2019",
    href: "https://web.archive.org/web/20190407030611/http://www.seasmo.com/about/",
  },
  {
    label: "Christopher Computing · January 27, 2021",
    href: "https://web.archive.org/web/20210127122721/https://www.christophercomputing.com/",
  },
  {
    label: "Biziful · February 10, 2015",
    href: "https://web.archive.org/web/20150210214626/http://www.biziful.com/",
  },
  {
    label: "civilxmusic.com · January 10, 2015",
    href: "https://web.archive.org/web/20150110043822/http://www.civilxmusic.com/",
  },
];

export const cprcadeArchives: ArchiveLink[] = [
  {
    label: "August 17, 2000 · “Come have some fun!”",
    href: "https://web.archive.org/web/20000817093201/http://www.cprextreme.com/cprcade/",
  },
  {
    label: "August 31, 2000 · help and features",
    href: "https://web.archive.org/web/20000831192905/http://www.cprextreme.com/cprcade/help.html",
  },
  {
    label: "October 10, 1999 · earliest archived CPRcade page",
    href: "https://web.archive.org/web/19991010020531/http://www.cprextreme.com/cprcade/bugreport.html",
  },
  {
    label: "June 4, 2002 · relaunch page",
    href: "https://web.archive.org/web/20020604054406/http://www.cprextreme.com/cprcade/",
  },
  {
    label: "October 16, 2002 · cprin.com mirror",
    href: "https://web.archive.org/web/20021016164828/http://www.cprin.com/cprcade/",
  },
  {
    label: "April 6, 2002 · cprcade.com frameset",
    href: "https://web.archive.org/web/20020406223839/http://www.cprcade.com/",
  },
  {
    label: "October 16, 2002 · cprcade.com frameset",
    href: "https://web.archive.org/web/20021016142835/http://www.cprcade.com/",
  },
];

export const hotmodsArchives: ArchiveLink[] = [
  {
    label: "October 5, 2001 · HotMods.com",
    href: "https://web.archive.org/web/20011005142951/http://www.hotmods.com/",
  },
  {
    label: "October 5, 2001 · add-ons catalog",
    href: "https://web.archive.org/web/20011005185334/http://www.hotmods.com:80/addons.html",
  },
];

export const filmArchives: ArchiveLink[] = [
  {
    label: "SkiSurfing.com · June 5, 2002",
    href: "https://web.archive.org/web/20020605005456/http://www.skisurfing.com/",
  },
  {
    label: "About SkiSurfing · April 17, 2003",
    href: "https://web.archive.org/web/20030417050149/http://www.skisurfing.com/about.php",
  },
  {
    label: "Rider profile · Christopher Riley (CPRman) · May 22, 2003",
    href: "https://web.archive.org/web/20030522035808/http://www.skisurfing.com/profile_christopher_riley.php",
  },
  {
    label: "Freestyle sponsors · September 24, 2004",
    href: "https://web.archive.org/web/20040924143124/http://www.skisurfing.com:80/sponsor.php",
  },
  {
    label: "Video archives · May 16, 2003",
    href: "https://web.archive.org/web/20030516182037/http://www.skisurfing.com/video.php",
  },
  {
    label: "Catalog · June 15, 2006 · “Global shipping for DVDs!”",
    href: "https://web.archive.org/web/20060615165917/http://www.skisurfing.com/catalog2/index.php",
  },
  {
    label: "Bestsellers snapshot · November 5, 2006",
    href: "https://web.archive.org/web/20061105155725/http://www.skisurfing.com/catalog2/products_new.php",
  },
  {
    label: "JetSkiNews.com · July 18, 2003",
    href: "https://web.archive.org/web/20030718190955/http://www.jetskinews.com/",
  },
  {
    label: "JetSkiNews.com · August 1, 2003",
    href: "https://web.archive.org/web/20030801235433/http://jetskinews.com/",
  },
  {
    label: "JetSkiNews.com · November 21, 2003",
    href: "https://web.archive.org/web/20031121175759/http://www.jetskinews.com/",
  },
  {
    label: "JetSkiNews.com · October 6, 2007",
    href: "https://web.archive.org/web/20071006212353/http://www.jetskinews.com/",
  },
  {
    label: "JetSkiNews.com · October 12, 2007 · 13,115 registered users",
    href: "https://web.archive.org/web/20071012055052/http://www.jetskinews.com/index.php",
  },
  {
    label: "CPRman user profile · January 31, 2004",
    href: "https://web.archive.org/web/20040131190637/http://www.jetskinews.com/user.php?op=userinfo&uname=CPRman",
  },
];

export function videoById(id: string): GalleryVideo {
  const found = videos.find((video) => video.id === id);
  if (!found) throw new Error(`Missing video ${id}`);
  return found;
}

export const storyTracks = storyArc.map((item) => ({
  ...videoById(item.videoId),
  kicker: item.kicker,
}));
