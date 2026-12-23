import { useCallback, useEffect, useState } from "react";
import type { Playable } from "./content";
import { ArchiveTimeline } from "./components/ArchiveTimeline";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Player } from "./components/Player";
import { Reel } from "./components/Reel";
import { Timeline } from "./components/Timeline";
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
      <Header />
      <main id="content">
        <Hero />
        <Timeline />
        <ArchiveTimeline />
        <Works onPlay={setVideo} />
        <Gallery onPlay={setVideo} />
        <Reel />
      </main>
      <Footer />
      <Player video={video} onClose={close} />
    </>
  );
}
