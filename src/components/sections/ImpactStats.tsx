import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { CountUp } from "../ui/CountUp";
import { impactStats } from "../../data/homeSections";

export function ImpactStats() {
  const total = impactStats.length;

  return (
    <Section tone="dark" id="impact" className="max-md:hidden">
      <Reveal className="mb-12 max-w-[46ch]">
        <Kicker tone="dark" className="mb-5">
          Impact
        </Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-peach">
          Built, supplied, delivered.
        </h2>
      </Reveal>

      <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
        {impactStats.map((s, i) => (
          <RevealItem
            key={s.label}
            className={i === total - 1 && total % 2 !== 0 ? "col-span-2 sm:col-span-1" : ""}
          >
            <CountUp
              value={s.value}
              prefix={s.prefix}
              suffix={s.suffix}
              className="tnum block font-display text-[clamp(40px,6vw,68px)] font-extrabold leading-none tracking-[-0.03em] text-sun"
            />
            <div className="mt-3 text-[0.9rem] font-medium leading-snug text-peach/60">
              {s.label}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
