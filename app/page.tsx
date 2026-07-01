import { HeroSection } from "@/components/ui/hero-section-5";
import MarqueeTicker from "@/components/home/MarqueeTicker";
import AboutSection from "@/components/home/AboutSection";
import GlobeSection from "@/components/home/GlobeSection";
import QuoteSection from "@/components/home/QuoteSection";
import ServicesSection from "@/components/home/ServicesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden min-h-screen">
      <HeroSection />
      <MarqueeTicker />
      <AboutSection />
      <GlobeSection />
      <QuoteSection />
      <ServicesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
