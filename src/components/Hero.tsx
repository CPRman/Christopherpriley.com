import { channels } from "../content";
import { videoLoops } from "../media";
import { heroStickers, Sticker } from "./ArtBits";
import { LoopVideo } from "./LoopVideo";
import { Marquee } from "./Marquee";
import { artByFilename } from "../media";

const ticker = [
  "35+ YEARS BUILDING",
  "260+ WEBSITES",
  "CPR EXTREME",
  "CPRCADE",
  "HOTMODS",
  "JETSKINEWS",
  "SKISURFING",
  "DANGEROUS MEAT",
  "CIVILX",
  "CAPTAIN CHRISTOPHER",
  "DRONE LIFE",
  "GEM STONE WOOD",
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <LoopVideo
          src={videoLoops.hero.file}
          poster={videoLoops.hero.poster}
          title={videoLoops.hero.title}
          className="h-full w-full object-cover"
        />
        <div className="cinema-vignette absolute inset-0" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-8 pt-28 md:px-8 md:pb-12">
        <div className="pointer-events-none absolute inset-x-0 top-24 hidden justify-between px-6 md:flex">
          {heroStickers.slice(0, 6).map((name, index) => (
            <Sticker
              key={name}
              art={artByFilename(name)}
              tilt={(index - 2) * 8}
              float
              className="max-h-20 lg:max-h-24"
            />
          ))}
        </div>

        <p className="marker text-xl text-gold md:text-2xl">Seattle · originally Cupertino · living biography</p>
        <h1 className="hero-copy display mt-3 max-w-5xl text-[clamp(4.2rem,16vw,10.5rem)] text-ivory">
          Christopher
          <span className="block text-hot">Riley</span>
        </h1>
        <p className="hero-copy mt-5 max-w-2xl text-lg font-light leading-relaxed text-ivory md:text-xl">
          Software, multiplayer gaming, action sports, handmade web art, CiViLX, aviation, drones, and Pacific Northwest
          jade — plastered across a lifetime of building big graphical worlds.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#story"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-hot px-6 text-sm font-semibold text-ivory"
          >
            Enter the biography
          </a>
          <a
            href={channels.cprman}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold/50 px-5 text-sm font-medium"
          >
            YouTube @CPRman
          </a>
          <a
            href={channels.civilx}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-cyan/40 px-5 text-sm font-medium"
          >
            YouTube @civilxmusic
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 md:hidden">
          {heroStickers.slice(0, 6).map((name, index) => (
            <Sticker key={name} art={artByFilename(name)} tilt={(index - 2) * 6} className="max-h-14" />
          ))}
        </div>
      </div>

      <Marquee items={ticker} />
      <Marquee items={[...ticker].reverse()} reverse />
    </section>
  );
}
