import { useEffect, useState } from "react";
import { nav } from "../content";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-obsidian/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="flex items-center gap-3">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#10141c" stroke="rgba(224,192,138,0.45)" />
              <path d="M4 23c5-6.5 9-7.5 12-7.5S23 17 28 23" fill="none" stroke="#8ed4bc" strokeWidth="1.4" />
              <circle cx="16" cy="11.5" r="1.4" fill="#f4efe6" />
            </svg>
            <span className="font-serif text-lg tracking-tight">Riley</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-ivory">
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 px-3 text-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      {open ? (
        <div id="mobile-nav" className="fixed inset-x-0 top-16 bottom-0 z-40 bg-obsidian px-6 pt-6 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-baseline gap-4 border-t border-white/10 py-5 font-serif text-4xl"
                onClick={() => setOpen(false)}
              >
                <span className="font-sans text-xs tracking-[0.22em] text-gold">0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
