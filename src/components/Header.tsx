import { useEffect, useState } from "react";
import { nav } from "../content";
import { artByFilename } from "../media";

export function Header() {
  const [open, setOpen] = useState(false);
  const mark = artByFilename("cprgold.gif");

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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-void/90 backdrop-blur-md">
        <div className="neon-rule" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <img src={mark.file} alt="" width={mark.width} height={mark.height} className="h-8 w-auto" />
            <span className="display truncate text-2xl tracking-[0.12em]">Riley</span>
          </a>
          <nav className="hidden items-center gap-5 text-sm text-muted lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-ivory">
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 px-3 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      {open ? (
        <div id="mobile-nav" className="fixed inset-x-0 top-[4.2rem] bottom-0 z-40 overflow-y-auto bg-void px-6 pt-6 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-baseline gap-4 border-t border-white/10 py-4 display text-4xl"
                onClick={() => setOpen(false)}
              >
                <span className="font-sans text-xs tracking-[0.22em] text-gold">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
