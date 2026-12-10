import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navbar />
      <HeroSlider />
    </div>
  );
}