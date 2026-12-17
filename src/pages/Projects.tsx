import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { FeatureGrid } from "../components/ui/FeatureGrid";
import { ResponsiveImage } from "../components/ui/ResponsiveImage";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { projectsPage } from "../data/pages";
import { industryPhotos } from "../data/images";
import type { ImageAsset } from "../data/images";

const industries: { title: string; body: string; image: ImageAsset }[] = [
  {
    title: "Manufacturing units",
    body: "Rooftop and ground-mount structures sized for factory-scale loads and long roof spans.",
    image: industryPhotos.manufacturing,
  },
  {
    title: "Warehouses & logistics",
    body: "Lightweight mounting systems for large metal-sheet roofs common in logistics parks.",
    image: industryPhotos.warehouse,
  },
  {
    title: "Cold storage",
    body: "High-load structures and distribution boards engineered for energy-intensive cold chains.",
    image: industryPhotos.coldStorage,
  },
  {
    title: "Hospitals",
    body: "Reliable power-distribution hardware for facilities where uptime is critical.",
    image: industryPhotos.hospital,
  },
  {
    title: "Educational campuses",
    body: "Rooftop and carport structures suited to multi-building campus layouts.",
    image: industryPhotos.campus,
  },
  {
    title: "Commercial complexes",
    body: "Mounting and electrical hardware for malls, office parks and mixed-use developments.",
    image: industryPhotos.commercial,
  },
];

function IndustryCard({ ind }: { ind: (typeof industries)[number] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised">
      <div className="aspect-[3/2] max-md:aspect-[16/10] overflow-hidden">
        <ResponsiveImage
          {...ind.image}
          sizes="(min-width: 1248px) 370px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, calc(100vw - 48px)"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-[1.1rem] font-bold leading-tight text-ink">
          {ind.title}
        </h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink/70">
          {ind.body}
        </p>
      </div>
    </div>
  );
}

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

      {/* Industries we serve */}
      <Section tone="soft">
        <Reveal className="mb-12 max-w-[46ch]">
          <Kicker className="mb-5">Industries we serve</Kicker>
          <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            Hardware for every C&I segment.
          </h2>
        </Reveal>

        {/* Desktop: grid */}
        <RevealGroup className="hidden gap-6 sm:grid-cols-2 md:grid lg:grid-cols-3">
          {industries.map((ind) => (
            <RevealItem key={ind.title}>
              <IndustryCard ind={ind} />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Mobile: horizontal swipe */}
        <Reveal>
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:hidden">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="w-[85%] flex-none snap-start"
              >
                <IndustryCard ind={ind} />
              </div>
            ))}
          </div>
        </Reveal>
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
            {import.meta.env.DEV && (
              <Reveal className="text-[0.95rem] italic text-ink-muted">
                {projectsPage.segmentsPlaceholder}
              </Reveal>
            )}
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
