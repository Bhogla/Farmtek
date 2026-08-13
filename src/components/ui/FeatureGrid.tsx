import type { Feature } from "../../data/pages";
import { RevealGroup, RevealItem } from "./Reveal";
import { cx } from "../../lib/cx";

/**
 * Numbered feature blocks separated by hairlines — the Hyer "feature block"
 * pattern, not an identical-card grid. Adapts to light or dark bands.
 */
export function FeatureGrid({
  items,
  tone = "light",
  columns = 3,
}: {
  items: Feature[];
  tone?: "light" | "dark";
  columns?: 2 | 3 | 4;
}) {
  const dark = tone === "dark";
  const colClass =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <RevealGroup className={cx("grid gap-x-8 gap-y-10", colClass)}>
      {items.map((f, i) => (
        <RevealItem
          key={f.title}
          className={cx(
            "flex flex-col gap-3 pt-6",
            "border-t-2",
            dark ? "border-[var(--hairline-dark)]" : "border-ink",
          )}
        >
          <span
            className={cx(
              "tnum font-display text-sm font-semibold",
              dark ? "text-sun" : "text-farmtek-red",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3
            className={cx(
              "font-display text-[1.35rem] font-bold leading-tight tracking-[-0.01em]",
              dark ? "text-peach" : "text-ink",
            )}
          >
            {f.title}
          </h3>
          <p
            className={cx(
              "max-w-[42ch] text-[1rem] leading-relaxed",
              dark ? "text-peach/70" : "text-ink/70",
            )}
          >
            {f.body}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
