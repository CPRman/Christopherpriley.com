import {
  careerReelMaster,
  ch03Master,
  photographyChapters,
  photographyShowcase,
  reelChapters,
  reelRuntime,
  type ChapterStatus,
} from "../ch03Master";
import { channels } from "../content";
import { shortWatchUrl } from "../youtube";
import { DigDeeper } from "./DigDeeper";
import { Eyebrow } from "./ui";
import { YoutubeEmbed } from "./YoutubeEmbed";

const statusClass: Record<ChapterStatus, string> = {
  complete: "border-jade/40 bg-jade/10 text-jade",
  production: "border-gold/40 bg-gold/10 text-gold",
  queued: "border-white/15 text-faint",
};

export function Reel() {
  return (
    <section className="band" id="reel" aria-labelledby="reel-title">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Eyebrow index="05">Native 4K60 masters</Eyebrow>
        <h2 id="reel-title" className="display mt-4 max-w-3xl text-5xl md:text-7xl">
          Career Video Reel & Photography Showcase
        </h2>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          Both native 4K60 films are on @CPRman YouTube. The Career Video Reel is {reelRuntime.masteredCount} chapters, a
          full 1-hour native 4K60 master at {reelRuntime.mastered}. The matching High-Res Photography Showcase is{" "}
          {photographyShowcase.photoCount} curated photos, {photographyShowcase.runtime}.
        </p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-jade/30 bg-jade/10 px-4 py-4">
            <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-faint">Career reel</dt>
            <dd className="mt-1 font-serif text-2xl leading-snug text-jade">{reelRuntime.masteredCount} chapters</dd>
          </div>
          <div className="rounded-xl border border-white/10 px-4 py-4">
            <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-faint">Full master</dt>
            <dd className="mt-1 font-serif text-2xl leading-snug">{reelRuntime.mastered} native 4K60</dd>
          </div>
          <div className="rounded-xl border border-jade/30 bg-jade/10 px-4 py-4">
            <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-faint">Photography</dt>
            <dd className="mt-1 font-serif text-2xl leading-snug text-jade">
              {photographyShowcase.photoCount} photos · {photographyShowcase.runtime}
            </dd>
          </div>
        </dl>
        <p className="mt-6">
          <a
            href={channels.cprman}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-gold/50 px-5 text-sm font-medium hover:bg-gold/10"
          >
            <span className="text-gold">Watch on</span>
            <span className="ml-2">@CPRman</span>
          </a>
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <article id="career-reel-master" className="plate overflow-hidden" aria-labelledby="career-reel-master-title">
            <YoutubeEmbed id={careerReelMaster.youtubeId} title={careerReelMaster.youtubeTitle} />
            <div className="p-5 md:p-6">
              <p className="inline-flex rounded-full border border-jade/40 bg-jade/10 px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-jade">
                {careerReelMaster.kicker}
              </p>
              <h3 id="career-reel-master-title" className="mt-3 font-serif text-3xl leading-tight tracking-tight">
                {careerReelMaster.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{careerReelMaster.summary}</p>
              <a
                href={shortWatchUrl(careerReelMaster.youtubeId)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
              >
                Open on YouTube
              </a>
            </div>
          </article>

          <article
            id="photography-showcase"
            className="plate overflow-hidden"
            aria-labelledby="photography-showcase-title"
          >
            <YoutubeEmbed id={photographyShowcase.youtubeId} title={photographyShowcase.youtubeTitle} />
            <div className="p-5 md:p-6">
              <p className="inline-flex rounded-full border border-jade/40 bg-jade/10 px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-jade">
                {photographyShowcase.kicker}
              </p>
              <h3 id="photography-showcase-title" className="mt-3 font-serif text-3xl leading-tight tracking-tight">
                {photographyShowcase.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{photographyShowcase.summary}</p>
              <a
                href={shortWatchUrl(photographyShowcase.youtubeId)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center text-sm text-cyan underline decoration-cyan/30 underline-offset-4"
              >
                Open on YouTube
              </a>
              <p className="mt-4 text-sm leading-relaxed text-faint">
                Original CiViLX soundtrack:{" "}
                {photographyShowcase.soundtrack.map((track, index) => (
                  <span key={track}>
                    {index > 0 ? (index === photographyShowcase.soundtrack.length - 1 ? ", and " : ", ") : null}
                    <span className="italic">{track}</span>
                  </span>
                ))}
                .
              </p>
            </div>
          </article>
        </div>

        <article id="ch03-master" className="plate mt-10 overflow-hidden" aria-labelledby="ch03-master-title">
          <figure className="bg-ink">
            <picture>
              <source
                type="image/webp"
                srcSet={`${ch03Master.artwork.webp} 1920w, ${ch03Master.artwork.webpLarge} 2560w`}
                sizes="(min-width: 1152px) 1104px, 100vw"
              />
              <img
                src={ch03Master.artwork.jpeg}
                alt={ch03Master.artwork.alt}
                width={1920}
                height={1080}
                className="aspect-video h-auto w-full object-contain"
              />
            </picture>
          </figure>
          <div className="grid gap-6 p-5 md:p-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-start">
            <div>
              <p className="inline-flex rounded-full border border-jade/40 bg-jade/10 px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-jade">
                {ch03Master.kicker}
              </p>
              <h3 id="ch03-master-title" className="mt-3 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
                {ch03Master.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{ch03Master.summary}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {ch03Master.specs.map((spec) => (
                <div key={spec.label} className="rounded-xl border border-white/10 px-3 py-3">
                  <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-faint">{spec.label}</dt>
                  <dd className="mt-1 font-serif text-lg leading-snug">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-t border-white/10 px-5 py-6 md:px-7">
            <h4 className="font-serif text-2xl tracking-tight">60 beat-synced segments</h4>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              A 4K animated title card, 58 peak moments, and a golden-hour sunset outro, scored to CiViLX’s{" "}
              <span className="italic">Winged Things</span> and <span className="italic">Last Call</span>.
            </p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ch03Master.edit.map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 px-4 py-4">
                  <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-faint">{item.label}</dt>
                  <dd className="mt-2 font-serif text-xl leading-snug">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        <div id="reel-tracker" className="mt-12">
          <h3 className="font-serif text-3xl tracking-tight md:text-4xl">Eight-chapter career reel</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            All {reelRuntime.masteredCount} chapters are mastered at native 4K60. The assembled 1-hour master runs{" "}
            {reelRuntime.mastered}. Chapter titles, timestamps, and runtimes follow that master. The full film is on
            @CPRman YouTube.
          </p>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {reelChapters.map((chapter) => (
              <li key={chapter.n}>
                <article className="plate flex h-full flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">
                      Chapter {chapter.n} · {chapter.start} · {chapter.runtime}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] ${statusClass[chapter.status]}`}
                    >
                      {chapter.badge}
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-2xl leading-tight tracking-tight">{chapter.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{chapter.body}</p>
                  <DigDeeper label={`Chapter ${chapter.n} notes`}>
                    <ul className="space-y-2 text-sm leading-relaxed">
                      {chapter.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </DigDeeper>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div id="photography-chapters" className="mt-12">
          <h3 className="font-serif text-3xl tracking-tight md:text-4xl">Photography showcase chapters</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Eight chapters, {photographyShowcase.photoCount} curated photos, {photographyShowcase.runtime} native 4K60.
            Open a chapter for the quieter notes. The original CiViLX soundtrack is Winged Things, Life Or A Dream, and
            Father.
          </p>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {photographyChapters.map((chapter) => (
              <li key={chapter.n}>
                <article className="plate flex h-full flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">
                      {chapter.start} · {chapter.photos}
                    </span>
                    <span className="rounded-full border border-jade/40 bg-jade/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-jade">
                      Mastered 4K60
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-2xl leading-tight tracking-tight">{chapter.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{chapter.body}</p>
                  <DigDeeper label={`Photography chapter ${chapter.n} notes`}>
                    <ul className="space-y-2 text-sm leading-relaxed">
                      {chapter.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </DigDeeper>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="plate p-5 md:p-6">
            <h3 className="font-serif text-2xl">High-resolution photography showcase</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              The matching High-Res Photography Showcase is complete: native 4K60, {photographyShowcase.photoCount}{" "}
              curated photos, {photographyShowcase.runtime}. Two still-image passages already named inside the films
              remain part of that picture record.
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              <li>2003 Still Image Slideshow, on SkiSurfing 2003 Freestyle Jetski DVD.</li>
              <li>2004 Still Image Surf Slideshow, on SkiSurfing v2.0 2004 Jetski DVD.</li>
            </ul>
          </article>
          <article className="plate p-5 md:p-6">
            <h3 className="font-serif text-2xl">The 4K60 masters</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              All eight career-reel chapters are mastered at native 3840×2160 4K60, {reelRuntime.mastered} in the
              assembled 1-hour master. Chapter 3 remains the published QC example: H.264 High, bt709, 28.9 Mbps video,
              and 330 kbps 48 kHz stereo AAC, in a 2.16 GB file. The photography showcase is a companion native 4K60
              master, {photographyShowcase.runtime}. Across the wider catalog, 2024–2026 adventure uploads are largely
              native 4K at 30 or 60 frames per second. “July 4 take 4” and “Hawaii 2026” are 8K60. Both native 4K60
              films are on @CPRman YouTube.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
