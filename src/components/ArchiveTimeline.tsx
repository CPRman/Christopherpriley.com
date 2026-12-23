import { useMemo, useState } from "react";
import {
  archiveFilters,
  archiveTagLabel,
  archiveTimeline,
  type ArchiveFilter,
} from "../archive";
import { Eyebrow } from "./ui";

export function ArchiveTimeline() {
  const [filter, setFilter] = useState<ArchiveFilter>("all");
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const shown = useMemo(
    () => (filter === "all" ? archiveTimeline : archiveTimeline.filter((entry) => entry.tags.includes(filter))),
    [filter],
  );

  return (
    <section
      id="archive"
      className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28"
      aria-labelledby="archive-title"
    >
      <Eyebrow index="02">1997–2020</Eyebrow>
      <h2
        id="archive-title"
        className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl"
      >
        Career archive & resume timeline
      </h2>
      <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
        Recovered resumes, staff listings, rider and webmaster profiles, company pages, and the gaming, water, and
        music records that sit behind them. Filter by resume, gaming, water, music, or companies.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="toolbar"
          aria-label="Filter the career archive by resume, gaming, water, music, or companies"
          className="chip-row -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
        >
          {archiveFilters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm ${
                  active
                    ? "border-cyan/50 bg-cyan/15 text-ivory"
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
        {shown.length} {shown.length === 1 ? "record" : "records"} from the recovered archive.
      </p>

      <ol className="relative mt-10 space-y-4 border-l border-white/15 pl-0">
        {shown.map((entry) => {
          const expanded = Boolean(open[entry.id]);
          const panelId = `${entry.id}-archive-panel`;
          return (
            <li key={entry.id} className="relative pl-7 md:pl-10">
              <span
                className="absolute top-7 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan ring-4 ring-obsidian"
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
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-2 py-0.5 text-[0.68rem] uppercase tracking-[0.16em] text-faint"
                      >
                        {archiveTagLabel[tag]}
                      </span>
                    ))}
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
                    {entry.href ? (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
                      >
                        {entry.hrefLabel ?? "Wayback Machine capture"}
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
