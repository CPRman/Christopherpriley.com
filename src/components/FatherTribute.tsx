import type { Playable } from "../content";
import { fineArt } from "../fineArt";
import { galleryStills } from "../media";
import { ArtPortal } from "./ArtPortal";
import { PlayGlyph } from "./ui";

const fatherStill = galleryStills.find((still) => still.file.includes("13-civilx-father"));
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
        </div>
      </div>
    </section>
  );
}
