import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { ResponsiveImage } from "../ui/ResponsiveImage";
import { manufacturingSection as m } from "../../data/homeSections";
import { manufacturingPhotos } from "../../data/images";

export function Manufacturing() {
  return (
    <Section tone="dark" id="manufacturing">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo collage */}
        <RevealGroup className="grid grid-cols-2 gap-3">
          <RevealItem className="col-span-2 aspect-[16/9] overflow-hidden rounded-2xl bg-ink-2">
            <ResponsiveImage
              {...manufacturingPhotos.floorWide}
              sizes="(min-width: 1248px) 560px, (min-width: 768px) 50vw, calc(100vw - 48px)"
              className="h-full w-full object-cover"
            />
          </RevealItem>
          <RevealItem className="aspect-square overflow-hidden rounded-2xl bg-ink-2">
            <ResponsiveImage
              {...manufacturingPhotos.welding}
              sizes="(min-width: 1248px) 275px, (min-width: 768px) 25vw, calc(50vw - 30px)"
              className="h-full w-full object-cover"
            />
          </RevealItem>
          <RevealItem className="aspect-square overflow-hidden rounded-2xl bg-ink-2">
            <ResponsiveImage
              {...manufacturingPhotos.boardAssembly}
              sizes="(min-width: 1248px) 275px, (min-width: 768px) 25vw, calc(50vw - 30px)"
              className="h-full w-full object-cover"
            />
          </RevealItem>
          <RevealItem className="col-span-2">
            <p className="mt-1 text-[0.78rem] text-ink-muted">Representative images.</p>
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

          <RevealGroup className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--hairline-dark)] pt-8 min-[480px]:grid-cols-3">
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
