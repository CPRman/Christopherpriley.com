import { fineArt } from "../fineArt";
import { publicLinks } from "../media";
import { projectsByWorld, statusCopy, universeProjects, worldCopy, type ProjectWorld } from "../projects";
import { ArtPortal } from "./ArtPortal";
import { DigDeeper } from "./DigDeeper";
import { TiltCard } from "./TiltCard";
import { ChromeSeal } from "./ZineMarks";

const worlds: ProjectWorld[] = ["games", "ai", "music", "geology", "ride", "craft"];

export function ProjectUniverse() {
  return (
    <section id="universe" className="band spray world-stage relative isolate overflow-hidden" aria-labelledby="universe-title">
      <ArtPortal art={fineArt["uv-crystal-cathedral"]} tone="soft-light" intensity="veil" />
      <ChromeSeal label="UV LAB" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <p className="marker text-xl text-lime">Thirty named projects</p>
        <h2 id="universe-title" className="display mt-2 max-w-4xl text-5xl md:text-7xl">
          The 2026 creative universe
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          Published work, active builds, prototypes, and experiments sit on the same wall, with a status sticker on every
          card. Open a card only if you want the longer story.
        </p>
        <p className="mt-3 text-sm text-faint">{universeProjects.length} indexed projects from the December 2026 handoff.</p>

        <article id="software" className="plate mt-10 max-w-4xl p-6 md:p-8" aria-labelledby="genisly-title">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Software · Seattle · December 2026</p>
          <h3 id="genisly-title" className="display mt-2 text-4xl md:text-5xl">
            Genisly
          </h3>
          <p className="mt-2 font-serif text-lg italic text-gold/90">Independent software from the Pacific Northwest</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            Christopher P. Riley’s independent software company in Seattle, launched in December 2026. Genisly is the
            umbrella software portal for his multiplayer worlds BASES and ECHOES, local AI tools Elivanna, Odysseus, and
            Chris Coder, and the field app GemTrail.
          </p>
          <a
            href={publicLinks.genisly}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
          >
            Visit genisly.com
          </a>
        </article>

        {worlds.map((world) => (
          <div key={world} id={world === "games" ? "games" : world === "ai" ? "ai-lab" : world === "geology" ? "geology" : undefined} className="mt-12">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">{worldCopy[world].kicker}</p>
            <h3 className="display mt-2 text-4xl md:text-5xl">{worldCopy[world].title}</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projectsByWorld(world).map((project) => (
                <li key={project.id}>
                  <TiltCard className="hud-card h-full">
                    {project.mural ? (
                      <img src={project.mural} alt="" width={1600} height={900} className="hud-mural" loading="lazy" />
                    ) : (
                      <div className="hud-mural hud-mural-fallback" aria-hidden="true" />
                    )}
                    <div className="p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="status-sticker">{project.n}</span>
                        <span className={`status-sticker status-${project.status}`}>{project.statusLabel}</span>
                      </div>
                      <h4 className="display mt-3 text-3xl">{project.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                      <DigDeeper label={`More on ${project.title}`}>
                        <p className="text-xs uppercase tracking-[0.16em] text-faint">{statusCopy[project.status]}</p>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                          {project.deeper.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                        {project.links?.length ? (
                          <p className="mt-3 flex flex-wrap gap-3 text-sm">
                            {project.links.map((link) => (
                              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="text-cyan underline">
                                {link.label}
                              </a>
                            ))}
                          </p>
                        ) : null}
                      </DigDeeper>
                    </div>
                  </TiltCard>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
