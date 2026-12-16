import { Hero, sageField } from "../components/sections/Hero";
import { TrustStrip } from "../components/sections/TrustStrip";
import { MarqueeScroller } from "../components/MarqueeScroller";
import { Products } from "../components/sections/Products";
import { SavingsCalculator } from "../components/sections/SavingsCalculator";
import { Positioning } from "../components/sections/Positioning";
import { Portfolio } from "../components/sections/Portfolio";
import { Manufacturing } from "../components/sections/Manufacturing";
import { HowWeWork } from "../components/sections/HowWeWork";
import { Certifications } from "../components/sections/Certifications";
import { ImpactStats } from "../components/sections/ImpactStats";
import { Testimonials } from "../components/sections/Testimonials";
import { Faq } from "../components/sections/Faq";
import { Teasers } from "../components/sections/Teasers";
import { FeaturedCta } from "../components/sections/FeaturedCta";
import { closingCta } from "../data/home";

/**
 * Home — expanded B2B homepage.
 *
 * Existing sections kept as-is: Hero, Positioning ("Why Farmtek"), Teasers
 * ("Explore Farmtek"), and the closing FeaturedCta. New on-brand sections are
 * inserted around them; the duplicate product-line tiles were removed from
 * Positioning so the four lines now live once, in <Products />.
 */
export function Home() {
  return (
    <>
      <div
        style={{
          background: sageField,
          marginTop: "calc(var(--nav-height) * -1)",
        }}
      >
        <Hero />
      </div>
      <TrustStrip />
      <MarqueeScroller />
      <Products />
      <SavingsCalculator />
      <Positioning />
      <Portfolio />
      <Manufacturing />
      <HowWeWork />
      <Certifications />
      <ImpactStats />
      <Testimonials />
      <Faq />
      <Teasers />
      <FeaturedCta
        headline={closingCta.headline}
        primaryCta={closingCta.primaryCta}
        secondaryCta={closingCta.secondaryCta}
      />
    </>
  );
}
