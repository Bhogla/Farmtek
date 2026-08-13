import type { ElementType, ReactNode } from "react";
import { cx } from "../../lib/cx";

type Tone = "light" | "soft" | "dark" | "dark-2";

const toneClass: Record<Tone, string> = {
  light: "bg-peach text-ink",
  soft: "bg-peach-soft text-ink",
  dark: "bg-ink text-peach",
  "dark-2": "bg-ink-2 text-peach",
};

/**
 * Band wrapper. Sections alternate peach canvas ↔ dark ink bands.
 * `tone` sets the surface; the inner container holds the 1200px max width.
 */
export function Section({
  tone = "light",
  as: Tag = "section",
  className,
  innerClassName,
  children,
  id,
}: {
  tone?: Tone;
  as?: ElementType;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cx(
        "px-6 py-20 sm:py-24 md:py-28",
        toneClass[tone],
        className,
      )}
    >
      <div className={cx("mx-auto w-full max-w-[1200px]", innerClassName)}>
        {children}
      </div>
    </Tag>
  );
}
