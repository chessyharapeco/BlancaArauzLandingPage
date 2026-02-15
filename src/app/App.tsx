import { HeroSection } from "./components/HeroSection";
import { TelegraphSection } from "./components/TelegraphSection";
import { PeaceSection } from "./components/PeaceSection";
import { CooperativeSection } from "./components/CooperativeSection";
import { QuotesSection } from "./components/QuotesSection";
import { BiographySection } from "./components/BiographySection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <TelegraphSection />
      <PeaceSection />
      <CooperativeSection />
      <QuotesSection />
      <BiographySection />
      <Footer />
    </div>
  );
}
