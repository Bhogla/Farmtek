import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { cx } from "../../lib/cx";

type Cta = { label: string; to: string };

/**
 * The closing call-to-action.
 *
 * tone="red"  → the single hard-edged red featured card per page (rounded-none),
 *               contrasting the full-pill buttons. Use on pages with no other
 *               red featured surface.
 * tone="dark" → an ink band with red buttons. Use on pages that already spend
 *               their one red featured surface elsewhere (e.g. Products).
 */
export function FeaturedCta({
  headline,
  primaryCta,
  secondaryCta,
  tone = "red",
}: {
  headline: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  tone?: "red" | "dark";
}) {
  const isRed = tone === "red";
  return (
    <section className="bg-peach px-6 py-16 sm:py-20">
      <Reveal className="mx-auto max-w-[1200px]">
        <div
          className={cx(
            "relative overflow-hidden rounded-none px-8 py-14 sm:px-14 sm:py-20 md:px-20",
            isRed ? "bg-farmtek-red text-white" : "bg-ink text-peach",
          )}
        >
          {/* faint sun bloom for depth */}
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(245,179,1,0.35), transparent 70%)",
            }}
            aria-hidden
          />
          <div className="relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-[16ch] font-display text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.02] tracking-[-0.02em] [text-wrap:balance]">
              {headline}
            </h2>
            <div className="flex flex-none flex-wrap gap-3">
              <ButtonLink
                to={primaryCta.to}
                variant={isRed ? "light" : "primary"}
                arrow
              >
                {primaryCta.label}
              </ButtonLink>
              {secondaryCta && (
                <ButtonLink
                  to={secondaryCta.to}
                  variant={isRed ? "on-red" : "outline-dark"}
                >
                  {secondaryCta.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
