import { Link } from "react-router";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cx } from "../../lib/cx";

type Variant = "primary" | "outline" | "outline-dark" | "light" | "on-red";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
  "outline-dark": "btn-outline-dark",
  light: "btn-light",
  "on-red": "btn-on-red",
};

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: Variant;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
  className?: string;
};

/** Full-pill action rendered as a router Link. */
export function ButtonLink({
  to,
  children,
  variant = "primary",
  arrow = false,
  className,
}: ButtonLinkProps) {
  return (
    <Link to={to} className={cx("btn", variantClass[variant], className)}>
      {children}
      {arrow && <ArrowRight className="btn-arrow" size={18} strokeWidth={2.25} aria-hidden />}
    </Link>
  );
}
