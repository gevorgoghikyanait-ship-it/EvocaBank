import { useState } from "react";
import "./HeroSlider.css";

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(8);
  const totalSlides = 11;

  const imgUrl =
    "https://www.evoca.am/images-cache/sliders/1/16178035964191/79381d3e68fdf7ec25c5837a19ce5821-577x486.jpg";

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <section className="evoca-hero-wrapper">
      <div className="evoca-hero">
        <div className="evoca-hero-container">
          {/* Ձախ տեքստային հատված */}
          <div className="evoca-hero-content">
            <h1 className="evoca-hero-title">
              Հիփոթեքային վարկեր
              <br />
              Evocabank-ում՝ ամենահարմար
              <br />
              պայմաններով
            </h1>

            <p className="evoca-hero-subtitle">
              Ձեռք բեր քո երազանքի բնակարանը՝ ցածր տոկոսադրույքով։
            </p>

            <a href="#mortgage" className="evoca-hero-btn">
              Իմանալ ավելին
            </a>
          </div>

          {/* Աջ նկարի հատված */}
          <div className="evoca-hero-image-box">
            <img
              src={imgUrl}
              alt="Հիփոթեքային վարկեր Evocabank-ում"
              className="evoca-hero-image"
            />
          </div>
        </div>

        {/* Սլայդերի ներքևի սլաքներ և կետիկներ */}
        <div className="evoca-slider-controls">
          <button
            onClick={handlePrev}
            aria-label="Նախորդ սլայդ"
            className="evoca-slider-arrow"
          >
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 7H1M1 7L7 1M1 7L7 13"
                stroke="#6D28D9"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="evoca-slider-dots">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Սլայդ ${idx + 1}`}
                className={`evoca-dot ${activeSlide === idx ? "active" : ""}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Հաջորդ սլայդ"
            className="evoca-slider-arrow"
          >
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 7H19M19 7L13 1M19 7L13 13"
                stroke="#6D28D9"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Ներքևի աջ անկյունում լողացող զանգի կոճակ */}
        <button aria-label="Զանգահարել" className="evoca-floating-phone">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="#6D28D9"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
          </svg>
        </button>

        {/* Ներքևի աջ անկյունում օնլայն չատի ժապավեն */}
        <div className="evoca-floating-chat">
          <span className="evoca-chat-text">Գրեք մեզ, մենք օնլայն ենք !</span>
          <span className="evoca-chat-badge" />
        </div>
      </div>
    </section>
  );
}