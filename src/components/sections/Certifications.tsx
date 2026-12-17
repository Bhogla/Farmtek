import { ShieldCheck } from "lucide-react";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { certifications, warrantyLine } from "../../data/homeSections";

/** NEW — Certifications & Standards. Grayscale name-chip placeholders on cream.
 *  PLACEHOLDER: swap chips for the client's real certification logos. */
export function Certifications() {
  return (
    <Section tone="soft" id="certifications">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <Reveal>
          <Kicker className="mb-5">Certifications</Kicker>
          <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            Made to standard.
          </h2>
          <p className="mt-5 flex items-start gap-2.5 text-[1rem] leading-relaxed text-ink/70">
            <ShieldCheck size={20} className="mt-0.5 flex-none text-farmtek-red" aria-hidden />
            {/* PLACEHOLDER: confirm exact warranty terms */}
            {warrantyLine}
          </p>
        </Reveal>

        {/* PLACEHOLDER: replace name chips with the client's real certification logos */}
        <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {certifications.map((c) => (
            <RevealItem
              key={c.name}
              className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised px-4 py-7 text-center grayscale transition-all duration-300 hover:grayscale-0"
            >
              <span className="font-display text-[1.25rem] font-extrabold tracking-[-0.01em] text-ink/70">
                {c.name}
              </span>
              <span className="text-[0.8125rem] leading-snug text-ink/45">
                {c.note}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
