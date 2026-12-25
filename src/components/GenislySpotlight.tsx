import { genislyLiveSites, publicLinks } from "../media";
import { murals } from "../murals";
import { ScrollReveal } from "./ScrollReveal";

const umbrella = [
  { title: "BASES", mural: murals.bases, note: "Multiplayer worlds" },
  { title: "ECHOES", mural: murals.echoes, note: "Off-road experiment" },
  { title: "Elivanna", mural: murals["elivanna-ai-lab"], note: "Local AI" },
  { title: "Odysseus", mural: murals["elivanna-ai-lab"], note: "Local compute" },
  {
    title: "Chris Coder",
    mural: murals["elivanna-ai-lab"],
    note: "cc.genisly.com",
    href: publicLinks.chris_coder,
  },
  { title: "GemTrail", mural: murals["gem-stone-wood"], note: "gt.genisly.com", href: publicLinks.gemtrail },
  {
    title: "CiViLX Video Studio",
    mural: murals.civilx,
    note: "cvs.genisly.com",
    href: publicLinks.civilx_video_studio,
  },
];

export function GenislySpotlight() {
  return (
    <ScrollReveal>
      <article id="software" className="genisly-spotlight iridescent-frame mt-10" aria-labelledby="genisly-title">
        <div className="genisly-spotlight-art" aria-hidden="true">
          <img src={murals.bases.file} alt="" width={1600} height={900} />
          <img src={murals["elivanna-ai-lab"].file} alt="" width={1600} height={900} />
          <img src={murals.echoes.file} alt="" width={1600} height={900} />
        </div>
        <div className="genisly-spotlight-scrim" />
        <div className="relative z-10 grid gap-6 p-5 md:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:items-end">
          <div className="copy-scrim p-5 md:p-6">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Software · Seattle · December 2026</p>
            <h3 id="genisly-title" className="display mt-2 text-5xl md:text-7xl">
              Genisly
            </h3>
            <p className="mt-2 font-serif text-xl italic text-gold md:text-2xl">
              Independent software from the Pacific Northwest
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
              Christopher P. Riley’s independent software company in Seattle, launched in December 2026. Genisly is the
              umbrella software portal for his multiplayer worlds BASES and ECHOES, local AI tools Elivanna, Odysseus,
              and Chris Coder, the field app GemTrail, and CiViLX Video Studio.
            </p>
            <a
              href={publicLinks.genisly}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-hot px-6 text-sm font-semibold text-ivory"
            >
              Visit genisly.com
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
            <ul className="live-jump-row mt-4" aria-label="Live Genisly sites">
              {genislyLiveSites.map((site) => (
                <li key={site.href}>
                  <a href={site.href} target="_blank" rel="noopener noreferrer" className="live-jump">
                    <strong>{site.label}</strong>
                    <em>{site.host}</em>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {umbrella.map((item) => (
              <li key={item.title}>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="genisly-chip iridescent-frame"
                  >
                    <img src={item.mural.file} alt="" width={1600} height={900} />
                    <span>
                      <strong>
                        {item.title}{" "}
                        <span className="live-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </strong>
                      <em>{item.note}</em>
                    </span>
                  </a>
                ) : (
                  <div className="genisly-chip iridescent-frame">
                    <img src={item.mural.file} alt="" width={1600} height={900} />
                    <span>
                      <strong>{item.title}</strong>
                      <em>{item.note}</em>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </ScrollReveal>
  );
}
