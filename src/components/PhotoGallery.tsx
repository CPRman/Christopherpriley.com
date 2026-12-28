import { useMemo, useState } from "react";
import { fineArt } from "../fineArt";
import { galleryStills, type GalleryCategory } from "../media";
import { ArtPortal } from "./ArtPortal";
import { Lightbox } from "./Lightbox";
import { Eyebrow } from "./ui";

const filters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "aviation", label: "Aviation" },
  { id: "drone", label: "Drone" },
  { id: "civilx", label: "CiViLX" },
  { id: "jade", label: "Jade" },
  { id: "offroad", label: "Off-Road" },
  { id: "father", label: "Father" },
  { id: "ride", label: "Scooter & Onewheel" },
];

export function PhotoGallery() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [index, setIndex] = useState<number | null>(null);
  const shown = useMemo(
    () => (filter === "all" ? galleryStills : galleryStills.filter((still) => still.category === filter)),
    [filter],
  );

  return (
    <section id="gallery" className="world-stage relative isolate overflow-hidden" aria-labelledby="gallery-title">
      <ArtPortal art={fineArt["pacific-wave-seattle"]} tone="overlay" intensity="veil" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Eyebrow index="07">Photography & film stills</Eyebrow>
      <h2 id="gallery-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
        High-res lightbox gallery
      </h2>
      <p className="copy-scrim mt-4 max-w-2xl p-4 text-lg leading-relaxed text-muted">
        Twenty-four stills across Aviation, Drone, CiViLX, Jade, Off-Road, Scooter & Onewheel, and a few photos of
        Christopher’s father, including rare photos recovered from his Facebook archive. Tap to zoom. Use Esc or
        arrow keys, or tap Close on a phone. The matching High-Res Photography Showcase, 117 curated photos at native
        4K60, is queued for @CPRman YouTube.{" "}
        <a href="#photography-showcase" className="text-cyan underline decoration-cyan/30 underline-offset-4">
          Open the showcase
        </a>
        .
      </p>
      <div role="toolbar" aria-label="Filter stills" className="mt-8 flex flex-wrap gap-2">
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(item.id);
                setIndex(null);
              }}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm ${
                active ? "border-hot/60 bg-hot/20 text-ivory" : "border-white/15 text-muted hover:text-ivory"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-faint" aria-live="polite">
        {shown.length} {shown.length === 1 ? "still" : "stills"}
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((still, stillIndex) => (
          <li key={still.file}>
            <button
              type="button"
              onClick={() => setIndex(stillIndex)}
              className="plate iridescent-frame group block w-full overflow-hidden text-left"
            >
              <img
                src={still.file}
                alt={still.title}
                width={still.width}
                height={still.height}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full bg-void/70 object-contain motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
              />
              <span className="block p-4">
                <span className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">{still.category}</span>
                <span className="mt-1 block font-medium">{still.title}</span>
                <span className="mt-1 block text-sm text-muted">{still.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox
        items={shown.map((still) => ({
          src: still.file,
          alt: still.title,
          caption: still.caption,
          width: still.width,
          height: still.height,
        }))}
        index={index}
        onClose={() => setIndex(null)}
        onIndex={setIndex}
      />
      </div>
    </section>
  );
}
