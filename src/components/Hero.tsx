import { channels, heroJumps, heroStats } from "../content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 -top-20 h-[32rem] w-[32rem] rounded-full bg-jade-deep/80 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[-8%] top-[18%] h-72 w-72 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full md:h-28"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#8ed4bc"
          fillOpacity="0.08"
          d="M0 180V96c150-48 250-10 390-22 170-14 210 48 390 34 170-14 250-78 420-52 90 14 160 28 240 16v108H0Z"
        />
        <path
          fill="none"
          stroke="#e0c08a"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          d="M0 86c160-42 260 6 410-8 180-16 220 46 400 26 190-22 270-80 450-50 100 16 140 24 180 12"
        />
      </svg>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-12 pt-28 md:px-8 md:pb-16">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.32em] text-gold">Seattle, Washington</p>
        <p className="mt-2 text-sm text-muted">Originally Cupertino, California · Seattle since May 15, 1993</p>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.75fr)] lg:gap-10">
          <div className="lg:col-start-1 lg:row-start-1">
            <h1 className="font-serif text-[clamp(2.9rem,11vw,6.75rem)] font-medium leading-[0.88] tracking-[-0.035em]">
              <span className="block">Christopher</span>
              <span className="block italic">Riley</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-muted md:text-xl">
              35+ years across software & web engineering, multiplayer gaming, action sports filmmaking, electronic music,
              aviation & drone cinematography, and Pacific Northwest gemstones.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={channels.cprman}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold/50 px-5 text-sm font-medium transition hover:bg-gold/10"
              >
                <span className="text-gold">YouTube</span> @CPRman
              </a>
              <a
                href={channels.civilx}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cyan/40 px-5 text-sm font-medium transition hover:bg-cyan/10"
              >
                <span className="text-cyan">YouTube</span> @civilxmusic
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-obsidian/80 lg:col-span-2 lg:row-start-2 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`border-white/10 px-4 py-4 ${index % 2 === 0 ? "border-r" : ""} ${index < 4 ? "border-b" : ""} ${index % 3 === 2 ? "sm:border-r-0" : "sm:border-r"} ${index < 3 ? "sm:border-b" : "sm:border-b-0"}`}
              >
                <dt className="font-serif text-3xl tracking-tight md:text-4xl">{stat.value}</dt>
                <dd className="mt-1 text-sm leading-snug text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>

          <nav aria-label="On this page" className="plate p-5 sm:p-6 lg:col-start-2 lg:row-start-1">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-gold">Contents</p>
            <ol className="mt-3">
              {heroJumps.map((item, index) => (
                <li key={item.href} className="border-t border-white/10">
                  <a href={item.href} className="flex items-baseline gap-3 py-2.5 text-sm transition hover:text-gold">
                    <span className="w-6 font-serif italic text-gold/90">{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
