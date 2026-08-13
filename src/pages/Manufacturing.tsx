import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal } from "../components/ui/Reveal";
import { FeatureGrid } from "../components/ui/FeatureGrid";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { manufacturingPage as mfg } from "../data/pages";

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

      {/* The in-house advantage — dark band */}
      <Section tone="dark">
        <Reveal className="mb-12 max-w-[40ch]">
          <Kicker tone="dark" className="mb-6">
            {mfg.advantageEyebrow}
          </Kicker>
          <h2 className="font-display text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.04] tracking-[-0.02em] text-peach [text-wrap:balance]">
            Owning the line is the advantage.
          </h2>
        </Reveal>
        <FeatureGrid items={mfg.advantage} tone="dark" columns={3} />
        <Reveal className="mt-12 max-w-[60ch] border-t border-[var(--hairline-dark)] pt-6 text-[0.95rem] italic text-ink-muted">
          {mfg.advantagePlaceholder}
        </Reveal>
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
            <p className="max-w-[56ch] text-[0.95rem] italic text-ink-muted">
              {mfg.quality.placeholder}
            </p>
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
