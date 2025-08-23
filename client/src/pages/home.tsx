import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import BenefitsSection from "@/components/benefits-section";
import ServicesSection from "@/components/services-section";
import GallerySection from "@/components/gallery-section";
import StatsSection from "@/components/stats-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Mic } from "lucide-react";

export default function Home() {
  const openMobileVoiceAgent = () => {
    // Open AI Voice Agent in new window for mobile
    window.open('https://alvaroc.github.io/emma-ai-agent/', '_blank', 'width=400,height=600,scrollbars=yes,resizable=yes');
  };

  return (
    <>
      <Navigation />
      <HeroSection />
      <BenefitsSection />
      <ServicesSection />
      <GallerySection />
      <StatsSection />
      <ContactSection />
      <Footer />
      
      {/* Floating AI Agent Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <Button
          size="lg"
          className="w-16 h-16 rounded-full bg-green-primary hover:bg-green-accent shadow-2xl ai-voice-animation"
          onClick={openMobileVoiceAgent}
          data-testid="button-mobile-voice-agent"
        >
          <Mic className="h-6 w-6" />
        </Button>
      </div>
    </>
  );
}
