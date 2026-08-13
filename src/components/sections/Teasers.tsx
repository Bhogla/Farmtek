import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { teasers } from "../../data/home";

export function Teasers() {
  return (
    <Section tone="light">
      <Reveal className="mb-12 max-w-[40ch]">
        <Kicker className="mb-5">Explore Farmtek</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          Four ways into the business.
        </h2>
      </Reveal>

      <RevealGroup className="border-t border-[var(--hairline-strong)]">
        {teasers.map((t, i) => (
          <RevealItem key={t.to}>
            <Link
              to={t.to}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 border-b border-[var(--hairline-strong)] py-7 transition-colors duration-300 hover:bg-surface-raised sm:gap-x-8 sm:py-9"
            >
              <span className="tnum self-start font-display text-sm font-semibold text-farmtek-red sm:pt-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="font-display text-[clamp(24px,3vw,34px)] font-bold leading-tight tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-farmtek-red">
                  {t.title}
                </h3>
                <p className="mt-1.5 max-w-[54ch] text-[1.02rem] leading-relaxed text-ink/70">
                  {t.body}
                </p>
              </div>

              <span
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full text-ink transition-all duration-300 group-hover:bg-farmtek-red group-hover:text-white sm:h-13 sm:w-13"
                aria-hidden
              >
                <ArrowUpRight className="transition-transform duration-300 group-hover:rotate-0" size={22} />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
