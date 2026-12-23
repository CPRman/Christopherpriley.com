import { useMemo, useState } from "react";
import { disciplineLabel, timeline, timelineFilters, type TimelineFilter } from "../content";
import { Eyebrow } from "./ui";

export function Timeline() {
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const shown = useMemo(
    () => (filter === "all" ? timeline : timeline.filter((entry) => entry.disciplines.includes(filter))),
    [filter],
  );

  return (
    <section id="timeline" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28" aria-labelledby="timeline-title">
      <Eyebrow index="01">1984–2026</Eyebrow>
      <h2 id="timeline-title" className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl">
        A life built in public, one chapter at a time.
      </h2>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
        From an Atari 800 at age 6 and Monte Vista High School to a Seattle practice that is still open, then the games,
        the water, the music, the sky, the motorcycles, and the stones. Filter by the work.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div role="toolbar" aria-label="Filter the timeline by discipline" className="chip-row -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {timelineFilters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm ${
                  active
                    ? "border-jade/50 bg-jade-deep text-ivory"
                    : "border-white/15 text-muted hover:border-white/35 hover:text-ivory"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-4 text-sm text-faint" aria-live="polite">
        {shown.length} {shown.length === 1 ? "chapter" : "chapters"}. Monte Vista and De Anza stay on All.
      </p>

      <ol className="relative mt-10 space-y-4 border-l border-white/15 pl-0">
        {shown.map((entry) => {
          const expanded = Boolean(open[entry.id]);
          const panelId = `${entry.id}-panel`;
          return (
            <li key={entry.id} className="relative pl-7 md:pl-10">
              <span
                className="absolute top-7 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gold ring-4 ring-obsidian"
                aria-hidden="true"
              />
              <article className="plate">
                <button
                  type="button"
                  className="w-full px-4 py-4 text-left sm:px-5"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen((current) => ({ ...current, [entry.id]: !current[entry.id] }))}
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-sm italic text-gold">{entry.years}</span>
                    {entry.disciplines.length === 0 ? (
                      <span className="rounded-full border border-white/15 px-2 py-0.5 text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                        Roots
                      </span>
                    ) : (
                      entry.disciplines.map((discipline) => (
                        <span
                          key={discipline}
                          className="rounded-full border border-white/15 px-2 py-0.5 text-[0.68rem] uppercase tracking-[0.16em] text-faint"
                        >
                          {disciplineLabel[discipline]}
                        </span>
                      ))
                    )}
                  </span>
                  <span className="mt-2 block font-serif text-2xl leading-tight tracking-tight">{entry.title}</span>
                  <span className="mt-1 block text-sm text-cyan">{entry.place}</span>
                  <span className="mt-3 block text-pretty leading-relaxed text-muted">{entry.summary}</span>
                  <span className="mt-3 inline-block text-xs uppercase tracking-[0.18em] text-gold">
                    {expanded ? "Hide record" : "Open record"}
                  </span>
                </button>
                {expanded ? (
                  <div id={panelId} className="border-t border-white/10 px-4 py-4 sm:px-5">
                    <ul className="space-y-2 text-sm leading-relaxed text-muted">
                      {entry.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    {entry.more ? (
                      <a href={entry.more.href} className="mt-4 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4">
                        {entry.more.label}
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
