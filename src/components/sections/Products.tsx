import { Link } from "react-router";
import {
  ArrowUpRight,
  Download,
  PanelsTopLeft,
  Zap,
  Lightbulb,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { ResponsiveImage } from "../ui/ResponsiveImage";
import { products } from "../../data/products";
import { productSpecs } from "../../data/homeSections";
import { productPhotos } from "../../data/images";
import type { ImageAsset } from "../../data/images";
import { cx } from "../../lib/cx";

const iconBySlug: Record<string, LucideIcon> = {
  "mounting-structures": PanelsTopLeft,
  "acdb-dcdb": Zap,
  lighting: Lightbulb,
  "custom-fabrication": Wrench,
};

const photoBySlug: Record<string, ImageAsset> = {
  "mounting-structures": productPhotos.mountingStructures,
  "acdb-dcdb": productPhotos.acdbDcdb,
  lighting: productPhotos.lighting,
  "custom-fabrication": productPhotos.customFabrication,
};

export function Products() {
  return (
    <Section tone="light" id="products">
      <Reveal className="mb-12 max-w-[46ch]">
        <Kicker className="mb-5">Our Products</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          Four product lines, built in-house.
        </h2>
      </Reveal>

      {/* Four product tiles */}
      <RevealGroup className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => {
          const Icon = iconBySlug[p.slug] ?? PanelsTopLeft;
          return (
            <RevealItem key={p.slug}>
              <Link
                to={`/products/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised p-5 transition-colors duration-300 hover:border-farmtek-red sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <Icon size={26} strokeWidth={1.5} className="text-farmtek-red" aria-hidden />
                  <ArrowUpRight
                    size={20}
                    className="text-ink/40 transition-colors duration-300 group-hover:text-farmtek-red"
                    aria-hidden
                  />
                </div>
                <h3 className="mt-8 font-display text-[1.2rem] font-bold leading-tight tracking-[-0.01em] text-ink">
                  {p.name}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/70">
                  {p.blurb}
                </p>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>

      {/* Alternating image + spec blocks */}
      <div className="mt-16 flex flex-col gap-14 sm:mt-20 sm:gap-20">
        {productSpecs.map((prod, i) => {
          const flip = i % 2 === 1;
          const photo = photoBySlug[prod.slug];
          return (
            <Reveal key={prod.slug}>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div
                  className={cx(
                    "aspect-[4/3] overflow-hidden rounded-2xl bg-peach-soft",
                    flip && "lg:order-2",
                  )}
                >
                  {photo ? (
                    <ResponsiveImage
                      {...photo}
                      sizes="(min-width: 1248px) 560px, (min-width: 768px) 50vw, calc(100vw - 48px)"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-ink-muted">
                      Image coming soon
                    </div>
                  )}
                </div>

                <div>
                  <span className="tnum font-display text-sm font-semibold text-farmtek-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-[clamp(24px,3vw,34px)] font-bold leading-tight tracking-[-0.02em] text-ink">
                    {prod.name}
                  </h3>

                  <dl className="mt-6 divide-y divide-[var(--hairline-strong)] border-y border-[var(--hairline-strong)]">
                    {prod.specs.map((s) => (
                      <div
                        key={s.label}
                        className="flex flex-col gap-1 py-3 sm:grid sm:grid-cols-[minmax(0,11rem)_1fr] sm:gap-4"
                      >
                        <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.04em] text-ink/55 sm:text-[0.9rem]">
                          {s.label}
                        </dt>
                        <dd className="text-[0.98rem] leading-snug text-ink">
                          {s.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href={prod.pdf}
                    className="btn btn-outline mt-7 text-[0.95rem]"
                  >
                    <Download size={17} strokeWidth={2} aria-hidden />
                    Download spec sheet (PDF)
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
