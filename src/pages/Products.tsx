import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { ProductCard } from "../components/ProductCard";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { products } from "../data/products";
import { productsPage } from "../data/pages";

export function Products() {
  const featured = products.find((p) => p.featured);
  const rest = products.filter((p) => !p.featured);

  return (
    <>
      <PageHeader {...productsPage.header} />

      <Section tone="light" className="pt-10 sm:pt-12">
        {/* Featured product = the single hard-edged red card */}
        {featured && (
          <Reveal className="mb-6">
            <ProductCard product={featured} />
          </Reveal>
        )}

        {/* Remaining lines */}
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <RevealItem key={p.slug}>
              <ProductCard product={p} />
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
            <p className="max-w-[52ch] text-[0.95rem] italic text-ink-muted">
              {productsPage.quality.placeholder}
            </p>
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
