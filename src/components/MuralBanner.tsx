import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "../hooks";
import type { Mural } from "../murals";

export function MuralBanner({
  mural,
  children,
}: {
  mural: Mural;
  children?: ReactNode;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const img = imgRef.current;
    if (!img || reduced) return;

    const onScroll = () => {
      const box = img.getBoundingClientRect();
      const mid = box.top + box.height / 2 - window.innerHeight / 2;
      const shift = Math.max(-28, Math.min(28, mid * -0.04));
      img.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  return (
    <section className="mural-banner chromatic-banner" aria-label={mural.title}>
      <img ref={imgRef} src={mural.file} alt={mural.alt} width={mural.width} height={mural.height} />
      <div className="mural-banner-copy">
        <div className="copy-scrim mural-banner-scrim">
          <p className="marker text-lg text-gold">{mural.kicker}</p>
          <h2 className="display text-5xl md:text-7xl">{mural.title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}
