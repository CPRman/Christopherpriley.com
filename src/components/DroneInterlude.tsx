import { fineArt } from "../fineArt";
import { videoLoops } from "../media";
import { ArtPortal } from "./ArtPortal";
import { ArtStrip, stripSets } from "./ArtBits";
import { LoopVideo } from "./LoopVideo";
import { Marquee } from "./Marquee";

export function DroneInterlude() {
  return (
    <section id="aviation" className="relative isolate overflow-hidden" aria-labelledby="drone-title">
      <div className="absolute inset-0">
        <LoopVideo
          src={videoLoops.drone.file}
          poster={videoLoops.drone.poster}
          title={videoLoops.drone.title}
          className="h-full w-full object-cover"
        />
        <ArtPortal art={fineArt["pacific-wave-seattle"]} tone="soft-light" intensity="veil" />
        <div className="cinema-vignette absolute inset-0" />
      </div>
      <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-end px-4 py-16 md:px-8">
        <p className="marker text-xl text-cyan">Pacific Northwest & Hawaii</p>
        <h2 id="drone-title" className="display mt-3 max-w-4xl text-5xl md:text-8xl">
          Drone / Aviation / Film
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Captain Christopher flies the San Juans, Mt. Baker, Copalis Beach, and the Cascades. Drone Life takes the same
          eye higher, from Northwest weather to later Hawaii trips. The longer catalog counts wait in the gallery notes.
        </p>
      </div>
      <Marquee
        items={["DRONE LIFE", "CAPTAIN CHRISTOPHER", "4K60", "8K60 HAWAII", "OCEAN SHORES", "SAN JUAN ISLANDS", "MT. BAKER"]}
      />
      <ArtStrip names={stripSets.ride} label="Aviation and ride stickers" />
    </section>
  );
}
