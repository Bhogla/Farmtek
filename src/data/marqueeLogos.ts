/* Brands across the Dev Bhoomi group — solar manufacturers the group supplies.
   These are NOT Farmtek clients or partners. The marquee renders nothing when
   this array is empty.

   width/height are DISPLAY sizes in px, balanced so every logo covers roughly
   the same visual area (~3,600 px²). Copied from DevBhoomi's marqueeLogos.ts. */

export type MarqueeLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export const marqueeLogos: readonly MarqueeLogo[] = [
  { name: "Farmson Solar", src: "/assets/brands/web/farmson.webp",    width: 132, height: 27 },
  { name: "Adani",         src: "/assets/brands/web/adani.webp",      width: 102, height: 35 },
  { name: "Microtek",      src: "/assets/brands/web/microtek.webp",   width: 109, height: 33 },
  { name: "Waaree",        src: "/assets/brands/web/waaree.webp",     width: 114, height: 32 },
  { name: "Saatvik",       src: "/assets/brands/web/saatvik.webp",    width: 125, height: 29 },
  { name: "Shakti Pumps",  src: "/assets/brands/web/shakti.webp",     width: 89,  height: 41 },
  { name: "Sun Stellar",   src: "/assets/brands/web/sunstellar.webp", width: 93,  height: 39 },
  { name: "Xwatt",         src: "/assets/brands/web/xwatt.webp",      width: 97,  height: 37 },
] as const;
