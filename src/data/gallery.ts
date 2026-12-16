/* Team photo gallery — group photos of the team.
   [PLACEHOLDER] — client to supply Farmtek-specific team/facility photos.
   Current images are from the parent company's team outings; no branding visible. */

export const galleryCopy = {
  eyebrow: "Our team",
  title: "The people behind the work.",
  lede: "The team that designs, fabricates and delivers Farmtek's solar hardware.",
} as const;

export type GalleryImage = {
  id: string;
  src: string;
  srcSmall: string;
  alt: string;
  objectPosition?: string;
};

export const galleryImages: readonly GalleryImage[] = [
  {
    id: "team-1",
    src: "/assets/gallery/team-1-1280.webp",
    srcSmall: "/assets/gallery/team-1-720.webp",
    alt: "The team standing together outdoors beside a large rock, with a hilltop fort wall behind them.",
  },
  {
    id: "team-2",
    src: "/assets/gallery/team-2-1280.webp",
    srcSmall: "/assets/gallery/team-2-720.webp",
    alt: "The team posing in front of an ornate heritage palace building.",
  },
  {
    id: "team-3",
    src: "/assets/gallery/team-3-1280.webp",
    srcSmall: "/assets/gallery/team-3-720.webp",
    alt: "The team on the steps of an ornate heritage building with carved arches.",
  },
] as const;

export const galleryAutoplayMs = 5000;
