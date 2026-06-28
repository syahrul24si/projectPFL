import Navbar            from "./components/Navbar";
import HeroSection       from "./components/HeroSection";
import AboutSection      from "./components/AboutSection";
import StatisticSection  from "./components/StatisticSection";
import FeaturesSection   from "./components/FeaturesSection";
import BenefitsSection   from "./components/BenefitsSection";
import CTASection        from "./components/CTASection";
import Footer            from "./components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatisticSection />
      <FeaturesSection />
      <BenefitsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
