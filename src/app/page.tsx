import HeaderNavigation from "@/components/sections/header-navigation";
import HeroSection from "@/components/sections/hero-section";
import StatsCardsFeature from "@/components/sections/stats-cards-feature";
import BentoGridFeatures from "@/components/sections/bento-grid-features";
import TestimonialsSection from "@/components/sections/testimonials-section";
import PricingSection from "@/components/sections/pricing-section";
import FaqSection from "@/components/sections/faq-section";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <HeaderNavigation />
      <main>
        <HeroSection />
        <StatsCardsFeature />
        <BentoGridFeatures />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
