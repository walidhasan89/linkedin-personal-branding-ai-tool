import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AudienceReach from "./components/AudienceReach";
import AuthorityAccumulation from "./components/AuthorityAccumulation";
import HowItWorks from "./components/HowItWorks";
import Strategy from "./components/Strategy";
import WhoItsFor from "./components/WhoItsFor";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "#070b14", fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
      <Navbar />
      <Hero />
      <AudienceReach />
      <AuthorityAccumulation />
      <HowItWorks />
      <Strategy />
      <WhoItsFor />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
