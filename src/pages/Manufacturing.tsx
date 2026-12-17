import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { FeatureGrid } from "../components/ui/FeatureGrid";
import { ResponsiveImage } from "../components/ui/ResponsiveImage";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { manufacturingPage as mfg } from "../data/pages";
import { manufacturingPhotos } from "../data/images";
import type { ImageAsset } from "../data/images";

const processSteps: { title: string; body: string; image: ImageAsset }[] = [
  {
    title: "Cutting & profiling",
    body: "Raw steel is cut, punched and profiled to the approved dimensions.",
    image: manufacturingPhotos.cutting,
  },
  {
    title: "Welding",
    body: "Sections are welded into structural assemblies by trained operators.",
    image: manufacturingPhotos.welding,
  },
  {
    title: "Galvanising",
    body: "Finished steel is galvanised for long-term corrosion resistance.",
    image: manufacturingPhotos.galvanising,
  },
  {
    title: "Board assembly",
    body: "Distribution boards are assembled with breakers, SPDs and wiring.",
    image: manufacturingPhotos.boardAssembly,
  },
  {
    title: "Inspection & QC",
    body: "Every piece is measured and checked before it clears the floor.",
    image: manufacturingPhotos.inspection,
  },
  {
    title: "Packing & dispatch",
    body: "Components are packed, strapped and dispatched to site on schedule.",
    image: manufacturingPhotos.dispatch,
  },
];

export function Manufacturing() {
  return (
    <>
      <PageHeader {...mfg.header} />

      {/* What we produce */}
      <Section tone="light" className="pt-10 sm:pt-12">
        <Reveal className="mb-12">
          <Kicker>{mfg.produceEyebrow}</Kicker>
        </Reveal>
        <FeatureGrid items={mfg.produce} tone="light" columns={3} />
      </Section>

      {/* From steel to site — process section */}
      <Section tone="dark">
        <Reveal className="mb-10">
          <Kicker tone="dark" className="mb-6">From steel to site</Kicker>
          <h2 className="max-w-[20ch] font-display text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.04] tracking-[-0.02em] text-peach [text-wrap:balance]">
            Six steps, one roof.
          </h2>
        </Reveal>

        {/* Wide floor image */}
        <Reveal className="mb-10">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-ink-2">
            <ResponsiveImage
              {...manufacturingPhotos.floorWide}
              sizes="(min-width: 1248px) 1200px, calc(100vw - 48px)"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Process grid — desktop: 3-col cards; mobile: compact row layout */}
        {/* Desktop grid */}
        <RevealGroup className="hidden gap-6 sm:grid-cols-2 md:grid lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <RevealItem key={step.title}>
              <div className="overflow-hidden rounded-2xl bg-ink-2">
                <div className="aspect-square overflow-hidden">
                  <ResponsiveImage
                    {...step.image}
                    sizes="(min-width: 1248px) 370px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, calc(100vw - 48px)"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="tnum font-display text-sm font-semibold text-sun">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-[1.1rem] font-bold leading-tight text-peach">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-peach/70">
                    {step.body}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Mobile: compact horizontal layout */}
        <RevealGroup className="flex flex-col gap-4 md:hidden">
          {processSteps.map((step, i) => (
            <RevealItem key={step.title}>
              <div className="flex gap-4 rounded-2xl bg-ink-2 p-3">
                <div className="h-24 w-24 flex-none overflow-hidden rounded-xl">
                  <ResponsiveImage
                    {...step.image}
                    sizes="96px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center py-1">
                  <span className="tnum font-display text-xs font-semibold text-sun">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-0.5 font-display text-[1rem] font-bold leading-tight text-peach">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[0.85rem] leading-snug text-peach/70">
                    {step.body}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <p className="mt-6 text-[0.78rem] text-ink-muted">Representative images.</p>
        </Reveal>
      </Section>

      {/* The in-house advantage */}
      <Section tone="light">
        <Reveal className="mb-12 max-w-[40ch]">
          <Kicker className="mb-6">
            {mfg.advantageEyebrow}
          </Kicker>
          <h2 className="font-display text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink [text-wrap:balance]">
            Owning the line is the advantage.
          </h2>
        </Reveal>
        <FeatureGrid items={mfg.advantage} tone="light" columns={3} />
        {import.meta.env.DEV && (
          <Reveal className="mt-12 max-w-[60ch] border-t border-[var(--hairline-strong)] pt-6 text-[0.95rem] italic text-ink-muted">
            {mfg.advantagePlaceholder}
          </Reveal>
        )}
      </Section>

      {/* Quality */}
      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <Kicker className="mb-6">{mfg.quality.eyebrow}</Kicker>
            <h2 className="font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink [text-wrap:balance]">
              {mfg.quality.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end gap-6">
            <p className="max-w-[56ch] text-[1.125rem] leading-relaxed text-ink/80 [text-wrap:pretty]">
              {mfg.quality.body}
            </p>
            {import.meta.env.DEV && (
              <p className="max-w-[56ch] text-[0.95rem] italic text-ink-muted">
                {mfg.quality.placeholder}
              </p>
            )}
          </Reveal>
        </div>
      </Section>

      <FeaturedCta
        headline={mfg.cta.headline}
        primaryCta={mfg.cta.primaryCta}
        secondaryCta={{ label: "Our products", to: "/products" }}
      />
    </>
  );
}
