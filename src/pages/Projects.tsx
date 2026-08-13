import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { FeatureGrid } from "../components/ui/FeatureGrid";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { projectsPage } from "../data/pages";

export function Projects() {
  return (
    <>
      <PageHeader {...projectsPage.header} />

      {/* Why Farmtek for C&I */}
      <Section tone="light" className="pt-10 sm:pt-12">
        <Reveal className="mb-12">
          <Kicker>{projectsPage.whyEyebrow}</Kicker>
        </Reveal>
        <FeatureGrid items={projectsPage.why} tone="light" columns={2} />
      </Section>

      {/* Key figures — dark band, sun numbers */}
      <Section tone="dark">
        <Reveal className="mb-12">
          <Kicker tone="dark">Key figures</Kicker>
        </Reveal>
        <RevealGroup className="grid gap-px overflow-hidden rounded-2xl border border-[var(--hairline-dark)] bg-[var(--hairline-dark)] sm:grid-cols-3">
          {projectsPage.figures.map((f) => (
            <RevealItem
              key={f.label}
              className="flex flex-col gap-4 bg-ink px-7 py-10"
            >
              <span className="font-display text-[clamp(48px,7vw,80px)] font-extrabold leading-none tracking-[-0.03em] text-sun">
                {f.value}
              </span>
              <span className="max-w-[24ch] text-[1rem] leading-relaxed text-peach/75">
                {f.label}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Segments */}
      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <Kicker className="mb-6">{projectsPage.segmentsEyebrow}</Kicker>
            <h2 className="font-display text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Built to fit how C&amp;I plants are actually laid out.
            </h2>
          </Reveal>
          <div className="flex flex-col justify-end gap-6">
            <RevealGroup as="ul" className="flex flex-col">
              {projectsPage.segments.map((s) => (
                <RevealItem
                  as="li"
                  key={s}
                  className="flex items-center gap-4 border-b border-[var(--hairline-strong)] py-5 font-display text-[clamp(20px,2.4vw,28px)] font-semibold tracking-[-0.01em] text-ink"
                >
                  <span className="h-2.5 w-2.5 flex-none rounded-full bg-farmtek-red" aria-hidden />
                  {s}
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal className="text-[0.95rem] italic text-ink-muted">
              {projectsPage.segmentsPlaceholder}
            </Reveal>
          </div>
        </div>
      </Section>

      <FeaturedCta
        headline={projectsPage.cta.headline}
        primaryCta={projectsPage.cta.primaryCta}
        secondaryCta={projectsPage.cta.secondaryCta}
      />
    </>
  );
}
