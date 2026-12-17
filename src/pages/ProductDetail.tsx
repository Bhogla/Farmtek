import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Section } from "../components/ui/Section";
import { Kicker } from "../components/ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../components/ui/Reveal";
import { ButtonLink } from "../components/ui/Button";
import { ProductCard } from "../components/ProductCard";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { ResponsiveImage } from "../components/ui/ResponsiveImage";
import { products } from "../data/products";
import { productPhotos } from "../data/images";
import type { ImageAsset } from "../data/images";

const photoBySlug: Record<string, ImageAsset> = {
  "mounting-structures": productPhotos.mountingStructures,
  "acdb-dcdb": productPhotos.acdbDcdb,
  lighting: productPhotos.lighting,
  "custom-fabrication": productPhotos.customFabrication,
};

const isPending = (s: string) => s.includes("[PLACEHOLDER]");
const cleanSpec = (s: string) => s.replace(/\[PLACEHOLDER\]\s*/g, "").trim();

export function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const others = products.filter((p) => p.slug !== slug);
  const photo = slug ? photoBySlug[slug] : undefined;

  if (!product) {
    return (
      <Section tone="light" className="pt-28">
        <div className="py-16 text-center">
          <Kicker center className="mb-6 justify-center">
            Not found
          </Kicker>
          <h1 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-0.02em] text-ink">
            That product isn't here.
          </h1>
          <div className="mt-8 flex justify-center">
            <ButtonLink to="/products" variant="primary" arrow>
              Back to products
            </ButtonLink>
          </div>
        </div>
      </Section>
    );
  }

  const allPlaceholder = product.specs.every(isPending);

  return (
    <>
      {/* Header */}
      <section className="px-6 pb-6 pt-14 sm:pt-20">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <Link
              to="/products"
              className="link-underline inline-flex items-center gap-2 font-display text-sm font-semibold text-ink-muted hover:text-farmtek-red"
            >
              <ArrowLeft size={16} aria-hidden />
              All products
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal>
              <Kicker className="mb-6">{product.tag}</Kicker>
              <h1 className="max-w-[14ch] font-display text-[clamp(40px,6.5vw,80px)] font-extrabold leading-[0.98] tracking-[-0.025em] text-ink [text-wrap:balance]">
                {product.name}
              </h1>
              <p className="mt-6 max-w-[52ch] text-[1.15rem] leading-relaxed text-ink/80 [text-wrap:pretty]">
                {product.blurb}
              </p>
              <div className="mt-8">
                <ButtonLink to="/contact" variant="primary" arrow>
                  Discuss your requirement
                </ButtonLink>
              </div>
            </Reveal>

            <div className="flex flex-col gap-8">
              {photo && (
                <Reveal delay={0.05}>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-peach-soft">
                    <ResponsiveImage
                      {...photo}
                      sizes="(min-width: 1248px) 500px, (min-width: 768px) 40vw, calc(100vw - 48px)"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Reveal>
              )}

              <Reveal delay={0.1}>
                <div className="rounded-2xl bg-ink p-8 text-peach sm:p-10">
                  <Kicker tone="dark" className="mb-6">
                    Specifications
                  </Kicker>

                  {allPlaceholder ? (
                    <>
                      <p className="text-[1rem] leading-relaxed text-peach/80">
                        Detailed specifications are shared on request for your project.
                      </p>
                      <div className="mt-6">
                        <ButtonLink to="/contact" variant="primary" arrow>
                          Discuss your requirement
                        </ButtonLink>
                      </div>
                    </>
                  ) : (
                    <>
                      <ul className="flex flex-col">
                        {product.specs.map((s) => (
                          <li
                            key={s}
                            className="flex flex-col gap-2 border-b border-[var(--hairline-dark)] py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                          >
                            <span className="text-[1rem] text-peach/90">
                              {cleanSpec(s)}
                            </span>
                            {isPending(s) && (
                              <span className="w-fit flex-none rounded-full bg-ink-2 px-3 py-1 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-sun">
                                To be confirmed
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 text-[0.9rem] leading-relaxed text-ink-muted">
                        Detailed specifications are supplied on request and confirmed
                        against your project requirement.
                      </p>
                    </>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Other product lines */}
      <Section tone="light" className="pt-14 sm:pt-16">
        <Reveal className="mb-10">
          <Kicker>More from Farmtek</Kicker>
        </Reveal>
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <RevealItem key={p.slug}>
              <ProductCard product={{ ...p, featured: false }} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <FeaturedCta
        headline="Need this for a project?"
        primaryCta={{ label: "Get in touch", to: "/contact" }}
        secondaryCta={{ label: "All products", to: "/products" }}
      />
    </>
  );
}
