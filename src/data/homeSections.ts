/* Homepage-expansion content — placeholder data for the new sections.
   Kept separate from components, same pattern as data/home.ts & data/pages.ts.
   ⚠️  Search "PLACEHOLDER" to find every value the client must confirm before launch.

   Images: real free stock from Unsplash (verified loading). Each carries a
   description of the photo the client should ultimately swap in — replace the
   `photoId` (and `alt`) with the client's own asset when available. */

/** Build a sized Unsplash CDN url from a photo id. */
export const img = (photoId: string, w = 1100) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${w}&q=70`;

/* ── NEW 1 — Trust strip ─────────────────────────────────────────────────── */
export type TrustStat = { value: number; suffix?: string; prefix?: string; label: string };
export const trustStats: TrustStat[] = [
  { value: 12, suffix: "+", label: "Years in operation" }, // PLACEHOLDER
  { value: 8000, suffix: "+", label: "Tonnes fabricated" }, // PLACEHOLDER
  { value: 400, suffix: "+", label: "Projects delivered" }, // PLACEHOLDER
  { value: 14, label: "States served" }, // PLACEHOLDER
];

/* ── NEW 2 — Products (expanded) ─────────────────────────────────────────── */
export type ProductSpec = {
  slug: string;
  name: string;
  photoId: string;
  // PLACEHOLDER: client to replace — the photo this slot should ultimately show.
  alt: string;
  specs: { label: string; value: string }[];
  pdf: string; // PLACEHOLDER: link to the product's spec-sheet PDF
};

export const productSpecs: ProductSpec[] = [
  {
    slug: "mounting-structures",
    name: "Mounting Structures",
    photoId: "1545209463-e2825498edbf",
    alt: "Rows of solar modules on Farmtek ground-mount structures",
    specs: [
      { label: "Steel type", value: "Hot-dip galvanized / pre-galvanized / Galvalume" }, // PLACEHOLDER
      { label: "Coating", value: "80–120 microns (HDG) · 120–275 GSM (pre-galv)" }, // PLACEHOLDER
      { label: "Sections", value: "C-channel, L-angle, HAT, purlin" }, // PLACEHOLDER
      { label: "Wind load", value: "Rated to 150–180 km/h" }, // PLACEHOLDER
      { label: "Tilt options", value: "Fixed 10°–30°, seasonal & custom" }, // PLACEHOLDER
    ],
    pdf: "#", // PLACEHOLDER: Structures spec sheet
  },
  {
    slug: "acdb-dcdb",
    name: "ACDB / DCDB",
    photoId: "1559302504-64aae6ca6b6d",
    alt: "Technician wiring a solar power distribution board",
    specs: [
      { label: "Current rating", value: "Up to 630 A (AC) · up to 250 A (DC)" }, // PLACEHOLDER
      { label: "Voltage", value: "415 V AC · up to 1000 V DC" }, // PLACEHOLDER
      { label: "Enclosure", value: "IP54 / IP65, powder-coated MS or FRP" }, // PLACEHOLDER
      { label: "Protection", value: "SPD (Type 1/2), MCB / MCCB, fuse isolators" }, // PLACEHOLDER
    ],
    pdf: "#", // PLACEHOLDER: ACDB/DCDB spec sheet
  },
  {
    slug: "lighting",
    name: "Lighting",
    photoId: "1613665813446-82a78c468a1d",
    alt: "Solar-powered lighting installed across an industrial rooftop at dusk",
    specs: [
      { label: "Wattage range", value: "20 W – 200 W" }, // PLACEHOLDER
      { label: "Types", value: "Street light · flood light · high-mast" }, // PLACEHOLDER
      { label: "Mounting", value: "Pole, wall & mast — solar-ready" }, // PLACEHOLDER
    ],
    pdf: "#", // PLACEHOLDER: Lighting spec sheet
  },
  {
    slug: "custom-fabrication",
    name: "Custom Fabrication",
    photoId: "1504328345606-18bbc8c9d7d1",
    alt: "Welding and steel fabrication of custom solar components in the Farmtek workshop",
    specs: [
      { label: "Capability", value: "Made-to-spec metalwork, built to client drawings" }, // PLACEHOLDER
      { label: "Finishing", value: "Cutting, welding, galvanizing & powder-coating" }, // PLACEHOLDER
    ],
    pdf: "#", // PLACEHOLDER: Custom fabrication capability sheet
  },
];

/* ── NEW 4 — C&I Projects / Portfolio ────────────────────────────────────── */
export type Project = {
  name: string;
  location: string;
  capacity: string;
  supplied: string;
  year: string;
  photoId: string;
  alt: string;
};
// All fields below are PLACEHOLDER — client to confirm real projects.
export const projects: Project[] = [
  {
    name: "Industrial rooftop plant",
    location: "Haridwar, Uttarakhand",
    capacity: "2.4 MWp",
    supplied: "Mounting structures · ACDB/DCDB",
    year: "2024",
    photoId: "1508514177221-188b1cf16e9d",
    alt: "Large industrial rooftop solar plant",
  },
  {
    name: "Ground-mount solar farm",
    location: "Jaipur, Rajasthan",
    capacity: "5.0 MWp",
    supplied: "Ground-mount structures",
    year: "2023",
    photoId: "1497440001374-f26997328c1b",
    alt: "Aerial view of a ground-mount solar farm",
  },
  {
    name: "Commercial campus rooftop",
    location: "Dehradun, Uttarakhand",
    capacity: "850 kWp",
    supplied: "Structures · lighting",
    year: "2024",
    photoId: "1611365892117-00ac5ef43c90",
    alt: "Commercial building rooftop covered with solar panels",
  },
  {
    name: "Utility ground-mount",
    location: "Bhopal, Madhya Pradesh",
    capacity: "8.0 MWp",
    supplied: "Structures · ACDB/DCDB",
    year: "2023",
    photoId: "1497435334941-8c899ee9e8e9",
    alt: "Utility-scale ground-mount solar plant seen from above",
  },
  {
    name: "Captive industrial plant",
    location: "Roorkee, Uttarakhand",
    capacity: "1.6 MWp",
    supplied: "Structures · custom fabrication",
    year: "2022",
    photoId: "1509391366360-2e959784a276",
    alt: "Rows of solar panels at an industrial captive plant",
  },
];

/* ── NEW 5 — Manufacturing ───────────────────────────────────────────────── */
export const manufacturingSection = {
  // PLACEHOLDER paragraph — refine with confirmed facility details.
  body: "From raw steel to finished distribution boards, Farmtek keeps production in-house at our Dehradun facility. Cutting, welding, galvanizing, board assembly and QC all happen under one roof — which is how we hold a single quality standard and lead times you can plan a project around.",
  stats: [
    { value: "50,000", label: "sq ft plant area" }, // PLACEHOLDER
    { value: "600+", label: "tonnes / month capacity" }, // PLACEHOLDER
    { value: "In-house", label: "galvanizing & QC" }, // PLACEHOLDER
  ],
  photos: [
    { photoId: "1581092160607-ee22621dd758", alt: "Farmtek engineers inspecting components on the shop floor" },
    { photoId: "1504328345606-18bbc8c9d7d1", alt: "Welding and steel fabrication in the workshop" },
    { photoId: "1559302504-64aae6ca6b6d", alt: "Assembly and QC of a distribution board" },
  ],
};

/* ── NEW 6 — How We Work (process timeline) ──────────────────────────────── */
export type Step = { title: string; body: string };
export const processSteps: Step[] = [
  { title: "Enquiry", body: "Share your load, site and drawings — we scope the requirement." }, // PLACEHOLDER
  { title: "Design & drawings", body: "Structural and electrical drawings prepared and approved with you." }, // PLACEHOLDER
  { title: "Fabrication", body: "Cutting, forming and welding to the approved design in-house." }, // PLACEHOLDER
  { title: "Galvanizing & QC", body: "Protective finish applied, then inspected before it ships." }, // PLACEHOLDER
  { title: "Dispatch & support", body: "Packed, dispatched on schedule, with support through installation." }, // PLACEHOLDER
];

/* ── NEW 7 — Certifications & Standards ──────────────────────────────────── */
// Logo placeholders rendered as grayscale name chips. PLACEHOLDER — client to
// confirm which certifications/standards they actually hold and supply logos.
export const certifications = [
  { name: "ISO 9001", note: "Quality management" },
  { name: "BIS", note: "Bureau of Indian Standards" },
  { name: "IEC", note: "Int'l electrotechnical standards" },
  { name: "MNRE", note: "Ministry of New & Renewable Energy" },
];
export const warrantyLine = "Up to 25-year structural warranty on galvanized mounting systems."; // PLACEHOLDER

/* ── NEW 8 — Impact stats counter ────────────────────────────────────────── */
// `value` is the numeric target for the count-up; `suffix`/`prefix` frame it.
export type ImpactStat = { value: number; suffix?: string; prefix?: string; label: string };
export const impactStats: ImpactStat[] = [
  { value: 250, suffix: "+", label: "MW supplied" }, // PLACEHOLDER
  { value: 8000, suffix: "+", label: "Tonnes fabricated" }, // PLACEHOLDER
  { value: 400, suffix: "+", label: "Projects delivered" }, // PLACEHOLDER
  { value: 14, label: "States served" }, // PLACEHOLDER
  { value: 12, suffix: "+", label: "Years in operation" }, // PLACEHOLDER
];

/* ── NEW 9 — Testimonials / Clients ──────────────────────────────────────── */
export type Testimonial = { quote: string; name: string; role: string; company: string };
// PLACEHOLDER — replace with real, attributable client quotes.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Farmtek's structures arrived on schedule and fit the layout exactly. Having one supplier for structures and boards took real friction out of the project.",
    name: "[Client name]",
    role: "Project Head",
    company: "[EPC company]",
  },
  {
    quote:
      "The fabrication quality is consistent and the galvanizing holds up on our sites. They're now a default vendor for our C&I rooftops.",
    name: "[Client name]",
    role: "Procurement Lead",
    company: "[Developer]",
  },
  {
    quote:
      "Responsive team, clean drawings, and lead times we could actually plan around. That's rare in this segment.",
    name: "[Client name]",
    role: "Director",
    company: "[Solar EPC]",
  },
];
// Client / EPC logo placeholders (grayscale name chips). PLACEHOLDER.
export const clientLogos = ["[EPC One]", "[Developer Two]", "[Group Three]", "[Energy Four]", "[Solar Five]"];

/* ── NEW 10 — FAQ ────────────────────────────────────────────────────────── */
export type Faq = { q: string; a: string };
// PLACEHOLDER answers — client to confirm exact figures/policies.
export const faqs: Faq[] = [
  {
    q: "What are your typical lead times?",
    a: "Standard mounting structures typically ship within 2–4 weeks of approved drawings; larger or custom orders are scheduled against your project timeline. [PLACEHOLDER — confirm]",
  },
  {
    q: "Do you take on custom fabrication?",
    a: "Yes. We build made-to-spec metalwork to your drawings — cutting, welding, galvanizing and powder-coating in-house. Share a drawing and we'll quote it. [PLACEHOLDER — confirm]",
  },
  {
    q: "Is there a minimum order quantity?",
    a: "MOQs vary by product line. Structures are best suited to C&I-scale volumes; smaller trial orders can be discussed. [PLACEHOLDER — confirm]",
  },
  {
    q: "Which states do you deliver to?",
    a: "We supply across multiple Indian states and arrange dispatch to your site. Tell us the location and we'll confirm logistics. [PLACEHOLDER — confirm]",
  },
  {
    q: "What warranty do you offer?",
    a: "Galvanized structural systems carry a long-term structural warranty; boards and lighting carry their respective product warranties. [PLACEHOLDER — confirm exact terms]",
  },
  {
    q: "Do your products meet Indian standards?",
    a: "Products are manufactured to relevant BIS/IEC standards and finished for real site conditions. Certification details available on request. [PLACEHOLDER — confirm]",
  },
  {
    q: "Can you supply structures, boards and lighting together?",
    a: "Yes — that's the point of Farmtek. One accountable supplier across structures, ACDB/DCDB and lighting means fewer handoffs and one point of contact.",
  },
];
