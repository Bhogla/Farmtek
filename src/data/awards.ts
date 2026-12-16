/* Founders' recognition — awards received by the directors or their
   parent company Dev Bhoomi Enterprises. These are NOT Farmtek awards;
   every entry is captioned with who actually received it. */

export type Award = {
  id: string;
  title: string;
  givenBy: string;
  /** Who actually received the award — shown on card. */
  recipient: string;
  date: string;
  primaryImage: { lg: string; sm: string; alt: string };
  extraImages?: { lg: string; sm: string; alt: string }[];
};

export const awards: Award[] = [
  {
    id: "reda-renewx-2026",
    title: "Women Entrepreneur Excellence Award",
    givenBy:
      "Renewable Energy Development Association (REDA) Uttarakhand at RenewX 2026",
    recipient: "Awarded to Dev Bhoomi Enterprises — received by Mrs. Nirmala Negi",
    date: "4 Oct 2026, Dehradun",
    primaryImage: {
      lg: "/assets/awards/reda-renewx-2026-plaque-lg.webp",
      sm: "/assets/awards/reda-renewx-2026-plaque-sm.webp",
      alt: "Women Entrepreneur Excellence Award plaque received at RenewX 2026",
    },
    extraImages: [
      {
        lg: "/assets/awards/reda-renewx-2026-trophies-lg.webp",
        sm: "/assets/awards/reda-renewx-2026-trophies-sm.webp",
        alt: "REDA RenewX 2026 award plaque displayed alongside a gold trophy",
      },
    ],
  },
  {
    id: "sunstellar-best-sales",
    title: "1st Position — Best Sales in Solar Water Heater, FY 2025–26",
    givenBy: "Sun Stellar × Stellar Sanitar",
    recipient: "Awarded to Mr. Dharmendra Singh Negi, Dev Bhoomi Enterprises",
    date: "FY 2025–26",
    primaryImage: {
      lg: "/assets/awards/sunstellar-best-sales-trophy-lg.webp",
      sm: "/assets/awards/sunstellar-best-sales-trophy-lg.webp",
      alt: "Crystal trophy for 1st position in best sales of solar water heaters, FY 2025–26",
    },
    extraImages: [
      {
        lg: "/assets/awards/sunstellar-best-sales-handover-lg.webp",
        sm: "/assets/awards/sunstellar-best-sales-handover-lg.webp",
        alt: "Handover of the solar water heater best-sales award to Mr. Dharmendra Singh Negi",
      },
      {
        lg: "/assets/awards/sunstellar-best-sales-poster-lg.webp",
        sm: "/assets/awards/sunstellar-best-sales-poster-sm.webp",
        alt: "Sun Stellar best-sales award announcement poster featuring Dev Bhoomi Enterprises",
      },
    ],
  },
  {
    id: "farmson-partner",
    title: "Partner Recognition",
    givenBy: "Farmson Solar",
    recipient: "Awarded to Shri Dharmendra Singh Negi",
    date: "FY 2025–26",
    primaryImage: {
      lg: "/assets/awards/farmson-partner-plaque-lg.webp",
      sm: "/assets/awards/farmson-partner-plaque-sm.webp",
      alt: "Farmson Solar partner recognition plaque for exceptional sales performance",
    },
  },
  {
    id: "firstview-suryaghar-yatra",
    title: "Felicitated at Suryaghar Yatra, Dehradun",
    givenBy: "FirstVIEW Intelligent Business",
    recipient: "Awarded to Mr. Dharmendra Singh Negi",
    date: "2026",
    primaryImage: {
      lg: "/assets/awards/firstview-suryaghar-yatra-stage-lg.webp",
      sm: "/assets/awards/firstview-suryaghar-yatra-stage-sm.webp",
      alt: "Mr. Dharmendra Singh Negi felicitated on stage at Suryaghar Yatra, Dehradun",
    },
  },
  {
    id: "firstview-solar-contractors-meet-2026",
    title: "Honoured at Solar Contractors Meet 2026, Dehradun",
    givenBy: "FirstVIEW Intelligent Business",
    recipient: "Awarded to Mr. Dharmendra Singh Negi",
    date: "2026",
    primaryImage: {
      lg: "/assets/awards/firstview-solar-contractors-meet-2026-lg.webp",
      sm: "/assets/awards/firstview-solar-contractors-meet-2026-sm.webp",
      alt: "Mr. Dharmendra Singh Negi honoured at Solar Contractors Meet 2026, Dehradun",
    },
  },
];
