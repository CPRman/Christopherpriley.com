import { useEffect, useRef } from "react";
import type { FineArt } from "../fineArt";
import { useReducedMotion } from "../hooks";

export function ArtPortal({
  art,
  tone = "screen",
  intensity = "lush",
}: {
  art: FineArt;
  tone?: "screen" | "soft-light" | "overlay";
  intensity?: "lush" | "veil" | "portal";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;

    const onScroll = () => {
      const box = node.getBoundingClientRect();
      const mid = box.top + box.height / 2 - window.innerHeight / 2;
      const shift = Math.max(-36, Math.min(36, mid * -0.045));
      node.style.setProperty("--art-shift", `${shift}px`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  return (
    <div ref={ref} className={`art-portal art-portal-${intensity}`} aria-hidden="true">
      <img
        src={art.file}
        alt=""
        width={art.width}
        height={art.height}
        className="art-portal-base"
        decoding="async"
      />
      <img
        src={art.file}
        alt=""
        width={art.width}
        height={art.height}
        className={`art-portal-blend art-portal-${tone}`}
        decoding="async"
      />
      <div className="art-portal-scrim" />
    </div>
  );
}
