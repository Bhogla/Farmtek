import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal } from "../ui/Reveal";
import { positioning } from "../../data/home";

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
      {/* The four product-line tiles that used to sit here now live once, in the
          new <Products /> section (dedup per the homepage expansion brief). */}
    </Section>
  );
}
