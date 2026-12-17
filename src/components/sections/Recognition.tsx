import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { awards, type Award } from "../../data/awards";
import { Section } from "../ui/Section";
import { Kicker } from "../ui/Kicker";
import { Reveal } from "../ui/Reveal";

type LightboxImage = { src: string; srcSmall: string; alt: string; caption: string };

function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: LightboxImage[];
  startIndex: number;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [idx, setIdx] = useState(startIndex);
  const triggerRef = useRef<Element | null>(null);
  const multi = images.length > 1;

  useEffect(() => {
    triggerRef.current = document.activeElement;
    const el = dialogRef.current;
    if (!el) return;
    el.showModal();
    closeRef.current?.focus();
    return () => {
      el.close();
      (triggerRef.current as HTMLElement | null)?.focus();
    };
  }, []);

  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    const rect = dialogRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      onClose();
    }
  }

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape") onClose();
  }

  const { src, srcSmall, alt, caption } = images[idx];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleDialogClick}
      onKeyDown={handleKey}
      aria-label="Award photo lightbox"
      className="m-auto max-h-[90vh] w-full max-w-[min(90vw,560px)] rounded-2xl bg-ink p-0 outline-none backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="relative">
        <img
          src={src}
          srcSet={`${srcSmall} 480w, ${src} 960w`}
          sizes="min(90vw,560px)"
          alt={alt}
          className="block max-h-[75vh] w-full rounded-2xl object-contain"
        />
        {multi && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="px-5 py-4">
        <p className="text-[0.75rem] leading-relaxed text-white/70">{caption}</p>
        {multi && (
          <p className="mt-1 text-[0.6875rem] text-white/40">
            {idx + 1} / {images.length}
          </p>
        )}
      </div>
    </dialog>
  );
}

function awardLightboxImages(award: Award): LightboxImage[] {
  const all = [award.primaryImage, ...(award.extraImages ?? [])];
  return all.map((img) => ({
    src: img.lg,
    srcSmall: img.sm,
    alt: img.alt,
    caption: `${award.title} · ${award.recipient} · ${award.date}`,
  }));
}

function AwardCard({
  award,
  featured = false,
}: {
  award: Award;
  featured?: boolean;
}) {
  const [lightbox, setLightbox] = useState<{
    images: LightboxImage[];
    start: number;
  } | null>(null);
  const lbImages = awardLightboxImages(award);

  return (
    <>
      <article
        className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-surface-raised transition-colors hover:border-farmtek-red ${
          featured ? "lg:row-span-2" : ""
        }`}
        onClick={() => setLightbox({ images: lbImages, start: 0 })}
        role="button"
        tabIndex={0}
        aria-label={`View ${award.title} photo${lbImages.length > 1 ? "s" : ""}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setLightbox({ images: lbImages, start: 0 });
          }
        }}
      >
        <div
          className={`relative overflow-hidden ${
            featured ? "aspect-[4/5] lg:flex-1" : "aspect-[4/5]"
          }`}
        >
          <img
            src={award.primaryImage.lg}
            srcSet={`${award.primaryImage.sm} 480w, ${award.primaryImage.lg} 960w`}
            sizes={
              featured
                ? "(min-width:1024px) 40vw, 90vw"
                : "(min-width:1024px) 20vw, (min-width:640px) 45vw, 90vw"
            }
            alt={award.primaryImage.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {lbImages.length > 1 && (
            <span className="absolute bottom-2 right-2 rounded-full bg-black/50 px-2 py-0.5 text-[0.75rem] text-white/80 backdrop-blur-sm">
              +{lbImages.length - 1} more
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1 p-5">
          <p className="text-[0.8125rem] font-semibold leading-snug text-ink">
            {award.title}
          </p>
          <p className="text-[0.8125rem] leading-snug text-ink-muted">
            {award.givenBy}
          </p>
          <p className="mt-0.5 text-[0.8125rem] text-ink-muted/70">
            {award.recipient} · {award.date}
          </p>
        </div>
      </article>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          startIndex={lightbox.start}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}

export function Recognition() {
  const [featured, ...rest] = awards;

  return (
    <Section tone="soft" id="recognition">
      <Reveal className="mb-12">
        <Kicker className="mb-5">Founders' Recognition</Kicker>
        <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
          Awards & industry recognition.
        </h2>
        <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-ink/70">
          Recognition received by Farmtek's founders through the family's
          solar businesses. Each award is captioned with its actual recipient.
        </p>
      </Reveal>

      <Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr] lg:gap-6">
          <AwardCard award={featured} featured />
          <div className="grid grid-cols-1 gap-5 min-[640px]:grid-cols-2 lg:gap-6">
            {rest.map((award) => (
              <AwardCard key={award.id} award={award} />
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
