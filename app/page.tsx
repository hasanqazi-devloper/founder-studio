import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ClientsSection from "@/components/ClientsSection";
import ProcessSection from "@/components/ProcessSection";
import PricingSection from "@/components/PricingSection";
import CtaSection from "@/components/CtaSection";

export default function StudioFoundersHomePage() {
  return (
    <div className="w-full flex flex-col items-stretch justify-start bg-[#091315] text-[#F3E7D9] font-sans m-0 p-0">
      {/* Section 1: Hero (Dark Gradient) */}
      <Hero />

      {/* Section 2: About Us - Mission & Vision (Warm Cream) */}
      <AboutSection />

      {/* Section 3: Our Services Carousel (Dark Gradient) */}
      <ServicesSection />

      {/* Section 4: Our Portfolio Showcase (Warm Cream) */}
      <PortfolioSection />

      {/* Section 5: Our Clients Strip (Dark / Cream Blend) */}
      <ClientsSection />

      {/* Section 6: Our Process - 5 Steps (Warm Cream) */}
      <ProcessSection />

      {/* Section 7: Pricing Plans (Dark Gradient) */}
      <PricingSection />

      {/* Section 8: Final CTA Banner (Dark Gradient) */}
      <CtaSection />
    </div>
  );
}