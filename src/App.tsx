import { useCallback, useEffect, useState } from "react";
import type { Playable } from "./content";
import { ArchiveTimeline } from "./components/ArchiveTimeline";
import { Biography } from "./components/Biography";
import { CinemaHub } from "./components/CinemaHub";
import { DroneInterlude } from "./components/DroneInterlude";
import { FatherTribute } from "./components/FatherTribute";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { GraffitiVault } from "./components/GraffitiVault";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ParticleField } from "./components/ParticleField";
import { PhotoGallery } from "./components/PhotoGallery";
import { Player } from "./components/Player";
import { ProjectUniverse } from "./components/ProjectUniverse";
import { PublicLinks } from "./components/PublicLinks";
import { Reel } from "./components/Reel";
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
      <Header />
      <main id="content">
        <Hero />
        <WheatpasteWall />
        <Biography />
        <ProjectUniverse />
        <Works onPlay={setVideo} />
        <DroneInterlude />
        <PhotoGallery />
        <GraffitiVault />
        <CinemaHub onPlay={setVideo} />
        <FatherTribute onPlay={setVideo} />
        <Timeline />
        <ArchiveTimeline />
        <Gallery onPlay={setVideo} />
        <Reel />
        <PublicLinks />
      </main>
      <Footer />
      <Player video={video} onClose={close} />
    </>
  );
}
