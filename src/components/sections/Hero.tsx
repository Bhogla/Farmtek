import { Link } from "react-router";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  Factory,
  Zap,
  PanelsTopLeft,
  Lightbulb,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { HeroObject } from "../HeroObject";
import { hero, heroCards } from "../../data/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Maps the string names in home.ts to their lucide components. */
const iconMap: Record<string, LucideIcon> = {
  PanelsTopLeft,
  Zap,
  Lightbulb,
  Wrench,
};

/** High-key daylight over the video: a soft warm-white wash holds the left
 *  third (behind the text) so the dark ink stays crisp even though the video is
 *  a touch darker than the poster, then fades clear over the house on the right.
 *  Kept warm/light — never a full-scene darken — so the airy feel survives. */
const veilLeft =
  "linear-gradient(90deg, rgba(250,244,238,0.82) 0%, rgba(250,244,238,0.60) 20%, rgba(250,244,238,0.30) 40%, rgba(250,244,238,0.08) 60%, rgba(250,244,238,0) 74%)";
const veilTopMobile =
  "linear-gradient(180deg, rgba(250,244,238,0.80) 0%, rgba(250,244,238,0.42) 42%, rgba(250,244,238,0.10) 72%, rgba(250,244,238,0) 100%)";

/** Sage field sampled from the poster — painted on the section as a load-in
 *  fallback behind the video (shown only until the poster/video paints). */
const sageField =
  "radial-gradient(90% 75% at 22% 86%, rgba(191,197,184,0.85) 0%, rgba(191,197,184,0) 46%), linear-gradient(168deg, #767c6e 0%, #868e80 46%, #8a9284 100%)";

/** Splits the headline so the accent word carries the red, and breaks to two
 *  lines after it on ≥sm (wraps naturally on narrow screens). */
function Headline() {
  const { headline, headlineAccent } = hero;
  if (!headlineAccent || !headline.includes(headlineAccent))
    return <>{headline}</>;
  const [before, after] = headline.split(headlineAccent);
  return (
    <>
      {before}
      <span className="text-farmtek-red">{headlineAccent}</span>
      {/* Break after the accent on ≥sm; the leading space keeps the words
          separated when it wraps naturally on narrow screens. */}
      <br className="hidden sm:block" />
      {after}
    </>
  );
}

/** Full-bleed home hero: grey-green field IS the background, house bleeds right,
 *  light chrome over it, four numbered product tiles pinned to the bottom. */
export function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? "show" : "hidden";

  return (
    <section
      className="relative -mt-[72px] w-full overflow-hidden text-ink"
      style={{ background: sageField }}
    >
      {/* Full-bleed background video (poster still under reduced motion) + veils */}
      <div className="absolute inset-0" aria-hidden>
        <HeroObject />
        <div className="absolute inset-0" style={{ background: veilLeft }} />
        <div
          className="absolute inset-0 md:hidden"
          style={{ background: veilTopMobile }}
        />
      </div>

      {/* Content layer, capped at 1200px */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-[88vh] max-w-[1200px] flex-col px-6"
        variants={container}
        initial={initial}
        animate="show"
      >
        <div className="max-w-[720px] pt-[104px] sm:pt-[124px]">
          {/* 1 — credential pill */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/55 px-4 py-2 text-[0.82rem] font-medium text-ink/85 backdrop-blur-sm">
              <Factory size={16} strokeWidth={1.75} className="text-ink/70" aria-hidden />
              {hero.credential}
            </span>
          </motion.div>

          {/* 2 — headline */}
          <motion.h1
            variants={item}
            className="font-display mt-6 text-[clamp(42px,6vw,76px)] font-extrabold leading-[0.98] tracking-[-0.02em] text-ink"
          >
            <Headline />
          </motion.h1>

          {/* 3 — subline */}
          <motion.p
            variants={item}
            className="mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed text-ink/75 [text-wrap:pretty]"
          >
            {hero.subline}
          </motion.p>

          {/* 4 — dark pill CTA with a round red icon chip */}
          <motion.div variants={item} className="mt-8">
            <Link
              to={hero.primaryCta.to}
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-6 text-peach transition-colors duration-200 hover:bg-ink-2"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-farmtek-red text-white transition-colors duration-200 group-hover:bg-farmtek-red-deep">
                <Zap size={19} strokeWidth={2.25} aria-hidden />
              </span>
              <span className="font-display text-[0.98rem] font-semibold">
                {hero.primaryCta.label}
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom row — four compact numbered product tiles, left-grouped like
            the reference: small frosted box (icon + label), tick + number below. */}
        <motion.ul
          variants={item}
          className="mt-auto flex flex-wrap gap-3 pb-16 pt-12 sm:pb-12"
        >
          {heroCards.map((card) => {
            const Icon = iconMap[card.icon] ?? Factory;
            return (
              <li key={card.num}>
                <Link
                  to={card.to}
                  className="group flex w-[124px] flex-col sm:w-[132px]"
                  aria-label={`${card.label} — ${card.sub}`}
                >
                  <span className="flex min-h-[88px] flex-col rounded-xl border border-ink/10 bg-white/65 p-3 backdrop-blur-md transition-colors duration-200 group-hover:border-ink/25 group-hover:bg-white/80">
                    <Icon size={18} strokeWidth={1.5} className="text-ink" aria-hidden />
                    <span className="font-display mt-auto pt-3 text-[0.9rem] font-semibold leading-tight text-ink">
                      {card.label}
                    </span>
                  </span>
                  <span className="mt-2 block h-[2px] w-5 bg-farmtek-red" aria-hidden />
                  <span className="mt-1 block tnum text-[0.72rem] font-semibold text-ink/55">
                    {card.num}
                  </span>
                </Link>
              </li>
            );
          })}
        </motion.ul>
      </motion.div>
    </section>
  );
}
