import { creatorCreed } from "../content";
import { fineArt } from "../fineArt";
import { artByFilename } from "../media";
import { murals } from "../murals";
import { systemTracks } from "../projects";
import { ArtPortal } from "./ArtPortal";
import { DigDeeper } from "./DigDeeper";
import { FlipCompare } from "./FlipCompare";
import { MuralBanner } from "./MuralBanner";
import { PaintDivider } from "./PaintDivider";
import { Eyebrow } from "./ui";
import { SprayArrow } from "./ZineMarks";

export function Biography() {
  const meat = artByFilename("danger.gif");
  const extreme = artByFilename("extreme2.gif");
  const cade = artByFilename("cprcade.jpg");

  return (
    <div id="story">
      <section className="world-stage relative isolate overflow-hidden" aria-labelledby="origin-title">
        <ArtPortal art={fineArt["pnw-tapestry"]} tone="soft-light" intensity="veil" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Eyebrow index="01">Origins</Eyebrow>
        <h2 id="origin-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
          Curiosity first. Then the machines, the songs, and the stones.
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
          <div className="copy-scrim space-y-4 p-5 text-lg leading-relaxed text-muted md:p-6">
            <p>
              Christopher P. Riley grew up in Cupertino with an electrician father and a recreational-therapist mother:
              systems and machines on one side, play, outdoors, and community on the other. He got his first computer
              young, taught classmates how to use one, and never really stopped taking things apart to see how they work.
              He moved to Seattle on May 15, 1993.
            </p>
            <p>
              The through-line is simple: if a tool does not exist yet, he tries to build it. That habit runs through
              websites, games, music, flying films, and the rock shop.
            </p>
            <p className="font-serif text-xl leading-snug text-ivory md:text-2xl">{creatorCreed}</p>
            <p>
              Each venture fuels the next. The same twelve verbs later sit with the stones: find it, learn it, make
              something, and put it where people can see it.
            </p>
            <DigDeeper label="School, first computer, Pike Graphics, and the early Seattle practice">
              <ul className="space-y-2">
                <li>The January 1998 resume records a first computer, an Atari 800, at age 6, and computer classes by junior high.</li>
                <li>In fifth grade he taught his teachers how to use the school’s TRS-80 computers.</li>
                <li>At Kennedy Junior High in Cupertino he served as a TA for Mr. Ogden’s computer classes.</li>
                <li>Childhood time around video-game creator David Heller came through his best friend Adam.</li>
                <li>Monta Vista High School and De Anza Junior College sit in the Cupertino years.</li>
                <li>
                  Around ages 18–19 he helped his buddy Stuart Pike at Pike Graphics, working Macs and Adobe desktop
                  publishing, in exchange for stick time on Stuart’s WWII flight sim. That shop time opened a long design
                  and IT career.
                </li>
                <li>
                  Since May 1993 he owned and operated Christopher Computing, CPR International, and later Seattle
                  Software Manufacturing Operations. The downtown Seattle IT office sat on the 29th floor of 1000 2nd Ave.
                </li>
                <li>
                  Early Seattle work included laptop troubleshooting, custom graphics workstations, network wiring, alpha
                  and beta testing, and an EMT certification.
                </li>
              </ul>
            </DigDeeper>
          </div>
          <aside className="hud-frame polaroid-card p-5">
            <img
              src={murals.genisly.file}
              alt={murals.genisly.alt}
              width={1600}
              height={900}
              className="chromatic-frame w-full rounded-xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-faint">
              The same builder instinct now shows up in Genisly, the December 2026 software studio for local AI tools,
              game servers, and a mineral app grown from field work.
            </p>
          </aside>
        </div>
        </div>
      </section>

      <MuralBanner mural={murals["dangerous-meat"]}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90">
          Before the electronic catalog, Seattle was a band town.
        </p>
      </MuralBanner>

      <section id="dangerous-meat" className="band" aria-labelledby="meat-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <FlipCompare
            title="Dangerous Meat"
            muralSrc={murals["dangerous-meat"].file}
            muralAlt={murals["dangerous-meat"].alt}
            originalSrc={meat.file}
            originalAlt="Original 1998 handmade Dangerous Meat band logo"
            originalCaption="Recovered original 1998 handmade Dangerous Meat logo, from cprinternational.com/sitepix.html."
          />
          <div>
            <Eyebrow index="02">1990s Seattle</Eyebrow>
            <h2 id="meat-title" className="display mt-4 text-5xl md:text-7xl">
              Dangerous Meat
            </h2>
            <p className="copy-scrim mt-5 p-4 text-lg leading-relaxed text-muted">
              Christopher moved north to play guitar in a grunge band and ended up on bass in a metal band. The recovered
              1997 Dangerous Meat page lists Christopher Riley aka CPRman on bass. Dangerous Meat is that chapter: loud
              rooms, handmade graphics, and a recovered logo.
            </p>
            <DigDeeper label="Band years and the later self-taught musician">
              <p>
                The official Dangerous Meat site at cprinternational.com/dm/ is archived from May 30, 1997, with a 1997
                copyright. The 2017 CiViLX staff bio keeps the through-line: a self-taught musician who plays most
                instruments and sings, with guitar as his favorite, writes music and lyrics, and later built CiViLX as a
                producer. He composed the 12-track electronic rock opera The System. Dangerous Meat stays its own
                chapter, separate from the later electronic catalog.
              </p>
            </DigDeeper>
          </div>
        </div>
      </section>

      <MuralBanner mural={murals["cpr-extreme"]}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90">
          A late-1990s gaming news website, with handmade web art and a Seattle staff desk.
        </p>
      </MuralBanner>

      <section id="gaming" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="gaming-title">
        <div className="grid gap-8 lg:grid-cols-2">
          <FlipCompare
            title="CPR Extreme"
            muralSrc={murals["cpr-extreme"].file}
            muralAlt={murals["cpr-extreme"].alt}
            originalSrc={extreme.file}
            originalAlt={extreme.title}
            originalCaption="Recovered CPR Extreme artwork from the 1998–2003 graphics vault."
          />
          <div>
            <Eyebrow index="03">Late 1990s website</Eyebrow>
            <h2 id="gaming-title" className="display mt-4 text-5xl md:text-7xl">
              CPR Extreme
            </h2>
            <p className="copy-scrim mt-5 p-4 text-lg leading-relaxed text-muted">
              Christopher built and ran CPR Extreme as a gaming news website at cprextreme.com. The recovered pages cover
              news, reviews, chat, radio, and a Seattle staff listing. The same years held early VRML worlds, squad play,
              and long nights in other people’s games.
            </p>
            <DigDeeper label="Archive notes, VRML, squads, and the news-site years">
              <ul className="space-y-2">
                <li>CPR Extreme is archived from December 5, 1998. The February 2, 1999 staff page lists him as Editor in Chief / Prez.</li>
                <li>
                  cprinternational.com/vrml/ held 1990s VRML worlds: early 3D virtual-reality web spaces, including a mall
                  and a well room.
                </li>
                <li>
                  In SubSpace he led the #1 squad Assassin’s, Leader CPRman, and took 1st Place in WarZoneWest in October
                  1997.
                </li>
                <li>
                  In Asheron’s Call he ran one of the game’s larger allegiances. cprac.com is the recovered CPRman site
                  for that work.
                </li>
                <li>Later years included World of Warcraft, PUBG, and lifelong flight simming.</li>
                <li>HotMods carried game add-ons signed “ModMaster (CPRman).”</li>
                <li>
                  Later recovered notes describe CPR Extreme as a large gaming news site of its era. That ranking stays
                  here, off the front of the page.
                </li>
              </ul>
            </DigDeeper>
          </div>
        </div>
      </section>

      <MuralBanner mural={murals.cprcade}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90">
          A 2000–2002 multiplayer gaming app, kept as its own chapter.
        </p>
      </MuralBanner>

      <section id="cprcade-story" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="cprcade-story-title">
        <div className="grid gap-8 lg:grid-cols-2">
          <FlipCompare
            title="CPRcade"
            muralSrc={murals.cprcade.file}
            muralAlt={murals.cprcade.alt}
            originalSrc={cade.file}
            originalAlt={cade.title}
            originalCaption="Recovered CPRcade artwork from the 1998–2003 graphics vault."
          />
          <div>
            <Eyebrow index="03b">2000–2002 app</Eyebrow>
            <h2 id="cprcade-story-title" className="display mt-4 text-5xl md:text-7xl">
              CPRcade
            </h2>
            <p className="copy-scrim mt-5 p-4 text-lg leading-relaxed text-muted">
              CPRcade is the multiplayer gaming app Christopher created and led. He still talks about it as the piece he
              is proudest of. MiniTeXt chat, Server Finder, CPR Radio, and File Friend lived in that interface, released
              to the public in 2000.
            </p>
            <DigDeeper label="CPRcade tools and the RealNetworks interviews">
              <ul className="space-y-2">
                <li>CPRcade gathered MiniTeXt chat, Server Finder, CPR Radio, and File Friend in one free interface, released to the public in 2000.</li>
                <li>The earliest archived CPRcade page is a bug-report form from October 10, 1999. The public run is dated 2000–2002.</li>
                <li>
                  Christopher’s account: he interviewed at RealNetworks in Seattle across three day-long interviews,
                  under NDAs, before they launched RealArcade. He describes inventions inside CPRcade that still do not
                  exist today.
                </li>
              </ul>
            </DigDeeper>
          </div>
        </div>
      </section>

      <MuralBanner mural={murals.skisurfing} />

      <PaintDivider kind="drip" />
      <section id="ride" className="world-stage relative isolate overflow-hidden" aria-labelledby="ride-title">
        <ArtPortal art={fineArt["pacific-wave-seattle"]} tone="screen" intensity="lush" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <Eyebrow index="04">Action sports & ride culture</Eyebrow>
          <h2 id="ride-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
            Beaches, scooters, and machines that like weather
          </h2>
          <SprayArrow className="mt-3" />
          <p className="copy-scrim mt-5 max-w-3xl p-5 text-lg leading-relaxed text-muted">
            Christopher filmed and rode personal watercraft on the Washington coast, hosted beach sessions, and later
            spent years in Seattle’s scooter and electric-ride circles. The garage stories can wait until you ask.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <img src={murals["scooter-bobomb"].file} alt={murals["scooter-bobomb"].alt} className="chromatic-frame w-full rounded-2xl border border-white/15" />
            <div className="hud-frame copy-scrim p-5">
              <h3 className="display text-4xl">Scooter Bobomb</h3>
              <p className="mt-3 leading-relaxed text-muted">
                For several years he rode and organized around Seattle as Scooter Bobomb, including Onewheel and
                electric-vehicle group rides downtown. The name first shows up in his Facebook archive on July 1,
                2012.
              </p>
              <DigDeeper label="JetSkiNews origin, SkiSurfing films, and water leadership">
                <ul className="space-y-2">
                  <li>
                    For early client Robert Sand he built the business plan, brand, website jetskimechanic.com, and
                    tagline “Because no one remembers second place.” That shop is still running more than 25 years later.
                  </li>
                  <li>
                    When the top PWC news site twice refused to sell ad space, Christopher launched JetSkiNews.com
                    himself. His account is that it overtook that site and became the world’s largest PWC news and
                    information source within 3 months. The site was later sold.
                  </li>
                  <li>He hosted bi-monthly jetski wave-surfing beach events at Long Beach and Westport, Washington.</li>
                  <li>He wrote, produced, directed, and released four SkiSurfing films that traveled widely.</li>
                  <li>SkiSurfing also sold freestyle and racing accessories and apparel alongside the DVDs.</li>
                  <li>
                    Breaking his leg practicing backflip pre-jumps shifted him “from an athlete to an administrator.” He
                    bought into PNW PWC racing, served as PWC liaison on the Washington State Boating Safety Council, and
                    worked with the American Watercraft Association on rider rights.
                  </li>
                  <li>Competition results and lifetime vehicle counts stay in the archive timeline for anyone who wants them.</li>
                </ul>
              </DigDeeper>
            </div>
          </div>
        </div>
      </section>
      <PaintDivider kind="stroke" />

      <section id="dj-era" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="dj-title">
        <Eyebrow index="05">Nightlife, retired</Eyebrow>
        <h2 id="dj-title" className="display mt-4 text-5xl md:text-7xl">
          Seattle nightlife DJ era
        </h2>
        <p className="copy-scrim mt-5 max-w-3xl p-4 text-lg leading-relaxed text-muted">
          For about ten years, Christopher worked as a Seattle nightlife club DJ. That run is now retired. It is a
          separate chapter from CiViLX, his EDM and drum-and-bass music project.
        </p>
      </section>

      <div className="world-stage relative isolate overflow-hidden">
        <ArtPortal art={fineArt["soundwave-chaos"]} tone="screen" intensity="lush" />
        <div className="relative">
          <MuralBanner mural={murals.civilx}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90">
              The System, I Made This, and a catalog built for night rooms and film scores.
            </p>
          </MuralBanner>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8" aria-labelledby="system-title">
        <h2 id="system-title" className="display text-4xl md:text-6xl">
          The System · 12 tracks
        </h2>
        <p className="copy-scrim mt-4 max-w-3xl p-4 text-lg leading-relaxed text-muted">
          He plays most instruments and sings, with guitar as his favorite. The System is the 12-track electronic rock
          opera he composed.
        </p>
        <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {systemTracks.map((track, index) => (
            <li key={track} className="hud-frame px-4 py-3 text-sm">
              <span className="text-gold">{String(index + 1).padStart(2, "0")}</span> {track}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
