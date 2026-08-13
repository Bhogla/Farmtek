/* Confirmed Farmtek facts — single source of truth, used across pages. */

export const company = {
  legalName: "Farmtek Solar Pvt Ltd",
  shortName: "Farmtek",
  cin: "U35105UT2025PTC018752",
  directors: ["Nirmala Negi", "Dharmendra Singh Negi"],
  focus: "Commercial & Industrial (C&I) solar projects",
  address: {
    line: "Mauja Kuanwala, Dehradun",
    city: "Dehradun",
    state: "Uttarakhand",
  },
  phones: ["+91 96644 71744", "+91 78301 44244"],
  email: "farmteksolarprivatelimited@gmail.com",
  productLines: ["Structures", "ACDB / DCDB", "Lighting", "Custom Fabrication"],
} as const;

export const nav = [
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "C&I Projects", to: "/projects" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Contact", to: "/contact" },
] as const;
