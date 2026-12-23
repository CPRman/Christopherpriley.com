import { lifetimeStats } from "../content";
import { ArtStrip, stripSets } from "./ArtBits";

export function StatsStrip() {
  return (
    <section id="stats" className="spray" aria-labelledby="stats-title">
      <ArtStrip names={stripSets.sitepix} label="1998 SitePix art strip" />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <p className="marker text-xl text-cyan">Lifetime strip</p>
        <h2 id="stats-title" className="display mt-2 text-5xl md:text-7xl">
          The numbers that still roar
        </h2>
        <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {lifetimeStats.map((stat) => (
            <div key={stat.label} className="plate px-4 py-5">
              <dt className="display text-4xl text-gold md:text-5xl">{stat.value}</dt>
              <dd className="mt-2 text-sm leading-snug text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
