import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import BiometricSection from "./components/BiometricSection";
import BestFromEvocaSection from "./components/BestFromEvocaSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navbar />
      <HeroSlider />
      <BiometricSection />
      <BestFromEvocaSection />
    </div>
  );
}