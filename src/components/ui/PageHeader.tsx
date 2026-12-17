import { motion, useReducedMotion, type Variants } from "motion/react";
import { Kicker } from "./Kicker";
import { ResponsiveImage } from "./ResponsiveImage";
import type { ImageAsset } from "../../data/images";

const EASE = [0.22, 1, 0.36, 1] as const;
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

/** Inner-page header: kicker + large display headline + intro + optional banner. */
export function PageHeader({
  eyebrow,
  headline,
  intro,
  banner,
}: {
  eyebrow: string;
  headline: string;
  intro: string;
  banner?: ImageAsset;
}) {
  const reduce = useReducedMotion();
  const initial = reduce ? "show" : "hidden";

  return (
    <section className="px-6 pb-6 pt-16 sm:pt-20 md:pt-24">
      <motion.div
        className="mx-auto max-w-[1200px]"
        variants={container}
        initial={initial}
        animate="show"
      >
        <motion.div variants={item}>
          <Kicker className="mb-6">{eyebrow}</Kicker>
        </motion.div>
        <motion.h1
          variants={item}
          className="max-w-[16ch] font-display text-[clamp(40px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.025em] text-ink [text-wrap:balance]"
        >
          {headline}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-7 max-w-[60ch] text-[1.125rem] leading-relaxed text-ink/80 [text-wrap:pretty]"
        >
          {intro}
        </motion.p>

        {banner && (
          <motion.div
            variants={item}
            className="mt-10 overflow-hidden rounded-2xl"
          >
            <ResponsiveImage
              {...banner}
              sizes="(min-width: 1248px) 1200px, calc(100vw - 48px)"
              priority
              className="h-full w-full object-cover aspect-[21/9] max-sm:aspect-[16/10]"
              style={banner.objectPosition ? { objectPosition: banner.objectPosition } : undefined}
            />
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
