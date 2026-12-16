/* Client / EPC partner logos — scrolling marquee on the homepage.
   [PLACEHOLDER] — client to supply real logos. The marquee renders
   nothing when this array is empty. */

export type MarqueeLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export const marqueeLogos: readonly MarqueeLogo[] = [];
