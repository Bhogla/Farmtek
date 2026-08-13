import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/products";
import { cx } from "../lib/cx";

const hasRealSpecs = (p: Product) =>
  p.specs.some((s) => !s.includes("[PLACEHOLDER]"));

/**
 * Product card. The featured product renders as the page's single hard-edged
 * red card (rounded-none); the rest are raised, rounded, quiet cards.
 */
export function ProductCard({ product }: { product: Product }) {
  const to = `/products/${product.slug}`;

  if (product.featured) {
    return (
      <Link
        to={to}
        className="group relative flex flex-col justify-between overflow-hidden rounded-none bg-farmtek-red p-8 text-white transition-colors duration-300 hover:bg-farmtek-red-deep sm:p-12"
      >
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(245,179,1,0.3), transparent 70%)",
          }}
          aria-hidden
        />
        <div className="relative">
          <span className="kicker text-white/85 before:bg-white/85">
            {product.tag}
          </span>
          <h3 className="mt-5 max-w-[14ch] font-display text-[clamp(30px,4vw,48px)] font-extrabold leading-[0.98] tracking-[-0.02em]">
            {product.name}
          </h3>
          <p className="mt-4 max-w-[46ch] text-[1.075rem] leading-relaxed text-white/90">
            {product.blurb}
          </p>
        </div>
        <div className="relative mt-10 flex items-center gap-2 font-display font-semibold">
          View details
          <ArrowUpRight
            size={20}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={cx(
        "group flex h-full flex-col justify-between rounded-2xl bg-surface-raised p-7 sm:p-8",
        "border border-[var(--hairline)] transition-colors duration-300 hover:bg-peach-soft",
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="kicker">{product.tag}</span>
          <ArrowUpRight
            size={22}
            className="flex-none text-ink-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-farmtek-red"
            aria-hidden
          />
        </div>
        <h3 className="mt-5 font-display text-[1.6rem] font-bold leading-tight tracking-[-0.01em] text-ink">
          {product.name}
        </h3>
        <p className="mt-3 max-w-[42ch] text-[1rem] leading-relaxed text-ink/70">
          {product.blurb}
        </p>
      </div>
      {!hasRealSpecs(product) && (
        <p className="mt-6 text-[0.85rem] italic text-ink-muted">
          Full specifications coming soon.
        </p>
      )}
    </Link>
  );
}
