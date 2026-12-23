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
              Christopher P. Riley got his first computer young, taught classmates how to use one, and never really
              stopped taking things apart to see how they work. He grew up in Cupertino and moved to Seattle on May 15,
              1993.
            </p>
            <p>
              The through-line is simple: if a tool does not exist yet, he tries to build it. That habit runs through
              websites, games, music, flying films, and the rock shop.
            </p>
            <DigDeeper label="School, first computer, and the early Seattle practice">
              <ul className="space-y-2">
                <li>The January 1998 resume records a first computer, an Atari 800, at age 6, and computer classes by junior high.</li>
                <li>Monte Vista High School, De Anza Junior College, and design work at Pike Graphics sit in the Cupertino years.</li>
                <li>
                  Since May 1993 he has owned and operated Christopher Computing, CPR International, and later Seattle
                  Software Manufacturing Operations.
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
              src={murals["elivanna-ai-lab"].file}
              alt={murals["elivanna-ai-lab"].alt}
              width={1600}
              height={900}
              className="chromatic-frame w-full rounded-xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-faint">
              The same builder instinct now shows up in local AI tools, game servers, and a mineral app grown from field
              work.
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
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Christopher moved north to play guitar in a grunge band and ended up on bass in a metal band. Dangerous
              Meat is that chapter: loud rooms, handmade graphics, and a recovered 1998 logo.
            </p>
            <DigDeeper label="Band years and the later self-taught musician">
              <p>
                The 2017 CiViLX staff bio keeps the through-line: a self-taught musician who plays many instruments,
                writes music and lyrics, and later built CiViLX as a producer. Dangerous Meat stays its own chapter,
                separate from the later electronic catalog.
              </p>
            </DigDeeper>
          </div>
        </div>
      </section>

      <MuralBanner mural={murals["cpr-extreme-cprcade"]}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90">
          A late-90s gaming network, a multiplayer lobby, and a lot of handmade web art.
        </p>
      </MuralBanner>

      <section id="gaming" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="gaming-title">
        <div className="grid gap-8 lg:grid-cols-2">
          <FlipCompare
            title="CPR Extreme / CPRcade"
            muralSrc={murals["cpr-extreme-cprcade"].file}
            muralAlt={murals["cpr-extreme-cprcade"].alt}
            originalSrc={extreme.file}
            originalAlt={extreme.title}
            originalCaption="Recovered CPR Extreme artwork from the 1998–2003 graphics vault."
          />
          <div>
            <Eyebrow index="03">Early web & games</Eyebrow>
            <h2 id="gaming-title" className="display mt-4 text-5xl md:text-7xl">
              CPR Extreme, HotMods, and CPRcade
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Christopher built and ran a gaming and web network that hosted news, chat, radio, add-on packs, and the
              CPRcade multiplayer interface. He still talks about CPRcade as the piece he is proudest of.
            </p>
            <DigDeeper label="Archive notes, CPRcade tools, and the RealNetworks interviews">
              <ul className="space-y-2">
                <li>CPR Extreme is archived from December 5, 1998. The February 2, 1999 staff page lists him as Editor in Chief / Prez.</li>
                <li>CPRcade gathered MiniTeXt chat, Server Finder, CPR Radio, and File Friend in one free interface, released to the public in 2000.</li>
                <li>HotMods carried game add-ons signed “ModMaster (CPRman).”</li>
                <li>
                  Christopher’s account: he interviewed at RealNetworks in Seattle across three day-long interviews,
                  under NDAs, before they launched RealArcade.
                </li>
                <li>
                  Later recovered notes describe CPR Extreme as a large gaming news site of its era. That ranking stays
                  here, off the front of the page.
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
                electric-vehicle group rides downtown.
              </p>
              <DigDeeper label="SkiSurfing films, JetSkiNews, and the ride archive">
                <ul className="space-y-2">
                  <li>He hosted bi-monthly jetski wave-surfing beach events at Long Beach and Westport, Washington.</li>
                  <li>He wrote, produced, directed, and released four SkiSurfing films that traveled widely.</li>
                  <li>JetSkiNews.com grew into a large personal-watercraft site and was later sold. Sale figures stay inside this card.</li>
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
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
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
