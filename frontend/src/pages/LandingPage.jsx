import "../App.css";
import Navbar from "../components/Navbar/Navbar";
import HeroSection from "../components/HeroSection/HeroSection";
import FeatureCards from "../components/FeatureCards/FeatureCards";

function LandingPage() {
  return (
    <main className="app-shell">
      <div className="background-effects" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>
      <Navbar />
      <HeroSection />
      <FeatureCards />
    </main>
  );
}

export default LandingPage;
