import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { PlaceholderImg } from "../ui/PlaceholderImg";
import { manufacturingSection as m } from "../../data/homeSections";

/** NEW — Manufacturing (home section). Dark band: photo collage left, copy +
 *  stat list right. Distinct from the standalone /manufacturing page. */
export function Manufacturing() {
  return (
    <Section tone="dark" id="manufacturing">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo collage */}
        <RevealGroup className="grid grid-cols-2 gap-3">
          {/* PLACEHOLDER: client to replace — {m.photos[0].alt} */}
          <RevealItem className="col-span-2 aspect-[16/9] overflow-hidden rounded-2xl bg-ink-2">
            <PlaceholderImg photoId={m.photos[0].photoId} alt={m.photos[0].alt} />
          </RevealItem>
          {/* PLACEHOLDER: client to replace — {m.photos[1].alt} */}
          <RevealItem className="aspect-square overflow-hidden rounded-2xl bg-ink-2">
            <PlaceholderImg photoId={m.photos[1].photoId} alt={m.photos[1].alt} width={700} />
          </RevealItem>
          {/* PLACEHOLDER: client to replace — {m.photos[2].alt} */}
          <RevealItem className="aspect-square overflow-hidden rounded-2xl bg-ink-2">
            <PlaceholderImg photoId={m.photos[2].photoId} alt={m.photos[2].alt} width={700} />
          </RevealItem>
        </RevealGroup>

        {/* Copy + stats */}
        <div className="flex flex-col justify-center">
          <Reveal>
            <Kicker tone="dark" className="mb-6">
              Manufacturing
            </Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-[clamp(28px,4vw,46px)] font-bold leading-[1.03] tracking-[-0.02em] text-peach">
              Built under one roof.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-relaxed text-peach/75 [text-wrap:pretty]">
              {m.body}
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--hairline-dark)] pt-8">
            {m.stats.map((s) => (
              <RevealItem key={s.label}>
                <div className="tnum font-display text-[clamp(20px,2.4vw,28px)] font-extrabold leading-none tracking-[-0.02em] text-sun">
                  {s.value}
                </div>
                <div className="mt-2 text-[0.85rem] leading-snug text-peach/60">
                  {s.label}
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
