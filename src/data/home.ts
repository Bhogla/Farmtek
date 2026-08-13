/* Home page copy — from content/01-home.md. */

export const hero = {
  eyebrow: "Solar manufacturing · Commercial & Industrial",
  credential: "Commercial & Industrial solar manufacturing",
  headline: "Power that scales with your plant.",
  headlineAccent: "scales",
  subline:
    "Farmtek Solar manufactures the mounting structures, ACDB/DCDB panels and lighting that keep large commercial and industrial solar projects running. Built in-house, built to last.",
  primaryCta: { label: "Explore C&I projects", to: "/projects" },
  secondaryCta: { label: "Our products", to: "/products" },
  // Hero media: swap the poster for hero.mp4 in components/HeroObject.tsx.
};

/** Four numbered hero tiles — one per manufactured product line.
 *  `icon` names map to lucide-react components in the Hero section. */
export const heroCards = [
  { num: "01", icon: "PanelsTopLeft", label: "Structures",        sub: "Mounting for rooftop & ground-mount",  to: "/products/mounting-structures" },
  { num: "02", icon: "Zap",           label: "ACDB / DCDB",       sub: "Safe AC & DC power distribution",       to: "/products/acdb-dcdb" },
  { num: "03", icon: "Lightbulb",     label: "Lighting",          sub: "Solar lighting for plants & campuses",  to: "/products/lighting" },
  { num: "04", icon: "Wrench",        label: "Custom Fabrication", sub: "Made-to-spec metalwork on request",    to: "/products/custom-fabrication" },
] as const;

export const positioning = {
  eyebrow: "Why Farmtek",
  headline: "One manufacturer for the hardware behind every solar plant.",
  body:
    "Developers and EPCs shouldn't have to chase five suppliers for the parts of a single installation. Farmtek produces the core components — structures, power distribution boards and lighting — under one roof, so you get consistent quality, predictable lead times and one point of accountability.",
};

export const teasers = [
  {
    title: "About",
    body: "A Dehradun-based solar manufacturer built for the commercial and industrial segment.",
    to: "/about",
  },
  {
    title: "Products",
    body: "Four manufactured product lines: structures, ACDB/DCDB, lighting and custom fabrication.",
    to: "/products",
  },
  {
    title: "C&I Projects",
    body: "Hardware engineered for large rooftops, ground mounts and captive plants.",
    to: "/projects",
  },
  {
    title: "Manufacturing",
    body: "In-house production for tighter quality control and lead times you can plan around.",
    to: "/manufacturing",
  },
];

export const closingCta = {
  headline: "Let's build your solar project.",
  primaryCta: { label: "Get in touch", to: "/contact" },
  secondaryCta: { label: "See what we make", to: "/products" },
};
