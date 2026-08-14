import { useState } from "react";
import { Plus } from "lucide-react";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal } from "../ui/Reveal";
import { faqs } from "../../data/homeSections";
import { cx } from "../../lib/cx";

/** NEW — FAQ accordion. Single-open, keyboard-accessible; the answer expands
 *  via a grid-rows transition (collapses instantly under reduced motion). */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section tone="light" id="faq">
      <Reveal className="mb-12 max-w-[46ch]">
        <Kicker className="mb-5">FAQ</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          Questions buyers ask.
        </h2>
      </Reveal>

      <Reveal className="mx-auto max-w-[820px] border-t border-[var(--hairline-strong)]">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="border-b border-[var(--hairline-strong)]">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-btn-${i}`}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-farmtek-red"
                >
                  <span className="font-display text-[clamp(1.05rem,2vw,1.3rem)] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {item.q}
                  </span>
                  <span
                    className={cx(
                      "flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] text-ink transition-transform duration-300",
                      isOpen && "rotate-45 border-farmtek-red bg-farmtek-red text-white",
                    )}
                    style={{ transitionTimingFunction: "var(--ease-out-quint)" }}
                    aria-hidden
                  >
                    <Plus size={18} />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-btn-${i}`}
                className="grid transition-[grid-template-rows] duration-300"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transitionTimingFunction: "var(--ease-out-quint)",
                }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[68ch] pb-6 pr-12 text-[1rem] leading-relaxed text-ink/70">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}
