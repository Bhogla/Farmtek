/* Product lines — from content/03-products.md.
   [PLACEHOLDER] fields await client-confirmed specs. */

export type Product = {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  featured?: boolean;
  specs: string[]; // [PLACEHOLDER] fill once client confirms
};

export const products: Product[] = [
  {
    slug: "mounting-structures",
    name: "Mounting Structures",
    tag: "Core product",
    blurb:
      "Ground-mount and rooftop structures engineered for load, wind and long service life.",
    featured: true,
    specs: [
      "[PLACEHOLDER] material spec — e.g. hot-dip galvanised / GI channels",
      "[PLACEHOLDER] mounting types offered",
    ],
  },
  {
    slug: "acdb-dcdb",
    name: "ACDB / DCDB",
    tag: "Power distribution",
    blurb:
      "AC and DC distribution boards for safe, organised power routing across the array.",
    specs: ["[PLACEHOLDER] ratings, IP class, certifications"],
  },
  {
    slug: "lighting",
    name: "Lighting",
    tag: "Illumination",
    blurb:
      "Solar-ready lighting solutions for plants, campuses and industrial sites.",
    specs: ["[PLACEHOLDER] types — street light / flood / high-mast"],
  },
  {
    slug: "custom-fabrication",
    name: "Custom Fabrication",
    tag: "On request",
    blurb:
      "Made-to-spec metalwork and assemblies for project-specific requirements.",
    specs: ["[PLACEHOLDER] fabrication capabilities"],
  },
];
