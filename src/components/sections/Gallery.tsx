import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  galleryCopy,
  galleryImages,
  galleryAutoplayMs,
} from "../../data/gallery";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal } from "../ui/Reveal";
import { cx } from "../../lib/cx";

const SWIPE = 60;
const N = galleryImages.length;

export function Gallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [kbFocus, setKbFocus] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const paginate = useCallback(
    (dir: number) => setIndex((i) => (i + dir + N) % N),
    [],
  );

  const goTo = useCallback((target: number) => setIndex(target), []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const paused = reduceMotion || tabHidden || hovered || kbFocus;
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => paginate(1), galleryAutoplayMs);
    return () => window.clearTimeout(id);
  }, [paused, index, paginate]);

  useEffect(() => {
    [(index + 1) % N, (index - 1 + N) % N].forEach((i) => {
      const img = new Image();
      img.src = galleryImages[i].src;
    });
  }, [index]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    }
  };

  const onFocus = (e: React.FocusEvent) => {
    if (e.target.matches?.(":focus-visible")) setKbFocus(true);
  };
  const onBlur = (e: React.FocusEvent) => {
    if (!wrapRef.current?.contains(e.relatedTarget as Node | null))
      setKbFocus(false);
  };

  const dragStart = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (dx <= -SWIPE) paginate(1);
    else if (dx >= SWIPE) paginate(-1);
  };

  const current = galleryImages[index];

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-surface-raised/90 text-ink backdrop-blur-xl transition-colors hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-farmtek-red";

  return (
    <Section tone="light" id="gallery">
      <Reveal className="mb-10">
        <Kicker className="mb-5">{galleryCopy.eyebrow}</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          {galleryCopy.title}
        </h2>
        <p className="mt-4 max-w-[48ch] text-[1rem] leading-relaxed text-ink/70">
          {galleryCopy.lede}
        </p>
      </Reveal>

      <Reveal>
        <div
          ref={wrapRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Team photo gallery"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={onFocus}
          onBlur={onBlur}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className="relative aspect-[4/3] cursor-grab overflow-hidden rounded-2xl border border-[var(--hairline-strong)] outline-none active:cursor-grabbing sm:aspect-video focus-visible:ring-2 focus-visible:ring-farmtek-red focus-visible:ring-offset-2 focus-visible:ring-offset-peach"
        >
          <img
            key={current.id}
            src={current.src}
            srcSet={`${current.srcSmall} 720w, ${current.src} 1280w`}
            sizes="(min-width: 1400px) 1200px, 100vw"
            width={1280}
            height={720}
            alt={current.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{
              objectPosition: current.objectPosition ?? "center",
              transition: reduceMotion ? "none" : "opacity 0.4s ease",
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* Controls: arrows + dots, all below the image */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => paginate(-1)}
            className={btn}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {galleryImages.map((img, i) => {
              const active = i === index;
              return (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show photo ${i + 1} of ${N}`}
                  aria-current={active ? "true" : undefined}
                  className="flex h-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-farmtek-red"
                >
                  <span
                    className={cx(
                      "h-2 rounded-full transition-all duration-300",
                      active ? "w-8 bg-farmtek-red" : "w-2 bg-ink/20",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() => paginate(1)}
            className={btn}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          Photo {index + 1} of {N}
        </p>
      </Reveal>
    </Section>
  );
}
