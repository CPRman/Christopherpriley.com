import { civilxArchives, gamingArchives, hotmodGroups, hotmodsCatalogArchives, jsnUserGrowth } from "../archive";
import {
  channels,
  companyArchives,
  cprcadeArchives,
  cprcadeFeatures,
  dvds,
  filmArchives,
  playlists,
  storyTracks,
  trickNames,
  videoPlaces,
  type Playable,
} from "../content";
import { fineArt } from "../fineArt";
import { ArtPortal } from "./ArtPortal";
import { DigDeeper } from "./DigDeeper";
import { ArchiveList, Eyebrow, PlayGlyph, Quote } from "./ui";

export function Works({ onPlay }: { onPlay: (video: Playable) => void }) {
  return (
    <div id="works">
      <section className="band" id="cprextreme" aria-labelledby="cprextreme-title">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Eyebrow index="03">Signature works</Eyebrow>
          <p className="mt-4 text-[0.72rem] uppercase tracking-[0.24em] text-gold">Late 1990s · gaming news website</p>
          <h2 id="cprextreme-title" className="display mt-3 max-w-3xl text-5xl md:text-7xl">
            CPR Extreme
          </h2>
          <p className="mt-2 text-sm text-cyan">cprextreme.com</p>
          <img
            src="/media/murals/cpr-extreme.webp"
            alt="Chrome wildstyle mural for CPR Extreme, the late-1990s gaming news website"
            width={1600}
            height={900}
            className="mt-6 w-full rounded-2xl border border-white/15 object-cover"
          />
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            Christopher built and ran CPR Extreme as a late-1990s gaming news website. The site is archived from December
            5, 1998, with gaming news, reviews, chat, and radio. The February 2, 1999 staff page lists him as Editor in
            Chief / Prez. CPRcade is a separate 2000–2002 multiplayer gaming app and keeps its own chapter below.
          </p>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">1999</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">Microsoft Meltdown 99</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                His recap, signed “Christopher Riley (CPRman),” covers three days downtown Seattle where software and
                hardware developers gathered. DirectX is the main focus. He writes that he went to Matrox’s hotel room
                for a private showing of the G400.
              </p>
            </article>
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">1998–1999</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">Beta Pool</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                “When only the best gaming testers will do...” CPRman posts from 1998 cover a DiGiDeck beta weekend and
                help with Multitude’s FireTeam beta. Testers worked under an NDA with CPR International.
              </p>
            </article>
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">2001–2002</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">Asheron’s Call & The Agency</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                cprac.com is “CPRmans Asherons Call Site,” with his AC Map 1.3 and macro scripts. The Agency clan page
                records 120 people on February 28, 2002. He ran one of the game’s larger allegiances. Nearby 1990s work
                included VRML worlds at cprinternational.com/vrml/.
              </p>
            </article>
          </div>
          <ArchiveList links={gamingArchives} />
        </div>
      </section>

      <section className="band" id="cprcade" aria-labelledby="cprcade-title">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-gold">2000–2002 · multiplayer gaming app</p>
          <h2 id="cprcade-title" className="display mt-3 max-w-3xl text-5xl md:text-7xl">
            CPRcade
          </h2>
          <img
            src="/media/murals/cprcade.webp"
            alt="Chrome wildstyle mural for CPRcade, the 2000–2002 multiplayer gaming app"
            width={1600}
            height={900}
            className="mt-6 w-full rounded-2xl border border-white/15 object-cover"
          />
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            Christopher created CPRcade and led the development team. It is the 2000–2002 multiplayer gaming app he is
            proud of: chat, a server finder, a streaming MP3 radio, and drag-and-drop file email, released free in 2000.
            He interviewed at RealNetworks in Seattle across three day-long interviews under NDAs before they launched
            RealArcade. HotMods.com, signed “ModMaster (CPRman),” carried the add-on packs as a neighboring gaming
            project.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cprcadeFeatures.map((feature, index) => (
              <article key={feature.name} className="plate p-5">
                <p className="font-serif text-sm italic text-gold">0{index + 1}</p>
                <h3 className="mt-2 font-serif text-2xl tracking-tight">{feature.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>
              </article>
            ))}
            <article className="plate p-5">
              <p className="font-serif text-sm italic text-gold">Free</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">By August 17, 2000</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The archive page from that day says he released CPRcade to the public, removed the password from the
                download, and that work and support had stopped. Other menu names on the site: Always Free, Game Arcade,
                Net Tools, Game Extras.
              </p>
            </article>
          </div>

          <div className="mt-10">
            <Quote
              quote="We're working hard to bring you a FREE gaming community application. On a long trek to bring gamers better times and more fun gaming in general, it was only natural to progress to the point where we absolutly had to make our own gaming interface. With a very strong backing in the community, we've set out to once again turn the gaming world on it's ear."
              source="August 17, 2000, “CPRcade - Come have some fun!” Spelling as archived. Footer: Copyright © 1998, CprInternational.Com."
            />
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
            The radio, in the archive’s words: “CPRadio is an exceptional internet streaming mp3 radio station that's
            accessable via a pull-down menu's within CPRcade.” An installer, CPRsetup.exe, was archived between 2000 and
            2002. On June 4, 2002 a relaunch page opens, “It's here. After years of development and testing. The answer
            to all your gaming needs.”
          </p>

          <details className="mt-6 max-w-3xl rounded-2xl border border-white/10 px-5 py-4">
            <summary className="text-sm font-medium text-gold">August 17, 2000 release note, as archived</summary>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              “OK, we recently lost ran out of funding for this project, so I've chosen to release it to the public.
              There will be no more work done and no support offered. Maybe something will turn it around in the near
              future, we can only hope... Anyway, here's the link to the file, the password has been removed so enjoy.”
            </p>
          </details>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-faint">
            The 2020 resume, as written: “Created and lead the development team in the creation of the first multiplayer
            gaming interface ever named ‘CPRcade.’” 2002 cprcade.com snapshots are framesets loading cprextreme.com and
            later cprin.com. Snapshots from 2004–2006 are unrelated parked pages.
          </p>
          <ArchiveList links={cprcadeArchives} />

          <div id="hotmods" className="mt-16 border-t border-white/10 pt-12">
            <h3 className="font-serif text-3xl tracking-tight md:text-4xl">HotMods.com</h3>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">
              October 5, 2001: “HotMods - Gaming Addons and Modifications.” News posts are signed “ModMaster (CPRman).”
              The resume says he produced over 10 popular game add-ons that are still in use today. The add-ons page
              that day itemizes the catalog below. Later pages add Plasma Pack III for Continuum and a Grand Prix
              Legends tribute.
            </p>
            <div className="mt-8">
              <Quote
                quote="Welcome to the Internet's Fastest Growing Gaming Company HotMods.Com. We are dedicated to the gamers and thier quest to get that ultimate rush..."
                source="October 5, 2001. Spelling as archived. Copyright © 1996-2001 by CPR International.Com. Earliest capture: April 22, 2001."
              />
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {hotmodGroups.map((group) => (
                <article key={group.game} className="plate p-5">
                  <h4 className="font-serif text-2xl tracking-tight">{group.game}</h4>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
              “HotMods.Com is an affiliate of the CPR International Gaming Network. Site Design and Maintenance By: CPR
              International.” Sections on the page: Modifications & Alterations, Addons & Extension Packs, Forums &
              Message Boards, Links/Utilities/Tools/Editors, Newsletter.
            </p>
            <ArchiveList links={hotmodsCatalogArchives} />
          </div>
        </div>
      </section>

      <section id="films" className="world-stage relative isolate overflow-hidden" aria-labelledby="films-title">
        <ArtPortal art={fineArt["pacific-wave-seattle"]} tone="soft-light" intensity="veil" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 id="films-title" className="display max-w-3xl text-5xl md:text-7xl">
          JetSkiNews.com & the four SkiSurfing DVDs
        </h2>
        <p className="copy-scrim mt-5 max-w-2xl p-5 text-pretty text-lg leading-relaxed text-muted">
          From 2001 to 2007 he built JetSkiNews.com into a busy personal-watercraft community, then later sold the site.
          He kept the forums, the rankings, and the advertising, negotiated the sale, and consulted for a year. He hosted
          bi-monthly jetski wave-surfing beach events at Long Beach and Westport, Washington. From 2003 to 2008 he wrote,
          produced, directed, and released four SkiSurfing films. The shop also sold freestyle and racing accessories and
          apparel beside those DVDs.
        </p>
        <details className="dig-deeper mt-6 max-w-2xl">
          <summary>
            <span className="dig-kicker">Unlock the story</span>
            <span>JetSkiNews figures and competition notes</span>
          </summary>
          <div className="dig-body">
            For early client Robert Sand he built the business plan, brand, website jetskimechanic.com, and tagline
            “Because no one remembers second place.” When the top PWC news site twice refused ad space, he launched
            JetSkiNews.com himself. Recovered notes put the site at 20,000 pages of content. That figure is Christopher’s
            own. He has also described a 3-time regional freestyle championship run.
            After a broken leg in backflip practice, he moved from riding to administration: PNW PWC racing, PWC liaison
            on the Washington State Boating Safety Council, and rider-rights work with the American Watercraft
            Association. The four films later traveled widely.
          </div>
        </details>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-faint">
          The 20,000 pages are Christopher’s own figure. Archived homepages independently show
          registered users growing from 724 in February 2004 to 13,115 in October 2007. The resume records #1 Google
          rankings for categories including “jet ski video” and “jet ski DVD.” The store ran on osCommerce.
          SkiSurfing.com is archived from June 5, 2002, described as a PWCToday partner, with meta credits to CPR
          International.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <p className="border-b border-white/10 px-4 py-3 text-[0.72rem] uppercase tracking-[0.2em] text-gold">
            Total JSN Users, from archived homepages
          </p>
          <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
            {jsnUserGrowth.map((row) => (
              <div key={row.date} className="border-white/10 px-4 py-4 sm:border-r sm:last:border-r-0">
                <dt className="font-serif text-2xl tracking-tight">{row.users}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted">{row.date}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8">
          <Quote
            quote="In the white-wash between Jetskiing and Surfing...there's SkiSurfing.Com."
            source="Slogan. Tagline: “SkiSurfing.Com - JetSki Surfing - The New Age of Surfing is Powered!”"
          />
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {dvds.map((dvd) => (
            <article key={dvd.href} className="plate overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-gold via-gold/30 to-transparent" />
              <div className="p-5 md:p-6">
                <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">DVD {dvd.n}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug tracking-tight text-balance">{dvd.title}</h3>
                {dvd.added ? (
                  <p className="mt-2 text-sm text-cyan">Date added in the catalog: {dvd.added}</p>
                ) : null}
                {dvd.description ? (
                  <p className="mt-4 text-sm leading-relaxed text-muted">{dvd.description}</p>
                ) : null}
                {dvd.note ? <p className="mt-4 text-sm leading-relaxed text-faint">{dvd.note}</p> : null}
                <a
                  href={dvd.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
                >
                  Wayback Machine product page
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-faint">
          On the June 15, 2006 and November 5, 2006 catalog snapshots, these four are the top four bestsellers, in a
          “DVD - Video (4)” category. The June 15 storefront says “Global shipping for DVDs!”
        </p>

        <div className="mt-10">
          <Quote
            quote="SkiSurfing is the natural progression of surfing into the 21st century. It's faster, more aggressive, and the high is 10x dropping in on a face of a wave 'paddle-powered'... Live it, Love it, SkiSurf it!"
            source="About page, April 17, 2003. “Located in Seattle Washington U.S.A.”"
          />
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <article className="plate p-5 md:p-6">
            <h3 className="font-serif text-2xl">Christopher Riley (CPRman)</h3>
            <p className="mt-1 text-sm text-cyan">Seattle Washington · rider profile, 2002–2009</p>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="text-faint">PWC</dt>
                <dd>’98 Yamaha SuperJet FreeStyle setup · 5 years of experience on the 2005 profile</dd>
              </div>
              <div>
                <dt className="text-faint">Favorite places</dt>
                <dd>Snohomish River, Magnuson Park</dd>
              </div>
              <div>
                <dt className="text-faint">Favorite tricks</dt>
                <dd>Subs, Alternative Riding Styles, Hard Carving</dd>
              </div>
              <div>
                <dt className="text-faint">The skis</dt>
                <dd>“Arial” Kawasaki JetSki 750 SX and “Springer” Yamaha WaveRunner SuperJet 1998</dd>
              </div>
              <div>
                <dt className="text-faint">Competition</dt>
                <dd>
                  September 24, 2004: “I’ve personally been learning freestyle, and competing in region #3.” Sponsors
                  named that day include Jet Pilot, Hydro-Turf, JetSkiNews, and JetSkiMechanic.
                </dd>
              </div>
            </dl>
          </article>
          <article className="plate p-5 md:p-6">
            <h3 className="font-serif text-2xl">Video archives, May 16, 2003</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Windows Media clips named on the page. The archived files are on the Wayback capture, not replayed here.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {videoPlaces.map((place) => (
                <li key={place} className="rounded-full border border-white/15 px-3 py-1 text-xs text-muted">
                  {place}
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-2">
              {trickNames.map((trick) => (
                <li key={trick} className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold">
                  {trick}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <ArchiveList links={filmArchives} />
        </div>
      </section>

      <section className="world-stage relative isolate overflow-hidden" id="civilx" aria-labelledby="civilx-title">
        <ArtPortal art={fineArt["soundwave-chaos"]} tone="overlay" intensity="veil" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 id="civilx-title" className="display max-w-3xl text-5xl md:text-7xl">
            CiViLX
          </h2>
          <p className="copy-scrim mt-5 max-w-2xl p-5 text-pretty text-lg leading-relaxed text-muted">
            Seattle EDM and drum & bass. About 130 published tracks, distributed through Symphonic, on Spotify, Apple
            Music, Bandcamp, ReverbNation, and Mixcloud. This CiViLX chapter is separate from his retired ~10-year
            Seattle nightlife club DJ run. The public story runs from “The Hack” in 2013 through the 2026 remakes.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-faint">
            As of {`December 17, 2026`}, @civilxmusic held 139 videos on its Videos tab, totaling 9:38:02. Three live
            streams went up on April 17, 2020. civilxmusic.com is archived from January 10, 2015.
          </p>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Origin</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">From Seattle bands to CiViLX</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The 2017 staff bio says he moved to Seattle in 1993 to be a guitarist in a grunge band and ended up
                playing bass for a metal band. The recovered 1997 Dangerous Meat page lists Christopher Riley aka CPRman
                on bass. He plays most instruments and sings, with guitar as his favorite, and composed the 12-track
                electronic rock opera The System. “I Made This,” January 2011, is the first true electronica album page:
                11 tracks.
              </p>
            </article>
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">2016–2020</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">CiViLX Radio</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A 3-hour weekly EDM radio show. Mixcloud holds London Pirate Radio dates from 2016, Saturday-night
                archives from 2017, and a 10th-anniversary vinyl drum-and-bass mix uploaded April 20, 2020.
              </p>
            </article>
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">2015–2019</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">ElectroGoGo Night</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                “CiViL X presents ELECTRO GO GO!” Nights at Darrell’s Tavern and Club Contour in 2015–2016, then a 2019
                revival at Substation streamed to CiViLX Radio.
              </p>
            </article>
            <article className="plate p-5 md:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">2017</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">Virtual Raver</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                An online concert venue synced to a live shoutcast feed so everyone hears and sees the same show at the
                same time. The recovered page supports 100 simultaneous connections.
              </p>
            </article>
          </div>
          <ArchiveList links={civilxArchives} />
          <p className="mt-6">
            <a
              href={channels.civilx}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-cyan/40 px-5 text-sm font-medium hover:bg-cyan/10"
            >
              <span className="text-cyan">YouTube</span>
              <span className="ml-2">@civilxmusic</span>
            </a>
          </p>

          <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {storyTracks.map((track) => (
              <li key={track.id} className="flex items-center gap-4 py-4">
                <button
                  type="button"
                  onClick={() => onPlay(track)}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold/10"
                  aria-label={`Play ${track.title}`}
                >
                  <PlayGlyph />
                </button>
                <div className="min-w-0">
                  <p className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">{track.kicker}</p>
                  <p className="font-serif text-lg leading-snug md:text-xl">{track.title}</p>
                  <p className="text-sm text-faint">
                    {track.channel}
                    {track.duration ? ` · ${track.duration}` : ""}
                    {track.badge ? ` · ${track.badge}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-12 font-serif text-2xl">Playlists on @civilxmusic</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {playlists.map((playlist) => (
              <li key={playlist} className="rounded-full border border-white/15 px-3 py-2 text-sm text-muted">
                {playlist}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="world-stage relative isolate overflow-hidden">
        <ArtPortal art={fineArt["uv-crystal-cathedral"]} tone="screen" intensity="lush" />
        <div className="relative mx-auto grid max-w-6xl gap-4 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
        <article id="stones" className="plate copy-scrim p-6 md:p-8" aria-labelledby="stones-title">
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-gold">Gem Stone Wood</p>
          <h2 id="stones-title" className="mt-3 font-serif text-4xl leading-tight tracking-tight">
            Jade, quartz, and the cut of the stone.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            A mineral business selling local minerals and jade. After geology at the University of Washington online, he
            never looked back. He prospects local Washington minerals with his Jeep and dirt bikes, cuts and polishes his
            own stones, and runs large Facebook mineral and jade groups. The films take in Washington material and also
            Canadian jade, Wyoming jade, and ultraviolet calcite.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            An ultraviolet mineral he calls Pixie Dust Quartz. A short by that name was uploaded June 3, 2026, and as of
            October 2026 it is described as a new discovery.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-faint">
            The GemStoneWood playlist holds 119 films, about 309 minutes. Counted as a category, the rockhounding
            catalog is 102 videos (about 310 minutes) and 36 shorts. The @CPRman Shorts tab, December 17, 2026: 63
            shorts, 1:22:56, dominated by jade, rock, and lapidary.
          </p>
          <DigDeeper label="Jade, lapidary, and named stones">
            <ul className="space-y-2 text-sm leading-relaxed">
              <li>Washington jade field hunting sits with the Gem Stone Wood years. Sensitive mineral locations stay unpublished.</li>
              <li>In the shop he cuts slabs on a wet saw, including rhodonite and jade, then polishes the stones himself.</li>
              <li>Northwest JadeFest is part of the public jade circuit, beside the field trips and teaching films.</li>
              <li>Pixie Dust UV Quartz is his name for an ultraviolet quartz. A short by that name was uploaded June 3, 2026.</li>
              <li>Moonglow Calcite is a trade or descriptive name, not a formal mineralogical classification.</li>
              <li>Chapter 7 of the career reel, Rockhound, is mastered at native 4K60 and scored to CiViLX Fusion through Carbon.</li>
            </ul>
          </DigDeeper>
          <a href="#gallery" className="mt-6 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4">
            Open the stone films
          </a>
        </article>

        <article id="echoes" className="plate flex flex-col p-6 md:p-8" aria-labelledby="echoes-title">
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-gold">2026 · discontinued December 2026</p>
          <h2 id="echoes-title" className="mt-3 font-serif text-4xl leading-tight tracking-tight">
            ECHOES
          </h2>
          <p className="mt-2 font-serif text-lg italic text-gold/90">
            Extreme Climb and Hill Offroad Endurance Simulator
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            A 1975-era Southern California and Baja desert off-road racing game. Cinematic trailers have been produced.
            They are not on YouTube yet. Chapter 8 of the career reel, CiViLX 2026, ECHOES & The Seattle Finale, is
            mastered at native 4K60 and closes on those cinematics, then a Seattle aerial.
          </p>
          <a href="#reel" className="mt-auto inline-flex min-h-11 items-center pt-6 text-sm text-cyan underline decoration-cyan/30 underline-offset-4">
            See the completed reel
          </a>
        </article>

        <article id="archives" className="plate p-6 md:col-span-2 md:p-8">
          <h3 className="font-serif text-2xl">Company record</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            Christopher Computing, CPR International, and Seattle Software Manufacturing Operations, owner and operator
            from May 1993, after the move from Cupertino on May 15, 1993. The downtown Seattle IT office sat on the 29th
            floor of 1000 2nd Ave. He later put that practice on hold and closed the IT business. The 2020 resume
            credits 260+ commercial and end-user websites, portals, and web communities, and lists him as co-founder and developer of Biziful
            Business Development. The 2019 resume traces the same practice from CPR International to Christopher
            Computing to Seattle Software Manufacturing Ops. CPR International is archived from May 30, 1997, including
            two 1998 resume captures. CPR Extreme is archived from December 5, 1998. Christopher Computing’s recovered
            homepage says the firm was founded in 1993. SEASMO’s April 7, 2019 about page says it was founded in 2018.
            The February 10, 2015 Biziful homepage does not name him; the co-founder credit is from the resumes.
          </p>
          <ArchiveList links={companyArchives} />
        </article>
        </div>
      </section>
    </div>
  );
}
