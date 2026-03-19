import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PainPointsSection from "@/components/PainPointsSection";
import SolutionsSection from "@/components/SolutionsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TechnicalSection from "@/components/TechnicalSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import BackToWisaSection from "@/components/BackToWisaSection";
import Footer from "@/components/Footer";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";

const Index = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <PainPointsSection />
      <SolutionsSection />
      <ProcessSection />
      <TestimonialsSection />
      <TechnicalSection />
      <PricingSection />
      <FAQSection />
      <BackToWisaSection />

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <PrivacyPolicyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
};

export default Index;