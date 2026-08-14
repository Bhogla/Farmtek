import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { processSteps } from "../../data/homeSections";

/** NEW — How We Work: a 5-step timeline reusing the 01/02 number pattern.
 *  Horizontal row on desktop, stacked on mobile. */
export function HowWeWork() {
  return (
    <Section tone="light" id="process">
      <Reveal className="mb-12 max-w-[46ch]">
        <Kicker className="mb-5">How We Work</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          From enquiry to dispatch.
        </h2>
      </Reveal>

      <RevealGroup className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
        {processSteps.map((step, i) => (
          <RevealItem
            key={step.title}
            className="flex flex-col gap-3 border-t-2 border-ink pt-5"
          >
            <span className="tnum font-display text-sm font-semibold text-farmtek-red">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-[1.15rem] font-bold leading-tight tracking-[-0.01em] text-ink">
              {step.title}
            </h3>
            <p className="text-[0.92rem] leading-relaxed text-ink/65">
              {step.body}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
