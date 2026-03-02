import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { AIIntelligenceSection } from "./components/AIIntelligenceSection";
import { SocialProofSection } from "./components/SocialProofSection";
import { PricingSection } from "./components/PricingSection";
import { EnterpriseCTA } from "./components/EnterpriseCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AIIntelligenceSection />
      <SocialProofSection />
      <PricingSection />
      <EnterpriseCTA />
      <Footer />
    </div>
  );
}
