import { img } from "../../data/homeSections";
import { cx } from "../../lib/cx";

/**
 * Placeholder photo — real free Unsplash stock for now, sized from the CDN.
 * The client swaps in their own asset by changing the `photoId` in
 * `data/homeSections.ts` (or replace the `src` strategy wholesale here).
 *
 * Every usage sits under a `{/* PLACEHOLDER: client to replace — … *␣/}` comment
 * describing the intended real photo.
 */
export function PlaceholderImg({
  photoId,
  alt,
  className,
  width = 1100,
}: {
  photoId: string;
  alt: string;
  className?: string;
  width?: number;
}) {
  return (
    <img
      src={img(photoId, width)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cx("h-full w-full object-cover", className)}
    />
  );
}
