import { cx } from "../../lib/cx";

/** FARMTEK® set in the display face, with the ® lifted and tinted.
 *  Used at hero + footer scale; size comes from the parent via className. */
export function Wordmark({
  className,
  regTone = "red",
}: {
  className?: string;
  regTone?: "red" | "sun" | "current";
}) {
  const reg =
    regTone === "red"
      ? "text-farmtek-red"
      : regTone === "sun"
        ? "text-sun"
        : "text-current";
  return (
    <span className={cx("font-display font-extrabold tracking-[-0.03em]", className)}>
      FARMTEK
      <sup className={cx("align-super text-[0.28em] font-bold", reg)}>®</sup>
    </span>
  );
}
