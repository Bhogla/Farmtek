import { Link } from "react-router";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  Factory,
  Zap,
} from "lucide-react";
import { HeroObject } from "../HeroObject";
import { hero } from "../../data/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};


/** High-key daylight over the video: a soft warm-white wash holds the left
 *  third (behind the text) so the dark ink stays crisp even though the video is
 *  a touch darker than the poster, then fades clear over the house on the right.
 *  Kept warm/light — never a full-scene darken — so the airy feel survives. */
const veilLeft =
  "linear-gradient(90deg, rgba(250,244,238,0.92) 0%, rgba(250,244,238,0.74) 22%, rgba(250,244,238,0.44) 42%, rgba(250,244,238,0.12) 62%, rgba(250,244,238,0) 76%)";
// Mobile-only wash — the SOLE veil below md (veilLeft is desktop-only), so it's
// tuned lighter and fades out by ~88% to keep the subject visible while still
// backing the dark headline/paragraph at the top.
const veilTopMobile =
  "linear-gradient(180deg, rgba(250,244,238,0.80) 0%, rgba(250,244,238,0.58) 30%, rgba(250,244,238,0.36) 52%, rgba(250,244,238,0.14) 72%, rgba(250,244,238,0) 90%)";
// Mobile-only wash, bottom-anchored: the paragraph + CTA are now pinned to the
// hero's bottom edge (see the content layer below), past where veilTopMobile
// has already faded to clear — this backs them the same way, from the bottom up.
const veilBottomMobile =
  "linear-gradient(0deg, rgba(250,244,238,0.86) 0%, rgba(250,244,238,0.64) 26%, rgba(250,244,238,0.38) 50%, rgba(250,244,238,0.12) 74%, rgba(250,244,238,0) 92%)";

/** Sage field sampled from the poster — painted on the section as a load-in
 *  fallback behind the video (shown only until the poster/video paints). */
export const sageField =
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
      className="relative w-full overflow-hidden text-ink"
    >
      {/* Full-bleed background video (poster still under reduced motion) + veils */}
      <div className="absolute inset-0" aria-hidden>
        <HeroObject />
        {/* Desktop wash (unchanged): warm-white left third. Hidden on mobile so
            it doesn't stack with the top wash into a white-out. */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{ background: veilLeft }}
        />
        {/* Mobile-only wash — top, backing the pill + headline */}
        <div
          className="absolute inset-x-0 top-0 h-[46%] md:hidden"
          style={{ background: veilTopMobile }}
        />
        {/* Mobile-only wash — bottom, backing the now bottom-pinned paragraph + CTA */}
        <div
          className="absolute inset-x-0 bottom-0 h-[42%] md:hidden"
          style={{ background: veilBottomMobile }}
        />
      </div>

      {/* Content layer, capped at 1200px, split into a top block (pill +
          headline) and a bottom block (paragraph + CTA).
          Mobile: `justify-between` pins the top block just below the navbar
          and the bottom block to the hero's bottom edge, so the model shows
          through the gap between them instead of everything bunching up top.
          Desktop: `md:justify-center` packs the two blocks back-to-back with
          zero gap (subline keeps its own md:mt-6), reproducing the previous
          single-column, vertically-centred layout exactly. */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-between px-6 pb-12 pt-[calc(var(--nav-height)_+_0.5rem)] md:justify-center md:pt-[calc(var(--nav-height)_+_1rem)]"
        variants={container}
        initial={initial}
        animate="show"
      >
        {/* Top block — pill + headline */}
        <div className="max-w-[640px]">
          {/* 1 — credential pill */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/55 px-4 py-2 text-[0.82rem] font-medium text-ink/85 backdrop-blur-sm">
              <Factory size={16} strokeWidth={1.75} className="text-ink/70" aria-hidden />
              {hero.credential}
            </span>
          </motion.div>

          {/* 2 — headline. Sized down from the previous clamp(42,6vw,76) and given
              more breathing room above/below so the text column stays clear of
              the 3D model on the right instead of crowding into its roofline. */}
          <motion.h1
            variants={item}
            className="font-display mt-9 text-[clamp(38px,4.6vw,58px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink"
          >
            <Headline />
          </motion.h1>
        </div>

        {/* Bottom block — paragraph + CTA. Pinned to the hero's bottom edge on
            mobile (flex-end via justify-between above); on desktop it packs
            directly under the headline (md:mt-6 on the subline reproduces the
            original single-block spacing exactly). */}
        <div className="max-w-[640px]">
          {/* 3 — subline. Hidden on mobile (below md) — the CTA is enough there
              and keeps the bottom-pinned block short; visible from tablet (md)
              up, same as desktop. */}
          <motion.p
            variants={item}
            className="mt-0 hidden max-w-[42ch] text-[1.02rem] leading-relaxed text-ink/75 [text-wrap:pretty] md:mt-6 md:block"
          >
            {hero.subline}
          </motion.p>

          {/* 4 — dark pill CTA with a round red icon chip */}
          <motion.div variants={item} className="mt-0 md:mt-8">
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
      </motion.div>
    </section>
  );
}
