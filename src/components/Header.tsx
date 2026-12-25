import { useEffect, useMemo, useState } from "react";
import { nav } from "../content";
import { useActiveSection } from "../hooks";

export function Header() {
  const [open, setOpen] = useState(false);
  const sectionIds = useMemo(() => nav.map((item) => item.id), []);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    document.documentElement.classList.toggle("nav-open", open);
    return () => document.documentElement.classList.remove("nav-open");
  }, [open]);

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
      <header className="site-header">
        <div className="neon-rule" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8">
          <a href="#top" className="brand-lockup" aria-label="Christopher Riley, back to top">
            <span className="brand-monogram" aria-hidden="true">
              CR
            </span>
            <span className="brand-wordmark">
              <span>Christopher</span>
              <span>Riley</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 text-sm text-muted xl:flex" aria-label="Primary">
            {nav.map((item) => {
              const current = active === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${current ? "is-active" : ""}`}
                  aria-current={current ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 px-3 text-sm xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      {open ? (
        <div id="mobile-nav" className="fixed inset-x-0 top-[4.2rem] bottom-0 z-[60] overflow-y-auto bg-void px-6 pt-6 xl:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`mobile-nav-link ${active === item.id ? "is-active" : ""}`}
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
