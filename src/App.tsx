import { useCallback, useEffect, useState } from "react";
import type { Playable } from "./content";
import { ArchiveTimeline } from "./components/ArchiveTimeline";
import { Biography } from "./components/Biography";
import { BookFeature } from "./components/BookFeature";
import { ChapterBar } from "./components/ChapterBar";
import { ChapterShell } from "./components/ChapterShell";
import { CommunityService } from "./components/CommunityService";
import { CinemaHub } from "./components/CinemaHub";
import { DroneInterlude } from "./components/DroneInterlude";
import { FatherTribute } from "./components/FatherTribute";
import { FeaturedFilms } from "./components/FeaturedFilms";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { GraffitiVault } from "./components/GraffitiVault";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PaintDivider } from "./components/PaintDivider";
import { ParticleField } from "./components/ParticleField";
import { PhotoGallery } from "./components/PhotoGallery";
import { Player } from "./components/Player";
import { ProjectUniverse } from "./components/ProjectUniverse";
import { PublicLinks } from "./components/PublicLinks";
import { Reel } from "./components/Reel";
import { StudioModes } from "./components/StudioModes";
import { Timeline } from "./components/Timeline";
import { WheatpasteWall } from "./components/WheatpasteWall";
import { Works } from "./components/Works";

export default function App() {
  const [video, setVideo] = useState<Playable | null>(null);
  const close = useCallback(() => setVideo(null), []);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <ParticleField />
      <div className="grain" aria-hidden="true" />
      <div className="halftone" aria-hidden="true" />
      <Header />
      <ChapterBar />
      <main id="content">
        <Hero />
        <FeaturedFilms />
        <BookFeature />
        <PaintDivider kind="torn" />
        <ChapterShell numeral="CH. I" kicker="The wall">
          <WheatpasteWall />
        </ChapterShell>
        <PaintDivider kind="drip" />
        <ChapterShell numeral="CH. II" kicker="Origins">
          <Biography />
        </ChapterShell>
        <PaintDivider kind="stroke" />
        <ChapterShell numeral="CH. III" kicker="Service">
          <CommunityService />
        </ChapterShell>
        <PaintDivider kind="stroke" flip />
        <ChapterShell numeral="CH. IV" kicker="Universe">
          <ProjectUniverse />
        </ChapterShell>
        <PaintDivider kind="torn" flip />
        <ChapterShell numeral="CH. V" kicker="Works">
          <Works onPlay={setVideo} />
        </ChapterShell>
        <PaintDivider kind="drip" flip />
        <ChapterShell numeral="CH. VI" kicker="Flight">
          <DroneInterlude />
        </ChapterShell>
        <PaintDivider kind="stroke" />
        <ChapterShell numeral="CH. VII" kicker="Stills">
          <PhotoGallery />
        </ChapterShell>
        <PaintDivider kind="torn" />
        <ChapterShell numeral="CH. VIII" kicker="Vault">
          <GraffitiVault />
        </ChapterShell>
        <PaintDivider kind="drip" />
        <ChapterShell numeral="CH. IX" kicker="Cinema">
          <CinemaHub onPlay={setVideo} />
        </ChapterShell>
        <PaintDivider kind="stroke" flip />
        <ChapterShell numeral="CH. X" kicker="Father">
          <FatherTribute onPlay={setVideo} />
        </ChapterShell>
        <PaintDivider kind="torn" flip />
        <ChapterShell numeral="CH. XI" kicker="Record">
          <Timeline />
          <ArchiveTimeline />
          <Gallery onPlay={setVideo} />
        </ChapterShell>
        <PaintDivider kind="drip" flip />
        <ChapterShell numeral="CH. XII" kicker="Reel">
          <Reel />
          <PublicLinks />
        </ChapterShell>
      </main>
      <PaintDivider kind="stroke" />
      <Footer />
      <Player video={video} onClose={close} />
      <StudioModes />
    </>
  );
}
