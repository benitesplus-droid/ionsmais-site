import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProofSection from "@/components/ProofSection";
import InstallationsSection from "@/components/InstallationsSection";
import BenefitsSection from "@/components/BenefitsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ComparisonSection from "@/components/ComparisonSection";
import CollectiveSection from "@/components/CollectiveSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import FactoryWarrantySection from "@/components/FactoryWarrantySection";
import GuaranteeSection from "@/components/GuaranteeSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MidPageCTA from "@/components/MidPageCTA";

const Index = () => (
  <>
    <Header />
    <HeroSection />
    <ProofSection />
    <InstallationsSection />
    <BenefitsSection />
    <MidPageCTA
      headline="Sua piscina merece essa evolução"
      subtitle="Converse com um especialista e descubra como eliminar o cloro da sua piscina"
      buttonText="Falar com especialista"
      whatsappMessage="Olá! Quero falar com um especialista sobre ionização"
    />
    <HowItWorksSection />
    <ComparisonSection />
    <CollectiveSection />
    <TestimonialsSection />
    <FAQSection />
    <FactoryWarrantySection />
    <GuaranteeSection />
    <CTASection />
    <Footer />
    <WhatsAppButton />
  </>
);

export default Index;
