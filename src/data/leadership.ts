/* Leadership — Farmtek Solar directors.
   Same people as the parent company (Dev Bhoomi Enterprises).
   Bios are Farmtek-specific placeholders — confirm with client. */

import { company } from "./company";

export type Leader = {
  id: string;
  honorific: string;
  name: string;
  role: string;
  company: string;
  image: { src: string; srcSmall: string; alt: string };
  bio: readonly string[];
  remit: string;
  drives: readonly string[];
};

export const leaders: readonly Leader[] = [
  {
    id: "dharmendra-negi",
    honorific: "Mr.",
    name: "Dharmendra Singh Negi",
    role: "Director",
    company: company.legalName,
    image: {
      src: "/assets/leadership/dharmendra-negi-800.webp",
      srcSmall: "/assets/leadership/dharmendra-negi-480.webp",
      alt: `Mr. Dharmendra Singh Negi, Director of ${company.legalName}`,
    },
    // [PLACEHOLDER] — client to confirm Farmtek-specific bio
    bio: [
      `Dharmendra Singh Negi is a Director of ${company.legalName}, bringing hands-on experience in solar manufacturing and C&I project delivery. He oversees Farmtek's production operations — from structural steel fabrication to ACDB/DCDB assembly — ensuring the hardware behind commercial solar plants meets the quality and lead-time commitments the company is built on.`,
    ],
    remit: "Manufacturing operations & project delivery",
    drives: ["Production quality", "On-time delivery", "C&I partnerships"],
  },
  {
    id: "nirmala-negi",
    honorific: "Mrs.",
    name: "Nirmala Negi",
    role: "Director",
    company: company.legalName,
    image: {
      src: "/assets/leadership/nirmala-negi-800.webp",
      srcSmall: "/assets/leadership/nirmala-negi-480.webp",
      alt: `Mrs. Nirmala Negi, Director of ${company.legalName}`,
    },
    // [PLACEHOLDER] — client to confirm Farmtek-specific bio
    bio: [
      `Nirmala Negi is a Director of ${company.legalName}, managing the company's business operations and client relationships. She ensures transparent dealings and responsive coordination across procurement, dispatch and after-sales — the operational backbone that lets Farmtek deliver consistently to EPC partners and developers across India.`,
    ],
    remit: "Business operations & client relationships",
    drives: ["Transparent dealings", "Client trust", "Operational efficiency"],
  },
] as const;
