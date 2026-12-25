import { fineArt } from "../fineArt";
import { muralList } from "../murals";
import { ArtPortal } from "./ArtPortal";
import { ScrollReveal } from "./ScrollReveal";
import { TiltCard } from "./TiltCard";
import { CornerCrop, SprayCrown } from "./ZineMarks";

const tilts = [-3.2, 2.6, -2.1, 3.1, -2.8, 2.2, -1.8, 2.9, -2.4, 1.9, -2.6, 2.4, -1.7, 3.0, -2.3, 1.8];

export function WheatpasteWall() {
  return (
    <section id="murals" className="wheatpaste-wall world-stage relative isolate overflow-hidden" aria-labelledby="murals-title">
      <ArtPortal art={fineArt["pnw-tapestry"]} tone="overlay" intensity="veil" />
      <CornerCrop src={fineArt["soundwave-chaos"].file} className="corner-crop-tr" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <ScrollReveal>
          <SprayCrown />
          <p className="marker text-xl text-cyan">Wildstyle wall</p>
          <h2 id="murals-title" className="display mt-2 max-w-4xl text-5xl md:text-7xl">
            Sixteen murals, plastered like a night wall
          </h2>
          <p className="copy-scrim mt-4 max-w-2xl p-4 text-lg leading-relaxed text-muted">
            Chrome, neon, and spray. Each mural belongs to one project. Classic-era cards keep their historical years.
            The recovered 1998–2003 originals wait in the vault and on the flip cards.
          </p>
        </ScrollReveal>
        <ul className="wheatpaste-grid mt-10">
          {muralList.map((mural, index) => (
            <ScrollReveal
              key={mural.id}
              as="li"
              delay={index * 55}
              className="wheatpaste-slot"
              styleTilt={tilts[index % tilts.length]}
            >
              <TiltCard className="wheatpaste-card iridescent-frame sticker-tape">
                <a href={`#${anchorFor(mural.id)}`} className="block">
                  <img src={mural.file} alt={mural.alt} width={mural.width} height={mural.height} loading="lazy" className="chromatic-frame" />
                  <span className="wheatpaste-label">
                    <span className="display text-3xl">{mural.title}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-gold">{mural.kicker}</span>
                  </span>
                </a>
              </TiltCard>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function anchorFor(id: string): string {
  if (id === "cpr-extreme") return "cprextreme";
  if (id === "cprcade") return "cprcade";
  if (id === "dangerous-meat") return "dangerous-meat";
  if (id === "skisurfing") return "ride";
  if (id === "civilx") return "cinema";
  if (id === "gem-stone-wood" || id === "gemtrail") return "geology";
  if (id === "scooter-bobomb") return "ride";
  if (id === "bases" || id === "echoes") return "games";
  if (id === "elivanna-ai-lab" || id === "odysseus" || id === "chris-coder" || id === "civilx-video-studio") return "ai-lab";
  if (id === "genisly") return "software";
  return "aviation";
}
