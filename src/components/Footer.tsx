import { archiveSourceNote } from "../archive";
import { channels } from "../content";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-serif text-3xl tracking-tight">Christopher P. Riley</p>
          <p className="mt-2 text-sm text-muted">Seattle, Washington · originally Cupertino, California · moved May 15, 1993</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-faint">
            A public career monograph. Dates, titles, quotes, and links come from the January 1998 CPR International
            resume, Resume 10/97, the 2019 and 2020 resumes, Christopher’s own account, Wayback Machine captures, and a
            YouTube inventory dated December 17, 2026. Old archived pages contain contact lines. Those are left in the
            archives.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-faint">{archiveSourceNote}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <a href={channels.cprman} target="_blank" rel="noreferrer" className="text-gold underline decoration-gold/30 underline-offset-4">
            @CPRman
          </a>
          <a href={channels.civilx} target="_blank" rel="noreferrer" className="text-cyan underline decoration-cyan/30 underline-offset-4">
            @civilxmusic
          </a>
          <a href="#top" className="text-muted underline decoration-white/20 underline-offset-4">
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
