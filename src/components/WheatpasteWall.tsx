import { fineArt } from "../fineArt";
import { muralList } from "../murals";
import { ArtPortal } from "./ArtPortal";
import { TiltCard } from "./TiltCard";
import { CornerCrop, SprayCrown } from "./ZineMarks";

const tilts = [-8, 6, -4, 9, -7, 5, -3, 8, -6, 4];

export function WheatpasteWall() {
  return (
    <section id="murals" className="wheatpaste-wall world-stage relative isolate overflow-hidden" aria-labelledby="murals-title">
      <ArtPortal art={fineArt["pnw-tapestry"]} tone="overlay" intensity="veil" />
      <CornerCrop src={fineArt["soundwave-chaos"].file} className="corner-crop-tr" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <SprayCrown />
        <p className="marker text-xl text-cyan">2026 wildstyle pack</p>
        <h2 id="murals-title" className="display mt-2 max-w-4xl text-5xl md:text-7xl">
          Ten murals, plastered like a night wall
        </h2>
        <p className="copy-scrim mt-4 max-w-2xl p-4 text-lg leading-relaxed text-muted">
          Chrome, neon, and spray. These 2026 pieces lead the page. The recovered 1998–2003 originals wait in the vault
          and on the flip cards.
        </p>
        <ul className="wheatpaste-grid mt-10">
          {muralList.map((mural, index) => (
            <li key={mural.id} style={{ ["--tilt" as string]: `${tilts[index]}deg` }}>
              <TiltCard className="wheatpaste-card">
                <a href={`#${anchorFor(mural.id)}`} className="block">
                  <img src={mural.file} alt={mural.alt} width={mural.width} height={mural.height} loading="lazy" className="chromatic-frame" />
                  <span className="wheatpaste-label">
                    <span className="display text-3xl">{mural.title}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-gold">{mural.kicker}</span>
                  </span>
                </a>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function anchorFor(id: string): string {
  if (id === "cpr-extreme-cprcade") return "cprextreme";
  if (id === "dangerous-meat") return "dangerous-meat";
  if (id === "skisurfing") return "ride";
  if (id === "civilx") return "cinema";
  if (id === "gem-stone-wood") return "geology";
  if (id === "scooter-bobomb") return "ride";
  if (id === "bases") return "games";
  if (id === "echoes") return "games";
  if (id === "elivanna-ai-lab") return "ai-lab";
  return "aviation";
}
