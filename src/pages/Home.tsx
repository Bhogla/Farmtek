import { Hero } from "../components/sections/Hero";
import { Positioning } from "../components/sections/Positioning";
import { Teasers } from "../components/sections/Teasers";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { closingCta } from "../data/home";

/** Home — peach hero → dark positioning band → editorial index → red CTA card. */
export function Home() {
  return (
    <>
      <Hero />
      <Positioning />
      <Teasers />
      <FeaturedCta
        headline={closingCta.headline}
        primaryCta={closingCta.primaryCta}
        secondaryCta={closingCta.secondaryCta}
      />
    </>
  );
}
