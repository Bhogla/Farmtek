import { useReducedMotion } from "motion/react";
import { cx } from "../lib/cx";

/**
 * Full-bleed hero media — the floating solar-house in its grey-green field.
 * Fills its positioned parent (the Hero lays it out as `absolute inset-0`),
 * covering the whole hero section as a pure background layer.
 *
 * SWAP THE SOURCE: change the ONE line below.
 *
 *   const HERO_SRC = "/assets/hero-poster.png";   // still image
 *   const HERO_SRC = "/assets/hero.mp4";          // 1280×720, ~16s, silent loop
 *
 * The component auto-detects video vs image and always keeps the poster as the
 * video's first frame and its reduced-motion fallback — so nothing else changes.
 */
const HERO_SRC = "/assets/hero.mp4";
const HERO_POSTER = "/assets/hero-poster.png";

const isVideo = (src: string) => /\.(mp4|webm|mov|m4v)$/i.test(src);

/** Cover-fill the whole hero; house held to the right, open field to the left
 *  (`right center`). On narrow screens shift the crop slightly off the right
 *  edge so some field stays behind the text. */
const objectClass =
  "absolute inset-0 h-full w-full object-cover object-[72%_center] md:object-[right_center]";

export function HeroObject({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  // Under reduced motion we never autoplay video — show the poster still.
  if (isVideo(HERO_SRC) && !reduce) {
    return (
      <video
        className={cx(objectClass, className)}
        src={HERO_SRC}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />
    );
  }

  return (
    <img
      className={cx(objectClass, className)}
      src={isVideo(HERO_SRC) ? HERO_POSTER : HERO_SRC}
      alt="Farmtek solar-integrated house floating above an open grey-green field"
      width={1280}
      height={720}
    />
  );
}
