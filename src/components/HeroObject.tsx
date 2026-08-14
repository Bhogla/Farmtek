import { useReducedMotion } from "motion/react";
import { cx } from "../lib/cx";

/**
 * Full-bleed hero media — the silent looping brand video, held to the right so
 * the left column stays open for the headline. Fills its positioned parent
 * (the Hero lays it out as `absolute inset-0`).
 *
 * SWAP THE SOURCE: change the ONE line below.
 *   const HERO_SRC = "/assets/hero.mp4";                     // silent looping video
 *   const HERO_SRC = "/assets/hero-poster.png";              // still image
 *   const HERO_SRC = "https://images.unsplash.com/photo-…";  // stock photo
 *
 * The component auto-detects video vs image; video also gets a poster + is
 * skipped under reduced motion (poster still shown instead).
 */
const HERO_SRC = "/assets/hero.mp4";
const HERO_POSTER = "/assets/hero-poster.png";

const isVideo = (src: string) => /\.(mp4|webm|mov|m4v)$/i.test(src);

/** Cover-fill the whole hero; subject held to the right, open sky/array to the
 *  left (`right center`) behind the text. On narrow screens shift the crop
 *  slightly off the right edge so the scene stays behind the copy. */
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
      alt="Farmtek commercial & industrial solar installation"
      fetchPriority="high"
    />
  );
}
