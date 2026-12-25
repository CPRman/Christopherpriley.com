import { useState } from "react";
import { videos, type Playable } from "../content";
import { fineArt } from "../fineArt";
import { civilxStoryVideos, publicLinks } from "../media";
import { embedUrl, thumbUrl } from "../youtube";
import { ArtPortal } from "./ArtPortal";
import { ArtStrip, stripSets } from "./ArtBits";
import { Eyebrow, PlayGlyph } from "./ui";
import { ChromeSeal, SprayUnderline } from "./ZineMarks";

const aviationHighlights = videos.filter((video) => video.category === "flying" || video.category === "drone").slice(0, 6);

const cinemaList: Playable[] = [
  ...civilxStoryVideos.map((video) => ({ id: video.id, title: video.title })),
  ...aviationHighlights.map((video) => ({ id: video.id, title: video.title })),
];

const musicLinks = [
  { label: "Spotify", href: publicLinks.spotify },
  { label: "Apple Music", href: publicLinks.apple_music },
  { label: "Bandcamp", href: publicLinks.bandcamp },
  { label: "Mixcloud", href: publicLinks.mixcloud },
  { label: "ReverbNation", href: publicLinks.reverbnation },
  { label: "@civilxmusic", href: publicLinks.youtube_civilx },
];

export function CinemaHub({ onPlay }: { onPlay: (video: Playable) => void }) {
  const [current, setCurrent] = useState<Playable>(cinemaList[0]);
  const [playing, setPlaying] = useState(false);
  const src = playing ? embedUrl(current.id) : null;

  return (
    <section id="cinema" className="world-stage relative isolate overflow-hidden" aria-labelledby="cinema-title">
      <ArtPortal art={fineArt["soundwave-chaos"]} tone="screen" intensity="lush" />
      <ChromeSeal label="CIVILX" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Eyebrow index="09">Music & cinema</Eyebrow>
      <h2 id="cinema-title" className="display mt-4 max-w-[16ch] text-5xl md:max-w-none md:text-7xl">
        Playable CiViLX hub
      </h2>
      <SprayUnderline className="mt-2" />
      <p className="copy-scrim mt-4 max-w-3xl p-5 text-lg leading-relaxed text-muted">
        Stream the CiViLX artist page, then open the story videos and @CPRman action films. The System and I Made This
        sit in the published catalog beside the 2026 remakes.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)]">
        <div className="plate overflow-hidden p-3 md:p-4">
          <iframe
            title="CiViLX on Spotify"
            src="https://open.spotify.com/embed/artist/74xFsXaVj4Hur5N9POQ2JY?utm_source=generator&theme=0"
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="w-full rounded-xl"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {musicLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-cyan/40 px-4 text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="plate overflow-hidden">
          <div className="relative aspect-video bg-black">
            {src ? (
              <iframe
                className="h-full w-full"
                src={src}
                title={current.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              />
            ) : (
              <button type="button" className="relative block h-full w-full" onClick={() => setPlaying(true)}>
                <img
                  src={thumbUrl(current.id)}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-void/35">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-hot text-ivory">
                    <PlayGlyph />
                  </span>
                </span>
              </button>
            )}
          </div>
          <div className="p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-gold">Now showing</p>
            <h3 className="mt-1 text-lg font-medium">{current.title}</h3>
            <button
              type="button"
              onClick={() => onPlay(current)}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/40 px-4 text-sm"
            >
              <PlayGlyph />
              Open theater
            </button>
          </div>
        </div>
      </div>

      <ul className="mt-6 grid gap-2 md:grid-cols-2">
        {cinemaList.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => {
                setCurrent(video);
                setPlaying(true);
              }}
              className={`copy-scrim flex min-h-12 w-full items-center justify-between rounded-xl border px-4 text-left text-sm ${
                current.id === video.id ? "border-hot/50 bg-hot/10" : "border-white/10 hover:border-white/30"
              }`}
            >
              <span>{video.title}</span>
              <span className="text-gold">Play</span>
            </button>
          </li>
        ))}
      </ul>
      <ArtStrip names={stripSets.gaming} label="Cinema art strip" />
      </div>
    </section>
  );
}
