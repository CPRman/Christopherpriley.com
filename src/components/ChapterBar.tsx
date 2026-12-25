import { useMemo } from "react";
import { chapterJumps } from "../content";
import { useActiveSection } from "../hooks";

export function ChapterBar() {
  const sectionIds = useMemo(() => chapterJumps.map((item) => item.id), []);
  const active = useActiveSection(sectionIds);

  return (
    <nav className="chapter-bar xl:hidden" aria-label="Jump to a chapter">
      <div className="chapter-bar-track">
        {chapterJumps.map((item) => {
          const current = active === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`chapter-bar-link ${current ? "is-active" : ""}`}
              aria-current={current ? "location" : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
