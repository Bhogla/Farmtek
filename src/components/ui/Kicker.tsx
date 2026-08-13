import { cx } from "../../lib/cx";

/** The single deliberate eyebrow device: a leading rule + label.
 *  Red on light bands, sun-yellow on dark bands. */
export function Kicker({
  children,
  tone = "light",
  center = false,
  as: Tag = "p",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  center?: boolean;
  as?: "p" | "span" | "h2";
  className?: string;
}) {
  return (
    <Tag
      className={cx(
        "kicker",
        tone === "dark" && "kicker--dark",
        center && "kicker--center",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
