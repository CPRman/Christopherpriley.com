import { artByFilename, type ClassicArt } from "../media";

export function Sticker({
  art,
  className = "",
  tilt = 0,
  float = false,
}: {
  art: ClassicArt;
  className?: string;
  tilt?: number;
  float?: boolean;
}) {
  return (
    <img
      src={art.file}
      alt={art.title}
      width={art.width}
      height={art.height}
      className={`sticker sticker-tape ${float ? "float-sticker" : ""} ${className}`}
      style={{ ["--tilt" as string]: `${tilt}deg`, transform: float ? undefined : `rotate(${tilt}deg)` }}
    />
  );
}

export function ArtStrip({ names, label }: { names: string[]; label: string }) {
  return (
    <div className="band" aria-label={label}>
      <div className="art-strip">
        {names.map((name) => {
          const art = artByFilename(name);
          return (
            <img
              key={art.file}
              src={art.file}
              alt={art.title}
              width={art.width}
              height={art.height}
              loading="lazy"
              decoding="async"
            />
          );
        })}
      </div>
    </div>
  );
}

export function StickerCluster({ names }: { names: string[] }) {
  return (
    <div className="pointer-events-none flex flex-wrap items-end justify-center gap-3 md:gap-4" aria-hidden="true">
      {names.map((name, index) => {
        const art = artByFilename(name);
        const tilt = ((index % 5) - 2) * 7;
        return <Sticker key={art.file} art={art} tilt={tilt} float={index % 2 === 0} className="max-h-16 md:max-h-20" />;
      })}
    </div>
  );
}

export const heroStickers = [
  "danger.gif",
  "cprlogo.gif",
  "main_logo.gif",
  "hotmods.gif",
  "cprcade.jpg",
  "cprgold.gif",
  "skull.gif",
  "cpr_ani.gif",
  "logo.jpg",
  "beach2.gif",
  "extreme2.gif",
  "cprx_ani.gif",
];

export const stripSets = {
  gaming: ["main_logo.gif", "cprx_ani.gif", "hotmods.gif", "cprcade.jpg", "cade_button.gif", "hotmods_banner.gif", "exhead9.jpg"],
  sitepix: ["cprlogo.gif", "cprgold.gif", "danger.gif", "cpr_ani.gif", "skull.gif", "beach2.gif", "cprmulti.gif", "cprlogo6.gif"],
  ride: ["logo.jpg", "beach2.gif", "bigwav.jpg", "windsurf2.jpg", "wind.jpg", "plane.jpg", "yf22.jpg", "yf23.jpg"],
};
