import { fineArt } from "../fineArt";
import { projectsByWorld, statusCopy, universeProjects, worldCopy, type ProjectWorld } from "../projects";
import { ArtPortal } from "./ArtPortal";
import { DigDeeper } from "./DigDeeper";
import { GenislySpotlight } from "./GenislySpotlight";
import { ScrollReveal } from "./ScrollReveal";
import { TiltCard } from "./TiltCard";
import { ChromeSeal } from "./ZineMarks";

const worlds: ProjectWorld[] = ["games", "ai", "music", "geology", "ride", "craft"];

export function ProjectUniverse() {
  return (
    <section id="universe" className="band spray world-stage relative isolate overflow-hidden" aria-labelledby="universe-title">
      <ArtPortal art={fineArt["uv-crystal-cathedral"]} tone="soft-light" intensity="veil" />
      <ChromeSeal label="UV LAB" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <ScrollReveal>
          <p className="marker text-xl text-lime">Named projects across the eras</p>
          <h2 id="universe-title" className="display mt-2 max-w-4xl text-5xl md:text-7xl">
            The creative universe
          </h2>
          <p className="copy-scrim mt-4 max-w-3xl p-4 text-lg leading-relaxed text-muted">
            Published work, active builds, prototypes, and experiments sit on the same wall, with a status sticker and an
            era label on every card. Classic 1990s–2000s chapters keep their historical years. The 2026 software wave
            stays grouped together. Open a card only if you want the longer story.
          </p>
          <p className="mt-3 text-sm text-faint">{universeProjects.length} indexed projects, including the December 2026 handoff.</p>
        </ScrollReveal>

        <GenislySpotlight />

        {worlds.map((world) => (
          <div key={world} id={world === "games" ? "games" : world === "ai" ? "ai-lab" : world === "geology" ? "geology" : undefined} className="mt-12">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">{worldCopy[world].kicker}</p>
            <h3 className="display mt-2 text-4xl md:text-5xl">{worldCopy[world].title}</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projectsByWorld(world).map((project) => (
                <li key={project.id}>
                  <TiltCard className="hud-card iridescent-frame h-full">
                    {project.mural ? (
                      <img src={project.mural} alt="" width={1600} height={900} className="hud-mural" loading="lazy" />
                    ) : (
                      <div className="hud-mural hud-mural-fallback" aria-hidden="true" />
                    )}
                    <div className="p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="status-sticker">{project.n}</span>
                        <span className={`status-sticker status-${project.status}`}>{project.statusLabel}</span>
                        <span className="status-sticker">{project.era}</span>
                      </div>
                      <h4 className="display mt-3 text-3xl">{project.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                      {project.links?.some((link) => link.href.includes("genisly.com")) ? (
                        <p className="live-jump-row mt-3">
                          {project.links
                            .filter((link) => link.href.includes("genisly.com"))
                            .map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="live-jump"
                              >
                                <strong>{link.label}</strong>
                                <span aria-hidden="true">↗</span>
                              </a>
                            ))}
                        </p>
                      ) : null}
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
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan underline"
                              >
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
