/* Structured page copy transcribed from content/*.md.
   Kept separate from components — same pattern as the parent site.
   [PLACEHOLDER] markers are preserved verbatim from the content files. */

import { headerBanners } from "./images";

export type Feature = { title: string; body: string };
export type Stat = { label: string; value: string };

/* ── About — content/02-about.md ─────────────────────────────────────────── */
export const about = {
  header: {
    eyebrow: "About Farmtek",
    headline: "A solar manufacturer built for scale.",
    intro:
      "Farmtek Solar Pvt Ltd is a Dehradun-based solar manufacturing company focused on the commercial and industrial segment. We produce the core hardware behind large solar installations — structures, power distribution boards and lighting — so developers and EPCs get reliable components from a single, accountable source.",
    banner: headerBanners.about,
  },
  approachEyebrow: "Our approach",
  approach: [
    {
      title: "In-house manufacturing",
      body: "Structures, ACDB/DCDB and lighting produced under one roof for consistent quality and lead times.",
    },
    {
      title: "Built for C&I",
      body: "Every product is specified for the demands of commercial and industrial-scale projects.",
    },
    {
      title: "Accountable supply",
      body: "One manufacturer, one point of contact, from specification through delivery.",
    },
  ] satisfies Feature[],
  mission: {
    eyebrow: "Our mission",
    headline: "Clean energy needs dependable hardware.",
    body: "Solar's promise only holds if the hardware behind it does. Farmtek exists to make sure the structures carrying the panels, the boards routing the power and the lighting around the plant are all made to a standard that lasts as long as the installation itself.",
    placeholder:
      "[PLACEHOLDER] Founding story / year established / team size — to be added once confirmed by the client.",
  },
  cta: {
    headline: "Want to work with us?",
    primaryCta: { label: "Get in touch", to: "/contact" },
    secondaryCta: { label: "See what we make", to: "/products" },
  },
};

/* ── Products — content/03-products.md ───────────────────────────────────── */
export const productsPage = {
  header: {
    eyebrow: "What we manufacture",
    headline: "Four product lines, one supplier.",
    intro:
      "The essential hardware for a commercial or industrial solar plant — engineered, produced and supplied by Farmtek.",
    banner: headerBanners.products,
  },
  quality: {
    eyebrow: "Quality",
    headline: "Made to spec. Tested before it ships.",
    body: "Every board is assembled and checked; every structure is finished for real site conditions. What arrives on your project is what was specified — nothing improvised.",
    placeholder:
      "[PLACEHOLDER] Certifications, standards or testing details — to be added once the client confirms.",
  },
  cta: {
    headline: "Need these for a project?",
    primaryCta: { label: "Discuss your requirement", to: "/contact" },
  },
};

/* ── C&I Projects — content/04-ci-projects.md ────────────────────────────── */
export const projectsPage = {
  header: {
    eyebrow: "Commercial & Industrial",
    headline: "Made for the big projects.",
    intro:
      "C&I solar is where Farmtek is built to compete. Large rooftops, ground mounts and captive plants need hardware that arrives on time, fits precisely and holds up for decades. That's the standard we manufacture to.",
    banner: headerBanners.projects,
  },
  whyEyebrow: "Why Farmtek for C&I",
  why: [
    {
      title: "Scale-ready hardware",
      body: "Structures and boards specified for the loads and layouts of large installations.",
    },
    {
      title: "Predictable lead times",
      body: "In-house production means schedules you can plan a project around.",
    },
    {
      title: "Single accountable supplier",
      body: "One manufacturer across structures, distribution and lighting — fewer handoffs, fewer delays.",
    },
    {
      title: "Site-durable finish",
      body: "Components finished to survive real industrial-site conditions.",
    },
  ] satisfies Feature[],
  figures: [
    { value: "C&I", label: "Primary focus: commercial & industrial installations" },
    { value: "4", label: "Manufactured product lines under one roof" },
    { value: "1", label: "Accountable supplier from spec to delivery" },
  ] satisfies Stat[],
  segmentsEyebrow: "Segments we serve",
  segments: [
    "Industrial rooftops",
    "Ground-mount plants",
    "Captive / commercial campuses",
  ],
  segmentsPlaceholder:
    "[PLACEHOLDER] Specific sectors or named project types — to be added once confirmed.",
  cta: {
    headline: "Tell us what you're building.",
    primaryCta: { label: "Discuss your project", to: "/contact" },
    secondaryCta: { label: "Our products", to: "/products" },
  },
};

/* ── Manufacturing — content/05-manufacturing.md ─────────────────────────── */
export const manufacturingPage = {
  header: {
    eyebrow: "Manufacturing capability",
    headline: "Everything under one roof.",
    intro:
      "From raw metal to finished distribution boards, Farmtek keeps production in-house — which means tighter quality control and lead times you can plan around.",
    banner: headerBanners.manufacturing,
  },
  produceEyebrow: "What we produce",
  produce: [
    {
      title: "Structures",
      body: "Fabricated and finished for durability under real site conditions.",
    },
    {
      title: "ACDB / DCDB",
      body: "Assembled and tested distribution boards ready to install.",
    },
    {
      title: "Lighting",
      body: "Produced to suit industrial and campus lighting needs.",
    },
  ] satisfies Feature[],
  advantageEyebrow: "The in-house advantage",
  advantage: [
    {
      title: "One quality standard",
      body: "Nothing is outsourced to an unknown line; we own the output.",
    },
    {
      title: "Plannable lead times",
      body: "Production scheduled around your project, not a third party's queue.",
    },
    {
      title: "Direct accountability",
      body: "Questions go to the people who made the part.",
    },
  ] satisfies Feature[],
  advantagePlaceholder:
    "[PLACEHOLDER] Facility size, machinery, monthly capacity or workforce — to be added once confirmed by the client.",
  quality: {
    eyebrow: "Quality",
    headline: "Checked before it leaves.",
    body: "Boards are tested and structures are inspected before dispatch, so what reaches the site is ready to install.",
    placeholder:
      "[PLACEHOLDER] Specific QC steps / standards / certifications — to be added once confirmed.",
  },
  cta: {
    headline: "Want to see what we can make for you?",
    primaryCta: { label: "Get in touch", to: "/contact" },
  },
};

/* ── Contact — content/06-contact.md ─────────────────────────────────────── */
export const contactPage = {
  header: {
    eyebrow: "Contact",
    headline: "Talk to Farmtek.",
    intro: "Tell us about your project and we'll get back to you.",
    banner: headerBanners.contact,
  },
  hoursPlaceholder: "[PLACEHOLDER] Business hours — to be added if applicable.",
  mapPlaceholder: "[PLACEHOLDER] Google Maps embed — to be added if wanted.",
  formPlaceholder:
    "[PLACEHOLDER] Form is non-functional until wired to email or a backend. Confirm where enquiries should be delivered.",
};
