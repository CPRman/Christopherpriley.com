import { useMemo, useState } from "react";
import {
  galleryFilters,
  galleryLedes,
  videos,
  type GalleryCategory,
  type GalleryVideo,
  type Playable,
} from "../content";
import { thumbUrl } from "../youtube";
import { Eyebrow, PlayGlyph } from "./ui";

const order: GalleryCategory[] = ["flying", "drone", "offroad", "coast", "rock", "music"];

export function Gallery({ onPlay }: { onPlay: (video: Playable) => void }) {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const groups = useMemo(
    () => order.filter((category) => filter === "all" || filter === category),
    [filter],
  );
  const count = filter === "all" ? videos.length : videos.filter((video) => video.category === filter).length;

  return (
    <section id="films-gallery" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28" aria-labelledby="gallery-title">
      <Eyebrow index="04">Picture</Eyebrow>
      <h2 id="gallery-title" className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl">
        Standout films, ready when you are.
      </h2>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
        Thumbnails only, until a film is chosen. Playback opens here. As of December 17, 2026, the @CPRman Videos tab
        held 436 uploads — 33:02:40, 47,131 views — and @civilxmusic held 139 videos, 9:38:02.
      </p>

      <div
        role="toolbar"
        aria-label="Filter the gallery"
        className="chip-row -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
      >
        {galleryFilters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm ${
                active
                  ? "border-gold/50 bg-gold/15 text-ivory"
                  : "border-white/15 text-muted hover:border-white/35 hover:text-ivory"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-faint" aria-live="polite">
        {count} {count === 1 ? "film" : "films"}
      </p>

      <div className="mt-8 space-y-12">
        {groups.map((category) => {
          const items = videos.filter((video) => video.category === category);
          const label = galleryFilters.find((item) => item.id === category)?.label ?? category;
          return (
            <div key={category}>
              <h3 className="font-serif text-3xl tracking-tight">{label}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{galleryLedes[category]}</p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((video) => (
                  <li key={video.id}>
                    <FilmCard video={video} onPlay={onPlay} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FilmCard({ video, onPlay }: { video: GalleryVideo; onPlay: (video: Playable) => void }) {
  const [failed, setFailed] = useState(false);
  const meta = [video.duration, video.year, video.badge].filter(Boolean).join(" · ");
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="plate group flex h-full w-full flex-col overflow-hidden text-left"
    >
      <span className="relative block aspect-video overflow-hidden bg-panel">
        {failed ? (
          <span className="flex h-full items-center justify-center px-6 text-center text-sm text-faint">
            Thumbnail unavailable
          </span>
        ) : (
          <img
            src={thumbUrl(video.id)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-obsidian/75 text-ivory ring-1 ring-white/40">
            <PlayGlyph />
          </span>
        </span>
        {video.badge ? (
          <span className="absolute top-3 left-3 rounded-full bg-obsidian/80 px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-gold">
            {video.badge}
          </span>
        ) : null}
      </span>
      <span className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">{video.channel}</span>
        <span className="font-serif text-lg leading-snug">{video.title}</span>
        {meta ? <span className="mt-auto text-sm text-faint">{meta}</span> : null}
        {video.note ? <span className="text-sm leading-relaxed text-muted">{video.note}</span> : null}
      </span>
    </button>
  );
}
