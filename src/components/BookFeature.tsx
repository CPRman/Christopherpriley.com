export function BookFeature() {
  return (
    <section id="book" className="relative mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14" aria-labelledby="book-title">
      <div className="hud-frame relative overflow-hidden rounded-3xl border border-gold/30 bg-panel/80 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-12">
          <a href="/book/" className="group block" aria-label="Read Everything Matters: A Memoir by Christopher P. Riley">
            <figure className="mx-auto max-w-[20rem] -rotate-1 rounded-sm border border-white/15 bg-[#f4ead8] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:rotate-0">
              <img
                src="/book/images/book_cover_prologue.jpg"
                alt="Front cover of Everything Matters: long-haired CiViLX with a dead stare, one eye covered by his hair, drawn in charcoal pencil and Pacific Northwest watercolor."
                width={864}
                height={1152}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </figure>
          </a>
          <div>
            <p className="marker text-xl text-gold md:text-2xl">The illustrated memoir · new</p>
            <h2 id="book-title" className="display mt-2 text-5xl leading-[0.95] text-ivory md:text-7xl">
              Everything Matters
              <span className="block text-3xl text-hot md:text-5xl">Illustrated Memoir</span>
            </h2>
            <p className="mt-4 font-serif text-xl italic text-muted md:text-2xl">
              Everything Matters: A Memoir by Christopher P. Riley
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              The complete life story, told in Christopher’s own words: from a Cupertino kid teaching his teachers the
              TRS-80s to Seattle, CPR Extreme, jet ski freestyle, Scooter Bobomb, CiViLX, The Everything Matters
              Foundation, the fight for his children, flight school, the Darrington jade claim, and the 2026 creative
              explosion. Illustrated throughout in charcoal pencil and Pacific Northwest watercolor, with photos from
              his own archive.
            </p>
            <p className="mt-4 text-sm font-medium tracking-wide text-gold md:text-base">
              84,000+ words · 15 Chapters + Prologue, Epilogue &amp; Appendices · 143 Illustrations &amp; Archive Photos · 87 Google Maps Timeline Pins · 173 CiViLX Music Entries
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/book/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-hot px-7 text-base font-semibold text-ivory"
              >
                Read the Book
              </a>
              <a
                href="/book/#contents"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold/50 px-6 text-sm font-medium"
              >
                Browse the chapters
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
