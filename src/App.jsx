import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IntroSection from './components/IntroSection';
import StatsSection from './components/StatsSection';
import VillaCollection from './components/VillaCollection';
import PricingSection from './components/PricingSection';
import AmenitiesSection from './components/AmenitiesSection';
import TestimonialsSection from './components/TestimonialsSection';
import LocationSection from './components/LocationSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import ZaloWidget from './components/ZaloWidget';
import LeadPopup from './components/LeadPopup';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-wood-400 selection:text-wood-900">
      <Navbar />
      <main>
        <HeroSection />
        <IntroSection />
        <StatsSection />
        <VillaCollection />
        <PricingSection />
        <AmenitiesSection />
        <TestimonialsSection />
        <LocationSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />

      {/* Marketing & Lead Generation overlays */}
      <StickyCTA />
      <ZaloWidget />
      <LeadPopup />
    </div>
  );
}
