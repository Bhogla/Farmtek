import { Link } from "react-router";
import { ButtonLink } from "../components/ui/Button";
import { Kicker } from "../components/ui/Kicker";
import { nav } from "../data/company";

export function NotFound() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <Kicker className="mb-8">Error 404</Kicker>
        <h1 className="font-display text-[clamp(72px,18vw,220px)] font-extrabold leading-[0.85] tracking-[-0.04em] text-ink">
          Off the grid.
        </h1>
        <p className="mt-8 max-w-[48ch] text-[1.15rem] leading-relaxed text-ink/80">
          The page you're after isn't here. It may have moved, or the link was
          mistyped. Head back home or jump to a section below.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/" variant="primary" arrow>
            Back home
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Get in touch
          </ButtonLink>
        </div>

        <nav
          aria-label="Site sections"
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--hairline-strong)] pt-8"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="link-underline font-display font-medium text-ink hover:text-farmtek-red"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
