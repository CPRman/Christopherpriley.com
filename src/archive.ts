import type { ArchiveLink } from "./content";

export type ArchiveTag = "resume" | "gaming" | "water" | "music" | "companies";

export type ArchiveFilter = "all" | ArchiveTag;

export const archiveTagLabel: Record<ArchiveTag, string> = {
  resume: "Resume",
  gaming: "Gaming",
  water: "Water",
  music: "Music",
  companies: "Companies",
};

export const archiveFilters: { id: ArchiveFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "resume", label: "Resume" },
  { id: "gaming", label: "Gaming" },
  { id: "water", label: "Water" },
  { id: "music", label: "Music" },
  { id: "companies", label: "Companies" },
];

export type ArchiveEntry = {
  id: string;
  years: string;
  title: string;
  place: string;
  tags: ArchiveTag[];
  summary: string;
  details: string[];
  href?: string;
  hrefLabel?: string;
};

export const archiveTimeline: ArchiveEntry[] = [
  {
    id: "resume-jan-1998",
    years: "January 20, 1998",
    title: "Christopher Riley Resume",
    place: "cprinternational.com/resume.html",
    tags: ["resume", "companies"],
    summary:
      "The earlier of two 1998 captures of his CPR International resume. The footer reads “Copyright © 1996 CPR International.” The personal profile says he is 27, living in Seattle since May 15, 1993, originally from Cupertino, California.",
    details: [
      "Technical lines: 1 year of web services, 2 years of tech support, 2 years at Seattle Laptop as a hardware and software troubleshooter, 3 years building custom high-end graphics systems, and 1 year of network wiring and maintenance.",
      "Beta and alpha work listed: Microsoft Memphis, WebEdit, Terran, Subspace alpha tester for over 1 year, NetWar, and ICQ alpha for 3 months.",
      "Hobbies and achievements include family, windsurfing, music, computing, the internet, gaming, graphics, off-road 4x4, camping, fishing, RC planes and cars, Emergency Medical Tech, and parent.",
      "The profile records a first computer at age 6, an Atari 800, and teaching computer classes by junior high.",
    ],
    href: "https://web.archive.org/web/19980120044625/http://www.cprinternational.com:80/resume.html",
    hrefLabel: "Wayback capture · January 20, 1998",
  },
  {
    id: "resume-10-97",
    years: "May 23, 1998",
    title: "Resume 10/97",
    place: "cprinternational.com/resume.html",
    tags: ["resume", "companies"],
    summary:
      "The second 1998 capture of the same resume page, headed “Resume 10/97.” The page does not spell out the date; the heading is the only label. Structure and skill lines match the January capture, with a handful of revisions.",
    details: [
      "The software list adds MS C++.",
      "The beta list reads “MS Beta ID,” spells Tanarus, says Subspace alpha tester for over 2 years, lists ICQ from Mirabilis, and adds FireTeam alpha from Multitude.",
      "The personal profile keeps the Seattle move and Cupertino origin, and now says he spends his time making game graphics or doing webpages. The Atari 800 sentence from the January capture is not on this version.",
      "Hobbies and achievements, including Emergency Medical Tech, windsurfing, off-road 4x4, musician, and parent, match the January capture.",
      "Which of the two texts is older cannot be settled from the captures alone: the earlier capture carries the Atari story, and the later capture is the one labeled 10/97.",
    ],
    href: "https://web.archive.org/web/19980523132937/http://www.cprinternational.com:80/resume.html",
    hrefLabel: "Wayback capture · May 23, 1998",
  },
  {
    id: "dangerous-meat-1997",
    years: "May 30, 1997",
    title: "Dangerous Meat official site",
    place: "cprinternational.com/dm/",
    tags: ["music"],
    summary:
      "The earliest recovered capture of the official Dangerous Meat site. The lineup line lists Christopher Riley aka CPRman on bass. The page copyright reads 1997.",
    details: [
      "The recovered lineup names vocals, lead, rhythm, drums, and bass. This public page keeps Christopher’s own credit: Christopher Riley aka CPRman on bass.",
      "The page offers RoadKill.zip and sample audio. Contact addresses from the archived page are omitted.",
    ],
    href: "https://web.archive.org/web/19970530210741/http://www.cprinternational.com:80/dm/",
    hrefLabel: "Wayback capture · May 30, 1997",
  },
  {
    id: "vrml-1998",
    years: "May 23, 1998",
    title: "CPR International VRML worlds",
    place: "cprinternational.com/vrml/",
    tags: ["gaming", "companies"],
    summary:
      "A recovered directory of early 3D virtual-reality web worlds on CPR International, including a mall and Wellroom.wrl.",
    details: [
      "The May 23, 1998 capture is an index of /vrml, with mall/ dated December 14, 1997 on that listing.",
      "These pages sit with the late-1990s web practice, beside the later gaming network.",
    ],
    href: "https://web.archive.org/web/19980523144128/http://www.cprinternational.com:80/vrml/",
    hrefLabel: "Wayback capture · May 23, 1998",
  },
  {
    id: "staff-1999",
    years: "February 2, 1999",
    title: "Editor in Chief / Prez",
    place: "CPR Extreme staff listing",
    tags: ["resume", "gaming", "companies"],
    summary:
      "The CPR Extreme contact page lists Christopher Riley, aka CPRman, as Editor in Chief / Prez, job description “Content,” location Seattle, Washington. Staff on the page are listed from Sweden, California, Canada, Washington DC, Australia, and elsewhere.",
    details: [
      "The same listing’s quote line reads “Spank it! and see if it cries...”",
      "The page places the group in Seattle, Washington, U.S.A.",
    ],
    href: "https://web.archive.org/web/19990202050124/http://www.cprextreme.com:80/contact.html",
    hrefLabel: "Wayback capture · February 2, 1999",
  },
  {
    id: "meltdown-99",
    years: "1999",
    title: "Microsoft Meltdown 99",
    place: "Downtown Seattle",
    tags: ["gaming"],
    summary:
      "Christopher’s own recap, signed “Christopher Riley (CPRman),” covers three days downtown Seattle in a large hotel where software and hardware developers gathered. DirectX is the main focus.",
    details: [
      "He writes that he went up to Matrox’s hotel room for a private showing of the G400 in action.",
      "The coverage page is archived from August 25, 1999.",
    ],
    href: "https://web.archive.org/web/19990825041018/http://www.cprextreme.com:80/coverage/Meltdown99.html",
    hrefLabel: "Wayback capture · Meltdown 99 recap",
  },
  {
    id: "beta-pool",
    years: "1998–1999",
    title: "CPR Extreme Beta Pool",
    place: "CPR Extreme",
    tags: ["gaming"],
    summary:
      "A game-testing pool with the line “When only the best gaming testers will do...” CPRman posts from 1998 include a DiGiDeck beta weekend and help pumping the FireTeam beta for Multitude.",
    details: [
      "November 2, 1998: “DiGiDeck Beta next weekend: CPRman.”",
      "October 16, 1998: “A friendly swap: CPRman — Helping Multitude to pump the beta sale of FireTeam.”",
      "Testers worked under an NDA with CPR International. That is the testing pool’s own arrangement, recorded on the beta pages.",
    ],
    href: "https://web.archive.org/web/19990129082316/http://www.cprextreme.com:80/beta/index.html",
    hrefLabel: "Wayback capture · Beta Pool",
  },
  {
    id: "staff-2000",
    years: "April 9, 2000",
    title: "Editor in Chief / Prez, job description “Everything.”",
    place: "CPR International staff listing",
    tags: ["resume", "gaming", "companies"],
    summary:
      "The CPR International contact page repeats the title Editor in Chief / Prez. The job description is now “Everything.” The quote line is the same as the 1999 listing.",
    details: [
      "Design pages from 1999–2000 describe hosting, web design, and graphics and sound for games, “Rising fast to become the #1 Gaming Development Group (GDG) on the net.”",
      "By August 24, 2003 the design page lists web design, print, multimedia, database, programming, and corporate identity, and calls the group an Internet Development Group.",
    ],
    href: "https://web.archive.org/web/20000409190819/http://www.cprinternational.com:80/contact.htm",
    hrefLabel: "Wayback capture · April 9, 2000",
  },
  {
    id: "hotmods-catalog",
    years: "October 5, 2001",
    title: "HotMods.com add-on catalog",
    place: "CPR International Gaming Network",
    tags: ["gaming"],
    summary:
      "The add-ons page itemizes the packs. News is signed “ModMaster (CPRman).” The page calls HotMods an affiliate of the CPR International Gaming Network. The resume later says he produced over 10 popular game add-ons still in use.",
    details: [
      "Tribes: CPR Dangerous Crossing Map, CPR BroadSide Map, and a High Visibility Tribes CrossHair Addon.",
      "Half-Life: CPR Gordino skin, CPR Vamprina skin, CPR HalfLife SkinPack #1, and Maximum OverDrive I and II graphics configs.",
      "SubSpace Plasma Pack ver 1.1; StarCraft Multi-Player Map Pack #1 and PaintBall Pack #1.",
      "Total Annihilation: Kingdoms CPR Combat Map Pack, eight maps.",
      "MotoCross Madness Track Pack #1 and SODA Racing Track Pack #1.",
      "Later pages add Plasma Pack III for Continuum (alpha July 1, 2002) and CPRman’s Best of Grand Prix Legends Tribute (October 17, 2002).",
    ],
    href: "https://web.archive.org/web/20011005185334/http://www.hotmods.com:80/addons.html",
    hrefLabel: "Wayback capture · October 5, 2001 add-ons",
  },
  {
    id: "agency-ac",
    years: "2001–2002",
    title: "CPRman’s Asheron’s Call site and The Agency",
    place: "cprac.com",
    tags: ["gaming"],
    summary:
      "The June 2002 captures title the site “CPRmans Asherons Call Site.” Inside: “Welcome to the home of CPRman’s Character in the game Asheron’s Call,” with CPRman’s AC Map 1.3 and new macro scripts.",
    details: [
      "Menu names: Rank Note, AC Map, Macros, Commands, Dereth Maps, Lifestones, Portal Coords, Screenshots.",
      "The Agency clan site, footer “Copyright © 2001, CPRInternational.Com,” says “YOU MUST BE a Secret Agent to ENTER this site!”",
      "Agency news dated February 28, 2002: “Alive and strong, we are currently 120 people strong!”",
      "Christopher’s later account is that he ran one of the game’s larger allegiances from this Asheron’s Call work.",
      "A January 11, 2006 CPR International network menu lists The Agency Clan CPRAC.Com beside CPRcade, CPR Extreme, HotMods, SubSpace.Nu, JetskiMechanic, and SkiSurfing.",
    ],
    href: "https://web.archive.org/web/20020608191722/http://www.cprac.com:80/inside.htm",
    hrefLabel: "Wayback capture · June 8, 2002",
  },
  {
    id: "skisurfing-profile",
    years: "2002–2009",
    title: "SkiSurfing rider profile",
    place: "skisurfing.com",
    tags: ["resume", "water"],
    summary:
      "The rider profile for Christopher Riley (CPRman), Seattle Washington, lists a ’98 Yamaha SuperJet FreeStyle setup, 5 years of experience, favorite places Snohomish River and Magnuson Park, and favorite tricks Subs, Alternative Riding Styles, and Hard Carving.",
    details: [
      "The team page of March 20, 2003 lists Ryan Bevington, Dave Stephens, Christopher Riley, and Melissa Riley.",
      "The September 24, 2004 sponsor page is titled “Christopher Riley’s Jetski Freestyle Sponsors.” He writes that he has been learning freestyle and competing in region #3.",
      "Sponsors named: 24/7 Innovations, Checkmate Racing, ImPros, Hydro-Turf, Jet Pilot, JetSkiMechanic, JetSkiNews, Murrays, Wet Wolf.",
    ],
    href: "https://web.archive.org/web/20050915094025/http://www.skisurfing.com:80/profile_christopher_riley.php",
    hrefLabel: "Wayback capture · September 15, 2005 profile",
  },
  {
    id: "jetskinews-profile",
    years: "2003–2009",
    title: "JetSkiNews profiles",
    place: "jetskinews.com",
    tags: ["resume", "water"],
    summary:
      "The January 31, 2004 user profile for CPRman lists Seattle, Washington, occupation WWW, interests JetSki. By October 31, 2004 the occupation is WebMaster, signature “Christopher Riley (aka “CPRman”) was here...”",
    details: [
      "The later forum profile for Chris_Riley lists Administrator, joined June 11, 2003, 2,494 posts, last activity August 6, 2009.",
      "An October 13, 2004 capture shows admins online: CPRman, JoeMcLaughlin, Jetskimechanic.",
    ],
    href: "https://web.archive.org/web/20040131190637/http://www.jetskinews.com/user.php?op=userinfo&uname=CPRman",
    hrefLabel: "Wayback capture · January 31, 2004 profile",
  },
  {
    id: "jsn-growth",
    years: "February 2004 – October 2007",
    title: "JetSkiNews registered users, 724 to 13,115",
    place: "Homepage “Total JSN Users”",
    tags: ["water"],
    summary:
      "Archived homepages show registered users growing from 724 on February 24, 2004 to 13,115 on October 12, 2007. The 20,000 pages of content and the $60,000 sale remain Christopher’s own figures; neither number appears in the recovered archive text.",
    details: [
      "February 24, 2004: 724. August 14, 2004: 2,138. December 30, 2004: 2,880.",
      "March 6, 2005: 3,268. August 2, 2005: 4,887. March 20, 2006: 6,115. October 19, 2006: 7,931.",
      "October 6, 2007: 12,856. October 12, 2007: 13,115.",
      "A week ending March 6, 2005 records 62,307 successful page requests and 5.290 gigabytes transferred.",
      "A 2004/05 sitemap note, “50 Countries Counting!,” is about site visitors from over 50 countries. It is a different figure from the resume’s 50+ countries for the SkiSurfing DVDs.",
    ],
    href: "https://web.archive.org/web/20071012055052/http://www.jetskinews.com/index.php",
    hrefLabel: "Wayback capture · October 12, 2007 homepage",
  },
  {
    id: "dvd-v3",
    years: "July 19, 2005",
    title: "SkiSurfing v3.0 Waterproof",
    place: "SkiSurfing catalog",
    tags: ["water"],
    summary:
      "Catalog title: “SkiSurfing v3.0 Waterproof - Real People Real Surf.” Date added: Tuesday 19 July, 2005. Sixty minutes of real people in real surf filmed in the Northwest, including two days of beach freeriding near Seaside, Oregon, and Long Beach, Washington.",
    details: [
      "The product page calls it a video for people trying to learn to ride in surf, with slow motion and the entries and exits.",
      "It lists high-resolution video with Dolby surround sound.",
    ],
    href: "https://web.archive.org/web/20060615172335/http://www.skisurfing.com/catalog2/product_info.php/cPath_34/products_id/228",
    hrefLabel: "Wayback capture · v3.0 product page",
  },
  {
    id: "dvd-v4",
    years: "September 13, 2005",
    title: "SkiSurfing v4 The Breakers",
    place: "SkiSurfing catalog",
    tags: ["water"],
    summary:
      "Catalog title: “SkiSurfing v4 The Breakers - Sand, Salt, Sun, and Surf.” Date added: Tuesday 13 September, 2005. Over an hour of viewable content: a 35-minute Breakers movie, a 10-minute movie called Splash, and separate bloopers.",
    details: [
      "Most of the action is big airs and surf rides, plus a 411-picture surf gallery with music.",
      "On the June 15 and November 5, 2006 catalog snapshots, all four SkiSurfing DVDs are the top four bestsellers. The resume records that the four films sold in over 50 countries.",
    ],
    href: "https://web.archive.org/web/20060615172322/http://www.skisurfing.com/catalog2/product_info.php/cPath_34/products_id/229",
    hrefLabel: "Wayback capture · v4 product page",
  },
  {
    id: "civilx-origin",
    years: "2011–2017",
    title: "CiViLX origin story",
    place: "civilxmusic.com staff bio",
    tags: ["resume", "music"],
    summary:
      "The 2016/2017 staff bio says he moved to Seattle in 1993 to be a guitarist in a grunge band and ended up playing bass for a metal band. He describes himself as a self-taught musician who plays over 20 instruments, writes music and lyrics, and produces in Ableton Live.",
    details: [
      "The first true electronica album page, “I Made This,” is dated January 6, 2011: “My first time making true electronica I felt a new freedom.” Eleven tracks.",
      "He performs on Traktor, Serato, or Rekordbox, and says he helps other DJs and producers in the community.",
      "The 2017 bio says “Over 100 electronica tracks in the last 3 years” and “Currently have 9 full LP's released globally.” Later press pages give different LP counts; each source is kept as stated.",
      "About 130 published tracks, distributed through Symphonic, remains his own later catalog figure.",
    ],
    href: "https://web.archive.org/web/20170506130618/http://www.civilxmusic.com:80/civilx-music/staff/christopher-riley/",
    hrefLabel: "Wayback capture · May 6, 2017 staff bio",
  },
  {
    id: "reverbnation",
    years: "2013–2014",
    title: "ReverbNation artist bios",
    place: "Seattle EDM / Electronica",
    tags: ["resume", "music"],
    summary:
      "March 25, 2013: CiViLX ranked #1 in Seattle for Electronic Dance Music / Electronica. The bio describes a scene built on a dark sense of Peace, Love, Unity, and Respect.",
    details: [
      "April 30, 2013: still Rank #1 Seattle Electronica. June 5, 2013: Rank #4, with Theory listed. December 11, 2014: Rank #1 again, with The System, Games, My Psychosis, and Theory in the discography.",
      "Shows named on those pages include Vermillion on May 2, 2013 and Dante’s Seattle on December 11, 2014.",
      "The January 10, 2015 civilxmusic.com homepage says “#1 for EDM in Seattle for a year now!” and titles the page “Christopher Riley aka CiViLX.”",
    ],
    href: "https://web.archive.org/web/20150110043822/http://www.civilxmusic.com:80/",
    hrefLabel: "Wayback capture · January 10, 2015 homepage",
  },
  {
    id: "civilx-radio",
    years: "2016–2020",
    title: "CiViLX Radio",
    place: "Weekly EDM radio",
    tags: ["music"],
    summary:
      "The press bio describes CiViLX Radio as a 3-hour weekly EDM radio show every Saturday night. Mixcloud holds London Pirate Radio shows from May and June 2016, and later Saturday-night archives.",
    details: [
      "A February 24, 2017 weekly schedule lists daily Top 10 slots and Realm Of Bass.",
      "March 30, 2017 pages name syndicate affiliates on the Renegade Radio Network and the More Bass network for the Saturday evening show.",
      "A CiViLX Radio Android app is posted April 1, 2017.",
      "A “10th Anniversary CiVilX Radio Vinyl DnB Bangars Mix” was uploaded April 20, 2020.",
    ],
  },
  {
    id: "electrogogo",
    years: "2015–2019",
    title: "ElectroGoGo Night",
    place: "Darrell’s Tavern, Club Contour, Substation",
    tags: ["music"],
    summary:
      "“CiViL X presents ELECTRO GO GO! Live Electronic Music.” A poster dates a night at Darrell’s Tavern, Shoreline, on October 15, 2015. Later listings run through 2016 at Darrell’s and Club Contour, and the series is revived at Substation in 2019.",
    details: [
      "Site listings include ElectroGoGo Night #5 on January 21, 2016, #6 on February 18, 2016, and #7 on March 24, 2016.",
      "June 10, 2016: Club Contour, five artists, 45-minute sets, with a note about putting Seattle music back on the global map by exposing new local talent.",
      "A May 2017 page says the event series is then closed. August 14, 2019 announces an all-new ElectroGoGo Night on September 22 at Substation, featuring CiViLX, streamed to CiViLX Radio.",
    ],
    href: "https://web.archive.org/web/20170506130027/http://www.civilxmusic.com:80/civilx-entertainment/events/electrogogo-night/",
    hrefLabel: "Wayback capture · ElectroGoGo Night",
  },
  {
    id: "virtual-raver",
    years: "2017",
    title: "Virtual Raver",
    place: "civilxmusic.com",
    tags: ["music"],
    summary:
      "“Virtual Raver is an online concert venue that can be set to a live shoutcast feed and client synced so everyone hears and sees the same thing at the same time.” The page says it supports 100 simultaneous connections.",
    details: [
      "The recovered capture is dated May 6, 2017.",
      "CiViLX Records, on the same era of the site, also released other Northwest artists, including DJ Fuller’s “Love Is All We Got” on September 28, 2016.",
    ],
    href: "https://web.archive.org/web/20170506130855/http://www.civilxmusic.com:80/virtual-raver/",
    hrefLabel: "Wayback capture · May 6, 2017",
  },
  {
    id: "biziful",
    years: "February 10, 2015",
    title: "Biziful",
    place: "biziful.com",
    tags: ["companies"],
    summary:
      "The archived homepage reads “Building your business, beautifully.” and “BiziFul is a team of technology professionals.” The page does not name Christopher. His co-founder and developer role comes from the later resumes.",
    details: [
      "Recent projects named on that capture include Mean Teacher, Killing My Lobster, Journaling Saves, HighMark Real Estate, Gravity and Glass, Pacific Civil, Royal Enfield Seattle, The Silent Partner, and Vespa Club of Seattle.",
    ],
    href: "https://web.archive.org/web/20150210214626/http://www.biziful.com/",
    hrefLabel: "Wayback capture · February 10, 2015",
  },
  {
    id: "christopher-computing",
    years: "2018–2021",
    title: "Christopher Computing",
    place: "christophercomputing.com",
    tags: ["resume", "companies"],
    summary:
      "The homepage calls him a WordPress expert and says Christopher Computing was founded in 1993, based in Seattle, with clients from bloggers and small businesses to enterprises and universities. Motto: “My success is tied to your success.”",
    details: [
      "Counters on the recovered homepage: 50+ countries served, 270+ happy customers, 150+ custom websites, 30+ products and applications.",
      "The page lists charitable contributions from local kids’ helmet programs and school scholarships to medical supplies and toiletries for homeless help.",
      "Portfolio tiles on that homepage are the evidence tying those client sites to the practice. The client sites themselves do not name him.",
    ],
    href: "https://web.archive.org/web/20210127122721/https://www.christophercomputing.com/",
    hrefLabel: "Wayback capture · January 27, 2021",
  },
  {
    id: "seasmo",
    years: "2018–2019",
    title: "Seattle Software Manufacturing Operations",
    place: "seasmo.com",
    tags: ["companies"],
    summary:
      "The April 7, 2019 about page says SEASMO was founded in 2018 by Christopher Riley. The 2019 resume traces the practice from CPR International to Christopher Computing to Seattle Software Manufacturing Ops.",
    details: [
      "A June 29, 2017 seasmo.com capture lists Android streaming radio and video players, a full website package, and a website starter package.",
      "WordPress packages on the 2019 about page are named Bronze, Silver, Gold, and Platinum, with hosting.",
    ],
    href: "https://web.archive.org/web/20190407030611/http://www.seasmo.com/about/",
    hrefLabel: "Wayback capture · April 7, 2019 about page",
  },
  {
    id: "resume-2019",
    years: "2019",
    title: "2019 resume",
    place: "Dropbox file, modified July 8, 2019",
    tags: ["resume", "companies", "water", "gaming"],
    summary:
      "Header: Christopher Riley — Web Developer, SEO, Marketing, WordPress Expert, Business Builder — Seattle, WA. Objective: 25+ years of IT experience, specializing in team management, web development, search engine optimization, graphic arts, ecommerce, and support.",
    details: [
      "Highlights include founder of Christopher Computing and Seasmo.com, co-founder of Biziful, JetSkiNews built and sold, CPRcade, and over 10 HotMods add-ons.",
      "Work lines: Christopher Computing from May 1993; Tucker Industries April–December 2018; Henthorn Enterprises September 2016–January 2017; SkiSurfing 2003–2008; JetSkiNews 2001–2007; Pike Graphics 1990–1993.",
      "The summary says 210 contracted commercial websites; the Christopher Computing line says over 260. Both figures are kept as written.",
      "Education: De Anza Junior College, Cupertino, 1989–1992; Monte Vista High School, Cupertino, 1984–1988.",
    ],
  },
  {
    id: "resume-2020",
    years: "2020",
    title: "2020 resume",
    place: "Later career summary used on this site",
    tags: ["resume", "companies"],
    summary:
      "The 2020 resume is the later career summary already cited across this site: 260+ commercial and end-user websites, portals, and web communities; CPRcade; JetSkiNews; SkiSurfing; Henthorn Enterprises; and Tucker Industries.",
    details: [
      "No separate 2020 resume file was recovered from the archived sites. The 2019 Dropbox PDF is the latest resume file recovered in the archive dig.",
      "Where the 2019 and 2020 texts agree, this site uses the shared facts. Where a number appears on only one resume, it is attributed to that resume.",
    ],
  },
];

export const hotmodGroups: { game: string; items: string[] }[] = [
  {
    game: "Tribes",
    items: ["CPR Dangerous Crossing Map", "CPR BroadSide Map", "High Visibility Tribes CrossHair Addon"],
  },
  {
    game: "Half-Life",
    items: [
      "CPR Gordino skin",
      "CPR Vamprina skin",
      "CPR HalfLife SkinPack #1",
      "Maximum OverDrive I and II graphics configs",
    ],
  },
  {
    game: "SubSpace / Continuum",
    items: ["Plasma Pack ver 1.1", "Plasma Pack III for Continuum, alpha July 1, 2002"],
  },
  {
    game: "StarCraft",
    items: ["Multi-Player Map Pack #1", "PaintBall Pack #1"],
  },
  {
    game: "Total Annihilation: Kingdoms",
    items: [
      "CPR Combat Map Pack: !CPR_4Bars, !CPR_4Forts, !CPR_Control, !CPR_DB_TAK, !CPR_GD, !CPR_SeaLife, !CPR_SuperMap, !CPR_Treachery",
    ],
  },
  {
    game: "Racing",
    items: [
      "MotoCross Madness Track Pack #1",
      "SODA Racing Track Pack #1",
      "CPRman’s Best of Grand Prix Legends Tribute, October 17, 2002",
    ],
  },
];

export const jsnUserGrowth: { date: string; users: string }[] = [
  { date: "February 24, 2004", users: "724" },
  { date: "August 14, 2004", users: "2,138" },
  { date: "March 6, 2005", users: "3,268" },
  { date: "August 2, 2005", users: "4,887" },
  { date: "March 20, 2006", users: "6,115" },
  { date: "October 19, 2006", users: "7,931" },
  { date: "October 12, 2007", users: "13,115" },
];

export const archiveSourceNote =
  "Wayback Machine recovery: 41 historical domains and 1,800+ recovered pages from 1996–2026. Personal phone numbers, email addresses, and home addresses from archived pages are omitted.";

export const gamingArchives: ArchiveLink[] = [
  {
    label: "CPR Extreme staff · February 2, 1999 · Editor in Chief / Prez",
    href: "https://web.archive.org/web/19990202050124/http://www.cprextreme.com:80/contact.html",
  },
  {
    label: "Microsoft Meltdown 99 recap · Christopher Riley (CPRman)",
    href: "https://web.archive.org/web/19990825041018/http://www.cprextreme.com:80/coverage/Meltdown99.html",
  },
  {
    label: "CPR Extreme Beta Pool · January 29, 1999",
    href: "https://web.archive.org/web/19990129082316/http://www.cprextreme.com:80/beta/index.html",
  },
  {
    label: "CPR Extreme downloads · February 2, 1999",
    href: "https://web.archive.org/web/19990202052001/http://www.cprextreme.com:80/downloads.html",
  },
  {
    label: "CPRman’s Asheron’s Call site · June 8, 2002",
    href: "https://web.archive.org/web/20020608191722/http://www.cprac.com:80/inside.htm",
  },
  {
    label: "The Agency clan · 120 people strong · 2002",
    href: "https://web.archive.org/web/20020608085854/http://www.cprac.com:80/agency/inside.html",
  },
  {
    label: "Dangerous Meat · May 30, 1997 · Christopher Riley aka CPRman on bass",
    href: "https://web.archive.org/web/19970530210741/http://www.cprinternational.com:80/dm/",
  },
  {
    label: "VRML directory · May 23, 1998",
    href: "https://web.archive.org/web/19980523144128/http://www.cprinternational.com:80/vrml/",
  },
];

export const hotmodsCatalogArchives: ArchiveLink[] = [
  {
    label: "October 5, 2001 · HotMods.com",
    href: "https://web.archive.org/web/20011005142951/http://www.hotmods.com/",
  },
  {
    label: "HotMods add-ons · October 5, 2001",
    href: "https://web.archive.org/web/20011005185334/http://www.hotmods.com:80/addons.html",
  },
  {
    label: "Plasma Pack III for Continuum · August 3, 2002",
    href: "https://web.archive.org/web/20020803035020/http://www.hotmods.com:80/plasma.html",
  },
  {
    label: "Grand Prix Legends tribute · October 17, 2002",
    href: "https://web.archive.org/web/20021017025525/http://www.hotmods.com:80/cprgpl.html",
  },
];

export const civilxArchives: ArchiveLink[] = [
  {
    label: "civilxmusic.com · January 10, 2015 · Christopher Riley aka CiViLX",
    href: "https://web.archive.org/web/20150110043822/http://www.civilxmusic.com:80/",
  },
  {
    label: "Staff bio · May 6, 2017",
    href: "https://web.archive.org/web/20170506130618/http://www.civilxmusic.com:80/civilx-music/staff/christopher-riley/",
  },
  {
    label: "ElectroGoGo Night · May 6, 2017",
    href: "https://web.archive.org/web/20170506130027/http://www.civilxmusic.com:80/civilx-entertainment/events/electrogogo-night/",
  },
  {
    label: "Virtual Raver · May 6, 2017",
    href: "https://web.archive.org/web/20170506130855/http://www.civilxmusic.com:80/virtual-raver/",
  },
];

export const companyRecordArchives: ArchiveLink[] = [
  {
    label: "Resume · January 20, 1998",
    href: "https://web.archive.org/web/19980120044625/http://www.cprinternational.com:80/resume.html",
  },
  {
    label: "Resume 10/97 · May 23, 1998",
    href: "https://web.archive.org/web/19980523132937/http://www.cprinternational.com:80/resume.html",
  },
  {
    label: "CPR International staff · April 9, 2000",
    href: "https://web.archive.org/web/20000409190819/http://www.cprinternational.com:80/contact.htm",
  },
  {
    label: "Biziful · February 10, 2015",
    href: "https://web.archive.org/web/20150210214626/http://www.biziful.com/",
  },
  {
    label: "SEASMO about · April 7, 2019",
    href: "https://web.archive.org/web/20190407030611/http://www.seasmo.com/about/",
  },
  {
    label: "Christopher Computing · January 27, 2021",
    href: "https://web.archive.org/web/20210127122721/https://www.christophercomputing.com/",
  },
];
