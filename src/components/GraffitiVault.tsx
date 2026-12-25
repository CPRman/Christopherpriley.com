import { useMemo, useState } from "react";
import { fineArt } from "../fineArt";
import { classicArt } from "../media";
import { ArtPortal } from "./ArtPortal";
import { Lightbox } from "./Lightbox";
import { Eyebrow } from "./ui";

type VaultFilter = "all" | "animated" | "sitepix" | "graphics";

const filters: { id: VaultFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "animated", label: "Animated GIFs" },
  { id: "sitepix", label: "1998 SitePix" },
  { id: "graphics", label: "2003 Graphics" },
];

export function GraffitiVault() {
  const [filter, setFilter] = useState<VaultFilter>("all");
  const [index, setIndex] = useState<number | null>(null);
  const shown = useMemo(() => {
    if (filter === "animated") return classicArt.filter((art) => art.animated);
    if (filter === "sitepix") return classicArt.filter((art) => art.era === "sitepix");
    if (filter === "graphics") return classicArt.filter((art) => art.era === "graphics");
    return classicArt;
  }, [filter]);

  return (
    <section id="vault" className="band spray world-stage relative isolate overflow-hidden" aria-labelledby="vault-title">
      <ArtPortal art={fineArt["pnw-tapestry"]} tone="soft-light" intensity="veil" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Eyebrow index="08">1998–2003 Originals Vault</Eyebrow>
        <h2 id="vault-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
          1998–2003 Originals Vault
        </h2>
        <p className="copy-scrim mt-4 max-w-3xl p-4 text-lg leading-relaxed text-muted">
          The authentic recovered logos, banners, and animated GIFs live here in a framed vault. The main page leads with
          the chrome murals. Tap any original to inspect it.
        </p>
        <div role="toolbar" aria-label="Filter the vault" className="mt-8 flex flex-wrap gap-2">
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
                  active ? "border-lime/60 bg-lime/15 text-ivory" : "border-white/15 text-muted hover:text-ivory"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-faint" aria-live="polite">
          {shown.length} {shown.length === 1 ? "piece" : "pieces"}
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {shown.map((art, artIndex) => (
            <li key={art.file}>
              <button
                type="button"
                onClick={() => setIndex(artIndex)}
                className="vault-tile plate iridescent-frame flex h-full w-full flex-col items-center justify-center gap-3 p-3 text-left"
              >
                <img
                  src={art.file}
                  alt={art.title}
                  width={art.width}
                  height={art.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="w-full text-xs leading-snug text-muted">{art.title}</span>
                {art.animated ? <span className="text-[0.65rem] uppercase tracking-[0.16em] text-cyan">Animated GIF</span> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox
        items={shown.map((art) => ({
          src: art.file,
          alt: art.title,
          caption: `${art.title} · ${art.originalFilename} · ${art.sourceArchive}`,
          width: art.width,
          height: art.height,
        }))}
        index={index}
        onClose={() => setIndex(null)}
        onIndex={setIndex}
      />
    </section>
  );
}
