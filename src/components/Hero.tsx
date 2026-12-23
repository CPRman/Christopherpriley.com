import { channels } from "../content";
import { videoLoops } from "../media";
import { murals } from "../murals";
import { LoopVideo } from "./LoopVideo";
import { Marquee } from "./Marquee";

const ticker = [
  "BUILDING THINGS",
  "MUSIC",
  "MACHINES",
  "MINERALS",
  "PACIFIC NORTHWEST",
  "CIVILX",
  "CAPTAIN CHRISTOPHER",
  "GEM STONE WOOD",
  "BASES",
  "SKISURFING",
  "ELIVANNA",
  "ONE LIFE, MANY WORLDS",
];

export function Hero() {
  return (
    <section id="top" className="hero-stage relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <LoopVideo
          src={videoLoops.hero.file}
          poster={videoLoops.hero.poster}
          title={videoLoops.hero.title}
          className="h-full w-full object-cover"
        />
        <div className="cinema-vignette absolute inset-0" />
        <div className="uv-quartz absolute inset-0" />
      </div>

      <div className="hero-wheatpaste pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <img src={murals.civilx.file} alt="" className="paste paste-a" />
        <img src={murals["captain-christopher"].file} alt="" className="paste paste-b" />
        <img src={murals["gem-stone-wood"].file} alt="" className="paste paste-c" />
        <img src={murals.bases.file} alt="" className="paste paste-d" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-10 pt-28 md:px-8 md:pb-14">
        <div className="hud-frame max-w-3xl p-5 md:p-8">
          <p className="marker text-xl text-gold md:text-2xl">Pacific Northwest · originally Cupertino · still building</p>
          <h1 className="hero-copy display mt-3 text-[clamp(3.6rem,14vw,8.8rem)] text-ivory">
            Christopher
            <span className="block text-hot">Riley</span>
          </h1>
          <p className="hero-copy mt-5 max-w-2xl text-lg font-light leading-relaxed text-ivory md:text-xl">
            A builder who likes machines on land, water, and air, a musician, a rockhound, and a lifelong maker of
            websites, games, and films. The louder details wait behind the cards.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#story"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-hot px-6 text-sm font-semibold text-ivory"
            >
              Walk the wall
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
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
          <img src={murals.civilx.file} alt={murals.civilx.alt} className="rounded-xl border border-white/20" />
          <img src={murals["captain-christopher"].file} alt={murals["captain-christopher"].alt} className="rounded-xl border border-white/20" />
        </div>
      </div>

      <div className="kinetic-ribbon">
        <Marquee items={ticker} />
      </div>
      <div className="kinetic-ribbon reverse-ribbon">
        <Marquee items={[...ticker].reverse()} reverse />
      </div>
    </section>
  );
}
