import type { ReactNode } from "react";
import type { ArchiveLink } from "../content";

export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-gold">
      <span className="font-serif text-base font-medium italic tracking-normal">{index}</span>
      <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Quote({ quote, source }: { quote: string; source: string }) {
  return (
    <figure className="max-w-3xl">
      <blockquote className="font-serif text-[clamp(1.35rem,2.4vw,1.85rem)] font-medium italic leading-snug tracking-[-0.02em]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-3 text-sm leading-relaxed text-faint">{source}</figcaption>
    </figure>
  );
}

export function ArchiveList({ links }: { links: ArchiveLink[] }) {
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="block rounded-xl border border-white/10 px-3 py-3 text-sm leading-snug text-cyan underline decoration-cyan/30 underline-offset-4 transition hover:border-cyan/40"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M8.2 5.4v13.2L19 12 8.2 5.4Z" />
    </svg>
  );
}
