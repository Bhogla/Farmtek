import { RevealGroup, RevealItem } from "../ui/Reveal";
import { trustStats } from "../../data/homeSections";
import { CountUp } from "../ui/CountUp";

/** NEW — Trust strip: a thin band of quick numbers directly under the hero.
 *  Peach band — matches the canvas of the section below (Products) rather
 *  than the hero's dark sage backdrop. Big red number + small caption.
 *  Values are PLACEHOLDER. Four stats, split 2×2 on mobile / 1×4 from sm up. */
export function TrustStrip() {
  return (
    <section className="bg-peach px-6 py-10 sm:py-12">
      <RevealGroup
        as="ul"
        className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
      >
        {trustStats.map((s) => (
          <RevealItem as="li" key={s.label} className="text-center sm:text-left">
            <CountUp
              value={s.value}
              prefix={s.prefix}
              suffix={s.suffix}
              className="tnum block font-display text-[clamp(30px,4vw,44px)] font-extrabold leading-none tracking-[-0.02em] text-farmtek-red"
            />
            <div className="mt-2 text-[0.9rem] font-medium leading-snug text-ink/70">
              {s.label}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
