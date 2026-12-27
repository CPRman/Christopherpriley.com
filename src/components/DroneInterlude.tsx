import { fineArt } from "../fineArt";
import { videoLoops } from "../media";
import { ArtPortal } from "./ArtPortal";
import { ArtStrip, stripSets } from "./ArtBits";
import { DigDeeper } from "./DigDeeper";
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
        <div className="copy-scrim drone-copy max-w-3xl p-5 md:p-6">
        <p className="marker text-xl text-cyan">Pacific Northwest & Hawaii</p>
        <h2 id="drone-title" className="display mt-3 max-w-4xl text-5xl md:text-8xl">
          Drone / Aviation / Film
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Captain Christopher is a personal handle on the flying films: San Juans, Mt. Baker, Copalis Beach, and the
          Cascades. Drone Life takes the same eye higher, from Northwest weather to later Hawaii trips. The longer
          catalog counts wait in the gallery notes.
        </p>
        <div className="mt-5 max-w-2xl">
          <DigDeeper label="Flight school, the handle, and the later geology turn">
            <ul className="space-y-2">
              <li>
                After a life-altering event, he put a 30-year IT business on hold and went back to flight school, after
                tens of thousands of simulator hours. His line from those years: “I fly like a bird, swim like a fish.”
              </li>
              <li>Six months in, he closed the IT business: “I’ll never do IT again!!!”</li>
              <li>
                He trained at Regal Air Flight School, starting in September 2019, and earned his Part 61 Private
                Pilot License in April 2021. He flies regularly, and he is also certified as an FAA Part 107 drone
                pilot, dated December 2024. Captain Christopher is a personal title for the films.
              </li>
              <li>
                He then took geology at the University of Washington online and never looked back, prospecting local
                Washington minerals with his Jeep and dirt bikes.
              </li>
            </ul>
          </DigDeeper>
        </div>
        </div>
      </div>
      <Marquee
        items={["DRONE LIFE", "CAPTAIN CHRISTOPHER", "4K60", "8K60 HAWAII", "OCEAN SHORES", "SAN JUAN ISLANDS", "MT. BAKER"]}
      />
      <ArtStrip names={stripSets.ride} label="Aviation and ride stickers" />
    </section>
  );
}
