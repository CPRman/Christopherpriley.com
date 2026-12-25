import { archiveSourceNote } from "../archive";
import { publicLinks } from "../media";

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="neon-rule" />
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="brand-lockup brand-lockup-footer">
            <span className="brand-monogram" aria-hidden="true">
              CR
            </span>
            <span className="brand-wordmark">
              <span>Christopher</span>
              <span>Riley</span>
            </span>
          </p>
          <p className="display mt-4 text-4xl">Christopher P. Riley</p>
          <p className="mt-2 text-sm text-muted">Seattle, Washington · originally Cupertino, California · moved May 15, 1993</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-faint">
            A public living biography. Dates, titles, quotes, and links come from recovered resumes, Christopher’s own
            account, Wayback Machine captures, a YouTube inventory dated December 17, 2026, and the verified media pack.
            Captain Christopher is a personal handle. Personal phone numbers, email addresses, and home addresses are
            omitted.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-faint">{archiveSourceNote}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a href={publicLinks.genisly} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold underline decoration-gold/30 underline-offset-4">
            Genisly · genisly.com
          </a>
          <a href={publicLinks.chris_coder} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold underline decoration-gold/30 underline-offset-4">
            Chris Coder · cc.genisly.com
          </a>
          <a href={publicLinks.gemtrail} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold underline decoration-gold/30 underline-offset-4">
            GemTrail · gt.genisly.com
          </a>
          <a href={publicLinks.civilx_video_studio} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold underline decoration-gold/30 underline-offset-4">
            CiViLX Video Studio · cvs.genisly.com
          </a>
          <a href={publicLinks.youtube_cprman} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold underline decoration-gold/30 underline-offset-4">
            @CPRman
          </a>
          <a href={publicLinks.youtube_civilx} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-cyan underline decoration-cyan/30 underline-offset-4">
            @civilxmusic
          </a>
          <a href="#top" className="inline-flex min-h-11 items-center text-muted underline decoration-white/20 underline-offset-4">
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
