import Navbar            from "./components/Navbar";
import HeroSection       from "./components/HeroSection";
import AboutSection      from "./components/AboutSection";
import StatisticSection  from "./components/StatisticSection";
import ServicesSection   from "./components/ServicesSection";
import FeaturesSection   from "./components/FeaturesSection";
import BenefitsSection   from "./components/BenefitsSection";
import WorkflowSection   from "./components/WorkflowSection";
import FeedbackSection   from "./components/FeedbackSection";
import TestimonialSection from "./components/TestimonialSection";
import CTASection        from "./components/CTASection";
import Footer            from "./components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatisticSection />
      <ServicesSection />
      <FeaturesSection />
      <BenefitsSection />
      <WorkflowSection />
      <FeedbackSection />
      <TestimonialSection />
      <CTASection />
      <Footer />
    </div>
  );
}
