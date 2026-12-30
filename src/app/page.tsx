import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ProductTourSection } from "@/components/ProductTourSection";
import { MobileAppSection } from "@/components/MobileAppSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { IntegrationsSection } from "@/components/IntegrationsSection";
import { FAQSection } from "@/components/FAQSection";
import { CallToActionSection } from "@/components/CallToActionSection";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-white pt-[77px] pb-[74px] sm:pb-0">
        <HeroSection />
        <FeaturesSection />
        <ProductTourSection />
        <MobileAppSection />
        <ComparisonSection />
        <IntegrationsSection />
        {/* Add TestimonialSection here once a real, approved customer quote is ready. */}
        <FAQSection />
        <CallToActionSection />
        <Footer />
      </main>
      <MobileCtaBar />
    </>
  );
}
