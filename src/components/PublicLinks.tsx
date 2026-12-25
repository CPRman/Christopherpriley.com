import { publicLinks } from "../media";
import { ArtStrip, stripSets } from "./ArtBits";
import { Eyebrow } from "./ui";

const links = [
  { label: "@CPRman", href: publicLinks.youtube_cprman, note: "Aviation, drone, off-road, jade, and adventure films" },
  { label: "@civilxmusic", href: publicLinks.youtube_civilx, note: "CiViLX music videos and story films" },
  { label: "Spotify", href: publicLinks.spotify, note: "CiViLX artist page" },
  { label: "Apple Music", href: publicLinks.apple_music, note: "CiViLX catalog" },
  { label: "Bandcamp", href: publicLinks.bandcamp, note: "CiViLX releases" },
  { label: "Mixcloud", href: publicLinks.mixcloud, note: "CiViLX mixes and radio archives" },
  { label: "ReverbNation", href: publicLinks.reverbnation, note: "CiViLX artist page" },
  { label: "Gem Stone Wood", href: publicLinks.gem_stone_wood, note: "Minerals, jade, and the lapidary shop" },
  { label: "Gem Stone Wood Facebook", href: publicLinks.gem_stone_wood_facebook, note: "Local minerals and jade" },
  { label: "DJ CiViLX", href: publicLinks.civilx_facebook, note: "CiViLX on Facebook" },
  { label: "Genisly", href: publicLinks.genisly, note: "Independent software from the Pacific Northwest · genisly.com" },
  { label: "Chris Coder", href: publicLinks.chris_coder, note: "Programming lab · cc.genisly.com" },
  { label: "GemTrail", href: publicLinks.gemtrail, note: "Field maps · gt.genisly.com" },
  { label: "CiViLX Video Studio", href: publicLinks.civilx_video_studio, note: "Video studio · cvs.genisly.com" },
  { label: "BASES", href: publicLinks.bases, note: "Fight for the Way Home" },
  { label: "ECHOES", href: publicLinks.echoes, note: "Off-road simulator experiment archive" },
  { label: "GitHub", href: publicLinks.github, note: "CPRman" },
];

export function PublicLinks() {
  return (
    <section id="links" className="band" aria-labelledby="links-title">
      <ArtStrip names={stripSets.sitepix} label="Public links art strip" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Eyebrow index="09">Public projects</Eyebrow>
        <h2 id="links-title" className="display mt-4 text-5xl md:text-7xl">
          Find the work
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="plate block h-full p-5 transition hover:border-gold/40"
              >
                <span className="display text-3xl text-gold">{link.label}</span>
                <span className="mt-2 block text-sm text-muted">{link.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
