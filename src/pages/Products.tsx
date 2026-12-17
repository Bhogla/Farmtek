import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { ProductCard } from "../components/ProductCard";
import { ResponsiveImage } from "../components/ui/ResponsiveImage";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { products } from "../data/products";
import { productsPage } from "../data/pages";
import { structurePhotos } from "../data/images";
import type { ImageAsset } from "../data/images";

const structureTypes: { title: string; body: string; image: ImageAsset }[] = [
  {
    title: "RCC / flat rooftop",
    body: "Elevated frames on concrete rooftops, angled for optimal generation on flat commercial buildings.",
    image: structurePhotos.rccRooftop,
  },
  {
    title: "Metal-sheet shed roof",
    body: "Flush-mounted or rail-based systems for sloped industrial sheds and warehouse roofs.",
    image: structurePhotos.metalShed,
  },
  {
    title: "Ground mount",
    body: "Fixed-tilt or seasonal-adjust frames for open-land solar farms and captive plants.",
    image: structurePhotos.groundMount,
  },
  {
    title: "Carport",
    body: "Elevated canopy structures that shelter vehicles while generating power overhead.",
    image: structurePhotos.carport,
  },
];

export function Products() {
  const featured = products.find((p) => p.featured);
  const rest = products.filter((p) => !p.featured);

  return (
    <>
      <PageHeader {...productsPage.header} />

      <Section tone="light" className="pt-10 sm:pt-12">
        {featured && (
          <Reveal className="mb-6">
            <ProductCard product={featured} />
          </Reveal>
        )}

        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <RevealItem key={p.slug}>
              <ProductCard product={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Structure types */}
      <Section tone="soft">
        <Reveal className="mb-12 max-w-[46ch]">
          <Kicker className="mb-5">Structure types</Kicker>
          <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            Engineered for every mounting scenario.
          </h2>
        </Reveal>
        <RevealGroup className="grid gap-6 sm:grid-cols-2">
          {structureTypes.map((s) => (
            <RevealItem key={s.title}>
              <div className="overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    {...s.image}
                    sizes="(min-width: 1248px) 580px, (min-width: 640px) 50vw, calc(100vw - 48px)"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-[1.15rem] font-bold leading-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/70">
                    {s.body}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Quality strip — dark band */}
      <Section tone="dark">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <Kicker tone="dark" className="mb-6">
              {productsPage.quality.eyebrow}
            </Kicker>
            <h2 className="font-display text-[clamp(30px,4.4vw,50px)] font-bold leading-[1.02] tracking-[-0.02em] text-peach [text-wrap:balance]">
              {productsPage.quality.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end gap-6">
            <p className="max-w-[52ch] text-[1.075rem] leading-relaxed text-peach/75 [text-wrap:pretty]">
              {productsPage.quality.body}
            </p>
            {import.meta.env.DEV && (
              <p className="max-w-[52ch] text-[0.95rem] italic text-ink-muted">
                {productsPage.quality.placeholder}
              </p>
            )}
          </Reveal>
        </div>
      </Section>

      <FeaturedCta
        headline={productsPage.cta.headline}
        primaryCta={productsPage.cta.primaryCta}
        tone="dark"
      />
    </>
  );
}
