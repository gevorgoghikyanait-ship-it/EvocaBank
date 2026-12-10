import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import BiometricSection from "./components/BiometricSection";
import BestFromEvocaSection from "./components/BestFromEvocaSection";
import CardsShowcaseSection from "./components/CardsShowcaseSection";
import CalculatorsSection from "./components/CalculatorsSection";
import OnlineMobileBankingSection from "./components/OnlineMobileBankingSection";
import PartnersSection from "./components/PartnersSection";
import LatestNewsSection from "./components/LatestNewsSection";
import RatesAndAddressesSection from "./components/RatesAndAddressesSection";
import ReviewsSection from "./components/ReviewsSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navbar />
      <HeroSlider />
      <BiometricSection />
      <BestFromEvocaSection />
      <CardsShowcaseSection />
      <CalculatorsSection />
      <OnlineMobileBankingSection />
      <PartnersSection />
      <LatestNewsSection />
      <RatesAndAddressesSection />
      <ReviewsSection />
    </div>
  );
}