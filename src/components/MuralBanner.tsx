import type { ReactNode } from "react";
import type { Mural } from "../murals";

export function MuralBanner({
  mural,
  children,
}: {
  mural: Mural;
  children?: ReactNode;
}) {
  return (
    <section className="mural-banner chromatic-banner" aria-label={mural.title}>
      <img src={mural.file} alt={mural.alt} width={mural.width} height={mural.height} />
      <div className="mural-banner-copy">
        <p className="marker text-lg text-gold">{mural.kicker}</p>
        <h2 className="display text-5xl md:text-7xl">{mural.title}</h2>
        {children}
      </div>
    </section>
  );
}
