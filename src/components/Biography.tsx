import { artByFilename } from "../media";
import { ArtStrip, Sticker, stripSets } from "./ArtBits";
import { Eyebrow } from "./ui";

export function Biography() {
  const meat = artByFilename("danger.gif");
  const extreme = artByFilename("extreme2.gif");
  const hotmods = artByFilename("hotmods.gif");
  const cade = artByFilename("cprcade.jpg");
  const slash = artByFilename("logo.jpg");

  return (
    <div id="story">
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="origin-title">
        <Eyebrow index="01">Origins</Eyebrow>
        <h2 id="origin-title" className="display mt-4 text-5xl md:text-7xl">
          From an Atari 800 to a Seattle practice
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Christopher P. Riley got his first computer, an Atari 800, at age 6. By junior high he was already teaching
              computer classes. He grew up in Cupertino, went through Monte Vista High School and De Anza Junior College,
              designed at Pike Graphics, and moved to Seattle on May 15, 1993.
            </p>
            <p>
              Since May 1993 he has owned and operated Christopher Computing, CPR International, and later Seattle
              Software Manufacturing Operations. The 2020 resume credits 260+ commercial and end-user websites, portals,
              and web communities. He is also listed as co-founder and developer of Biziful Business Development.
            </p>
            <p>
              The January 1998 CPR International resume records Seattle Laptop troubleshooting, custom high-end graphics
              workstations, network wiring, Subspace and ICQ alpha testing, Microsoft Memphis beta testing, and an EMT
              certification.
            </p>
          </div>
          <aside className="plate p-5">
            <Sticker art={artByFilename("cprlogo.gif")} tilt={-6} className="mx-auto max-h-40" />
            <p className="mt-4 text-sm leading-relaxed text-faint">
              CPR International is archived from May 30, 1997. Two 1998 captures of the resume survive: January 20, 1998,
              and May 23, 1998, headed “Resume 10/97.”
            </p>
          </aside>
        </div>
      </section>

      <ArtStrip names={stripSets.sitepix} label="Handmade SitePix stickers" />

      <section id="dangerous-meat" className="band" aria-labelledby="meat-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] md:px-8 md:py-24">
          <figure className="plate flex flex-col items-center justify-center p-6">
            <img
              src={meat.file}
              alt="Original 1998 handmade Dangerous Meat band logo"
              width={meat.width}
              height={meat.height}
              className="h-auto w-full max-w-xs"
            />
            <figcaption className="mt-4 text-center text-sm text-faint">
              Recovered original 1998 handmade Dangerous Meat logo, from cprinternational.com/sitepix.html.
            </figcaption>
          </figure>
          <div>
            <Eyebrow index="02">1990s Seattle</Eyebrow>
            <h2 id="meat-title" className="display mt-4 text-5xl md:text-7xl">
              Dangerous Meat
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Before CiViLX, before the flying films, Seattle was a band town. Christopher moved north in 1993 to play
              guitar in a grunge band and ended up on bass in a metal band. Dangerous Meat is that 1990s Seattle origin:
              loud rooms, handmade graphics, and a recovered 1998 logo that still looks like it was sprayed on a club
              door.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              The 2017 CiViLX staff bio keeps the through-line: a self-taught musician who plays over 20 instruments,
              writes music and lyrics, and later built CiViLX as a producer. Dangerous Meat stays its own chapter — the
              band years, separate from the later electronic catalog.
            </p>
          </div>
        </div>
      </section>

      <section id="gaming" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="gaming-title">
        <Eyebrow index="03">Gaming empire</Eyebrow>
        <h2 id="gaming-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
          CPR Extreme, HotMods, CPRcade, and RealNetworks
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
          At its peak, CPR Extreme at cprextreme.com was the 3rd largest gaming news website in the world. Christopher
          built and ran the flagship gaming and web network, hosted CPRcade, and signed HotMods news as “ModMaster
          (CPRman).”
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <article className="plate overflow-hidden">
            <img src={extreme.file} alt={extreme.title} width={extreme.width} height={extreme.height} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h3 className="display text-3xl">CPR Extreme</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Archived from December 5, 1998, with gaming news, reviews, chat, radio, and CPRcade. The February 2, 1999
                staff page lists Christopher Riley, aka CPRman, as Editor in Chief / Prez. He covered Microsoft Meltdown
                99 and ran the CPR Extreme Beta Pool.
              </p>
            </div>
          </article>
          <article className="plate overflow-hidden">
            <img src={hotmods.file} alt={hotmods.title} width={hotmods.width} height={hotmods.height} className="h-48 w-full bg-black object-contain p-4" />
            <div className="p-5">
              <h3 className="display text-3xl">HotMods.com</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Game add-ons with a 1996–2001 copyright. The October 5, 2001 catalog covers Tribes, Half-Life, SubSpace,
                StarCraft, TAK, and racing packs. The resume says he produced over 10 popular add-ons still in use.
              </p>
            </div>
          </article>
          <article className="plate overflow-hidden">
            <img src={cade.file} alt={cade.title} width={cade.width} height={cade.height} className="h-48 w-full bg-black object-contain" />
            <div className="p-5">
              <h3 className="display text-3xl">CPRcade</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The multiplayer gaming interface he created and led: MiniTeXt chat, Server Finder, CPR Radio, and File
                Friend. The August 17, 2000 archive page says he released it to the public. He calls CPRcade his pride.
              </p>
            </div>
          </article>
        </div>
        <article className="plate mt-6 p-6 md:p-8">
          <p className="marker text-xl text-gold">Christopher’s account</p>
          <h3 className="display mt-2 text-4xl">Three day-long interviews at RealNetworks</h3>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            Christopher interviewed at RealNetworks in Seattle across three day-long interviews, under NDAs, before they
            launched RealArcade. Inside CPRcade he built inventions that still do not exist today — a free gaming
            community application with chat, server finding, streaming radio, and file tools living in one interface.
          </p>
        </article>
      </section>

      <ArtStrip names={stripSets.gaming} label="Gaming logos and banners" />

      <section id="ride" className="band" aria-labelledby="ride-title">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <Eyebrow index="04">Action sports & ride culture</Eyebrow>
          <h2 id="ride-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
            Freestyle, beaches, scooters, and a garage that never sat still
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Christopher is a 3-time regional freestyle champion jetskier. He hosted bi-monthly jetski wave-surfing
                beach events at Long Beach and Westport, Washington, then wrote, produced, directed, and released four
                SkiSurfing films that sold in 50+ countries.
              </p>
              <p>
                From 2001 to 2007 he built JetSkiNews.com to 20,000 pages of content, the personal-watercraft site his
                resume calls the world’s largest, and sold it for $60,000. He kept the forums, rankings, and advertising,
                negotiated the sale, and consulted for a year through the transition.
              </p>
              <p>
                For several years he ruled the local Seattle scooter scene as Scooter Bobomb, and he managed large
                Onewheel and electric-vehicle group rides around downtown Seattle. The garage and dock legacy is just as
                loud: 186 motorcycles, 4 Corvettes, 2 Porsches, and several big boats.
              </p>
            </div>
            <figure className="plate p-5">
              <img src={slash.file} alt={slash.title} width={slash.width} height={slash.height} className="h-auto w-full" />
              <figcaption className="mt-3 text-sm text-faint">Handmade Slash & Splash artwork from the classic graphics vault.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ArtStrip names={stripSets.ride} label="Ride and water artwork" />

      <section id="dj-era" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="dj-title">
        <Eyebrow index="05">Nightlife, retired</Eyebrow>
        <h2 id="dj-title" className="display mt-4 text-5xl md:text-7xl">
          Seattle nightlife DJ era
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
          For about ten years, Christopher worked as a Seattle nightlife club DJ. That run is now retired. It is a
          separate chapter from CiViLX, his EDM and drum-and-bass music project. The club years belong to Seattle
          nightlife rooms, late sets, and a city that taught him how a floor moves.
        </p>
      </section>
    </div>
  );
}
