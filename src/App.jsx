import { BrowserRouter, Route, Routes } from "react-router-dom";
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
import FooterSection from "./components/FooterSection";
import InstantPaymentsPage from "./pages/InstantPaymentsPage";

function HomePage() {
  return (
    <>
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
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Header />
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/instant-payments" element={<InstantPaymentsPage />} />
        </Routes>

        <FooterSection />
      </div>
    </BrowserRouter>
  );
}