import { useEffect, useRef } from "react";
import type { Playable } from "../content";
import { embedUrl, watchUrl } from "../youtube";

export function Player({ video, onClose }: { video: Playable | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;
    const panel = panelRef.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>("button, a[href]")];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [video, onClose]);

  if (!video) return null;
  const src = embedUrl(video.id);
  if (!src) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-[#05070b]/80" aria-label="Close video" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="player-title"
        className="relative z-10 max-h-[92svh] w-full max-w-4xl overflow-auto rounded-t-2xl border border-white/10 bg-ink shadow-2xl sm:rounded-2xl"
      >
        <div className="aspect-video bg-black">
          <iframe
            className="h-full w-full"
            src={src}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        <div className="flex items-start justify-between gap-4 p-4 md:p-5">
          <div>
            <h2 id="player-title" className="font-serif text-xl leading-snug md:text-2xl">
              {video.title}
            </h2>
            <a
              href={watchUrl(video.id, video.short)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
            >
              Open on YouTube
            </a>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-white/15 px-4 text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
