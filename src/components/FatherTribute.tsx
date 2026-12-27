import type { Playable } from "../content";
import { fineArt } from "../fineArt";
import { galleryStills } from "../media";
import { ArtPortal } from "./ArtPortal";
import { PlayGlyph } from "./ui";

const fatherStill = galleryStills.find((still) => still.file.includes("13-civilx-father"));
const fatherPhotos = galleryStills.filter((still) => still.category === "father");
const fatherVideo: Playable = {
  id: "OD60oG3KNlA",
  title: "CiViLX - Father [Official Music Video]",
};

export function FatherTribute({ onPlay }: { onPlay: (video: Playable) => void }) {
  return (
    <section id="father" className="relative overflow-hidden" aria-labelledby="father-title">
      {fatherStill ? (
        <img
          src={fatherStill.file}
          alt=""
          width={fatherStill.width}
          height={fatherStill.height}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
      ) : null}
      <ArtPortal art={fineArt["pnw-tapestry"]} tone="soft-light" intensity="veil" />
      <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
      <div className="relative mx-auto max-w-5xl px-4 py-20 text-center md:px-8 md:py-28">
        <div className="copy-scrim mx-auto max-w-3xl p-6 md:p-8">
        <p className="marker text-2xl text-gold">A tribute</p>
        <h2 id="father-title" className="display mt-3 text-5xl md:text-8xl">
          For his father
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Christopher’s late father was a huge influence, and he was deeply proud of Christopher’s accomplishments. This
          chapter stays quiet on purpose. The work, the flying, the music, and the long Seattle years were watched by
          someone who believed in him.
        </p>
        <button
          type="button"
          onClick={() => onPlay(fatherVideo)}
          className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-gold/50 bg-void/60 px-6 text-sm font-medium"
        >
          <PlayGlyph />
          Play “Father” — CiViLX tribute
        </button>
        {fatherPhotos.length ? (
          <figure className="mt-10">
            <ul className="grid gap-4 sm:grid-cols-3">
              {fatherPhotos.map((photo, photoIndex) => (
                <li
                  key={photo.file}
                  className={`polaroid-card iridescent-frame bg-void/70 p-3 ${photoIndex === 1 ? "sm:translate-y-3" : ""}`}
                >
                  <img
                    src={photo.file}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="chromatic-frame aspect-[4/3] w-full rounded-lg object-contain"
                  />
                  <p className="mt-3 font-serif text-lg leading-snug text-ivory">{photo.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{photo.caption}</p>
                </li>
              ))}
            </ul>
            <figcaption className="mt-6 text-sm leading-relaxed text-faint">
              Photos of his father, recovered from Christopher’s Facebook archive.
            </figcaption>
          </figure>
        ) : null}
        </div>
      </div>
    </section>
  );
}
