import { careerReelMaster, photographyShowcase } from "../ch03Master";
import { shortWatchUrl } from "../youtube";
import { SprayUnderline } from "./ZineMarks";
import { YoutubeEmbed } from "./YoutubeEmbed";

const films = [
  {
    id: careerReelMaster.youtubeId,
    title: careerReelMaster.youtubeTitle,
    kicker: "Career reel · about 1 hour · 8 chapters · 4K60",
    heading: careerReelMaster.title,
    caption:
      "An hour of footage from the SkiSurfing years through flying, drones, trails, and stone, scored to CiViLX music.",
  },
  {
    id: photographyShowcase.youtubeId,
    title: photographyShowcase.youtubeTitle,
    kicker: `Photography showcase · ${photographyShowcase.photoCount} photos · ${photographyShowcase.runtime} · 4K60`,
    heading: photographyShowcase.title,
    caption: "A short film of photographs from the same years: water, flight, trails, and the stones.",
  },
] as const;

export function FeaturedFilms() {
  return (
    <section
      id="featured-films"
      className="relative mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14"
      aria-labelledby="featured-films-title"
    >
      <div className="hud-frame relative overflow-hidden rounded-3xl border border-gold/30 bg-panel/80 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:p-10">
        <p className="marker text-xl text-gold md:text-2xl">On @CPRman · native 4K60</p>
        <h2 id="featured-films-title" className="display mt-2 text-5xl leading-[0.95] text-ivory md:text-7xl">
          Career reel
          <span className="block text-3xl text-hot md:text-5xl">& photography showcase</span>
        </h2>
        <SprayUnderline className="mt-2" />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Two films from the same stretch of looking back while still building. Watch them here, or open them on
          YouTube.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {films.map((film) => (
            <article key={film.id} className="plate overflow-hidden">
              <YoutubeEmbed id={film.id} title={film.title} />
              <div className="p-5 md:p-6">
                <p className="inline-flex rounded-full border border-jade/40 bg-jade/10 px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-jade">
                  {film.kicker}
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight">{film.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{film.caption}</p>
                <a
                  href={shortWatchUrl(film.id)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
                >
                  Open on YouTube
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
