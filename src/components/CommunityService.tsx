import { fineArt } from "../fineArt";
import { murals } from "../murals";
import { ArtPortal } from "./ArtPortal";
import { DigDeeper } from "./DigDeeper";
import { ScrollReveal } from "./ScrollReveal";
import { Eyebrow } from "./ui";
import { SprayArrow } from "./ZineMarks";

export function CommunityService() {
  return (
    <section id="community" className="world-stage relative isolate overflow-hidden" aria-labelledby="community-title">
      <ArtPortal art={fineArt["pacific-wave-seattle"]} tone="soft-light" intensity="veil" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <ScrollReveal>
          <div className="copy-scrim inline-block max-w-4xl p-4 md:p-5">
            <Eyebrow index="03">Community & service</Eyebrow>
            <h2 id="community-title" className="display mt-4 max-w-4xl text-5xl md:text-7xl">
              The Everything Matters Foundation
            </h2>
            <SprayArrow className="mt-3" />
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)]">
          <ScrollReveal className="copy-scrim iridescent-frame space-y-4 p-5 text-lg leading-relaxed text-muted md:p-6">
            <p>
              Well before COVID, Christopher rallied his Scooter Bobomb community, volunteers, and nurse friends to take
              sanitary supplies and hot meals into Seattle streets that needed them. The nurse friends offered free
              checkups. The rest of the crew carried food, water, and the ordinary things that make a hard night a little
              more survivable.
            </p>
            <p>
              Where pre-cooked hot food was not legally allowed, they boiled huge pots of water and handed out Cup
              Noodles and other instant hot food. They went into tough spots even police avoided, including under I-5 near
              Georgetown. After the runs, Christopher took the volunteer crew to Kau Kau in Seattle’s International
              District.
            </p>
            <p className="font-serif text-xl leading-snug text-ivory md:text-2xl">
              The same ride community that filled downtown streets also showed up when the work was quieter and harder.
            </p>
            <DigDeeper label="Volunteers, nurse checkups, Georgetown nights, and Kau Kau">
              <ul className="space-y-2">
                <li>
                  The Everything Matters Foundation grew out of the Scooter Bobomb years: friends who already rode
                  together, plus volunteers who wanted to help.
                </li>
                <li>
                  His Facebook archive dates the work to 2013–2014, including the August 5, 2013 “Scooter Bobomb Give
                  Back Help The Homeless Ride II,” a September 2013 clothing drive, and an April 2014 run handing out
                  water and clothes.
                </li>
                <li>Nurse friends came along to offer free checkups while the crew handed out supplies.</li>
                <li>
                  Sanitary supplies and hot meals went first. When pre-cooked hot food could not legally be handed out,
                  the crew boiled huge pots of water for Cup Noodles and instant hot food.
                </li>
                <li>
                  The routes included tough spots even police avoided, including under I-5 near Georgetown.
                </li>
                <li>
                  After those nights, Christopher took the volunteer crew to Kau Kau in Seattle’s International District.
                </li>
              </ul>
            </DigDeeper>
          </ScrollReveal>

          <ScrollReveal delay={120} className="hud-frame polaroid-card iridescent-frame p-4 md:p-5">
            <img
              src={murals["scooter-bobomb"].file}
              alt={murals["scooter-bobomb"].alt}
              width={1600}
              height={900}
              className="chromatic-frame w-full rounded-xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-faint">
              Scooter Bobomb was more than a ride handle. It was the crew that later carried food, water, and care into
              the city.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
