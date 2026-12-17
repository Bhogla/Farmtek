import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { FeatureGrid } from "../components/ui/FeatureGrid";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { LeadershipSection } from "../components/sections/LeaderProfile";
import { Recognition } from "../components/sections/Recognition";
import { Gallery } from "../components/sections/Gallery";
import { about } from "../data/pages";
import { company } from "../data/company";

const facts = [
  { label: "Registered entity", value: company.legalName },
  { label: "Directors", value: company.directors.join(" · ") },
  { label: "CIN", value: company.cin, mono: true },
  { label: "Based in", value: `${company.address.city}, ${company.address.state}` },
  { label: "Registered address", value: company.address.line },
];

export function About() {
  return (
    <>
      <PageHeader {...about.header} />

      {/* Approach */}
      <Section tone="light" className="pt-10 sm:pt-12">
        <Reveal className="mb-12">
          <Kicker>{about.approachEyebrow}</Kicker>
        </Reveal>
        <FeatureGrid items={about.approach} tone="light" columns={3} />
      </Section>

      {/* Company facts — dark band, sun accents on labels */}
      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <Kicker tone="dark" className="mb-6">
              Company facts
            </Kicker>
            <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-peach">
              A registered manufacturer, on the record.
            </h2>
          </Reveal>

          <RevealGroup as="ul" className="flex flex-col">
            {facts.map((f) => (
              <RevealItem
                as="li"
                key={f.label}
                className="grid grid-cols-1 gap-1 border-b border-[var(--hairline-dark)] py-5 sm:grid-cols-[minmax(160px,0.5fr)_1fr] sm:gap-6 sm:py-6"
              >
                <span className="kicker kicker--dark">{f.label}</span>
                <span
                  className={`text-[1.1rem] font-medium text-peach ${f.mono ? "tnum" : ""}`}
                >
                  {f.value}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Mission */}
      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <Kicker className="mb-6">{about.mission.eyebrow}</Kicker>
            <h2 className="font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-[1.02] tracking-[-0.02em] text-ink [text-wrap:balance]">
              {about.mission.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end gap-6">
            <p className="max-w-[58ch] text-[1.125rem] leading-relaxed text-ink/80 [text-wrap:pretty]">
              {about.mission.body}
            </p>
            {import.meta.env.DEV && (
              <p className="max-w-[58ch] border-l-0 text-[0.95rem] italic text-ink-muted">
                {about.mission.placeholder}
              </p>
            )}
          </Reveal>
        </div>
      </Section>

      <LeadershipSection />
      <Recognition />
      <Gallery />

      <FeaturedCta
        headline={about.cta.headline}
        primaryCta={about.cta.primaryCta}
        secondaryCta={about.cta.secondaryCta}
      />
    </>
  );
}
