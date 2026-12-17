import { Quote } from "lucide-react";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { testimonials, clientLogos } from "../../data/homeSections";

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised p-7">
      <Quote size={26} className="text-farmtek-red" aria-hidden />
      <p className="mt-4 flex-1 text-[1.02rem] leading-relaxed text-ink/85 [text-wrap:pretty]">
        {t.quote}
      </p>
      <div className="mt-6 border-t border-[var(--hairline-strong)] pt-4">
        <div className="font-display text-[1rem] font-semibold text-ink">
          {t.name}
        </div>
        <div className="text-[0.88rem] text-ink/55">
          {t.role} · {t.company}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <Section tone="light" id="clients">
      <Reveal className="mb-12 max-w-[46ch]">
        <Kicker className="mb-5">Clients</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          Trusted by EPCs and developers.
        </h2>
      </Reveal>

      {/* Desktop: grid */}
      <RevealGroup className="hidden gap-6 md:grid md:grid-cols-3">
        {testimonials.map((t) => (
          <RevealItem key={t.quote}>
            <TestimonialCard t={t} />
          </RevealItem>
        ))}
      </RevealGroup>

      {/* Mobile: horizontal swipe */}
      <Reveal>
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:hidden">
          {testimonials.map((t) => (
            <div
              key={t.quote}
              className="w-[85%] flex-none snap-start"
            >
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      </Reveal>

      {/* Client logos */}
      <RevealGroup className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 border-t border-[var(--hairline-strong)] pt-10">
        {clientLogos.map((name) => (
          <RevealItem
            key={name}
            className="font-display text-[1.1rem] font-bold uppercase tracking-[0.02em] text-ink/35"
          >
            {name}
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
