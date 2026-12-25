import { useEffect, useRef } from "react";

export type LightboxItem = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
};

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = index === null ? null : items[index];

  useEffect(() => {
    if (index === null) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndex((index + 1) % items.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndex((index - 1 + items.length) % items.length);
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [index, items.length, onClose, onIndex]);

  if (index === null || !item) return null;

  return (
    <div className="lightbox-backdrop fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <button type="button" className="absolute inset-0" aria-label="Close lightbox" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.alt}
        className="lightbox-panel relative z-10 flex max-h-[96svh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <p className="min-w-0 truncate text-sm text-muted">
            {index + 1} / {items.length}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 px-3 text-sm"
              onClick={() => onIndex((index - 1 + items.length) % items.length)}
            >
              Prev
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 px-3 text-sm"
              onClick={() => onIndex((index + 1) % items.length)}
            >
              Next
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center rounded-full border border-gold/40 px-4 text-sm"
            >
              Close
            </button>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center bg-black p-3">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            className="max-h-[78svh] w-auto max-w-full object-contain"
          />
        </div>
        <p className="border-t border-white/10 px-4 py-3 text-sm leading-relaxed text-muted">{item.caption}</p>
      </div>
    </div>
  );
}
