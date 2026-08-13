import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { positioning } from "../../data/home";
import { company } from "../../data/company";

export function Positioning() {
  return (
    <Section tone="dark">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <div>
          <Reveal>
            <Kicker tone="dark" className="mb-6">
              {positioning.eyebrow}
            </Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-[clamp(30px,4.4vw,50px)] font-bold leading-[1.03] tracking-[-0.02em] text-peach">
              {positioning.headline}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex items-end">
          <p className="max-w-[52ch] text-[1.075rem] leading-relaxed text-peach/75 [text-wrap:pretty]">
            {positioning.body}
          </p>
        </Reveal>
      </div>

      {/* Product-line strip — one roof, four lines */}
      <RevealGroup className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--hairline-dark)] bg-[var(--hairline-dark)] sm:grid-cols-4">
        {company.productLines.map((line, i) => (
          <RevealItem
            key={line}
            className="flex items-center gap-3 bg-ink px-5 py-6"
          >
            <span className="tnum font-display text-sm font-semibold text-sun">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-[1.05rem] font-semibold text-peach">
              {line}
            </span>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
