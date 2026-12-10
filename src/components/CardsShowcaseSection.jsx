import { useState } from "react";
import "./CardsShowcaseSection.css";

const CARDS_DATA = [
  {
    id: "arca-classic",
    title: "Arca Classic",
    shortLabel: "Arca Classic",
    image:
      "https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png",
    description: [
      "Ձեռք բեր Arca Classic քարտը և կատարիր քո գործարքները մեր նորած քարտի օգնությամբ:",
      "Ընդամենը մեկ հպում EvocaTOUCH հավելվածում և վերջ: Քարտը կարող ես ստանալ նույնիսկ առանց Բանկ այցելելու՝ հավելվածում նշելով առաքման տարբերակը: Evocabank-ը մշտապես հոգում է քո հարմարավետության մասին:",
    ],
  },
  {
    id: "visa-digital",
    title: "Visa Digital",
    shortLabel: "Visa Digital",
    image:
      "https://www.evoca.am/images-cache/cards/1/17404717289057/415x261.png",
    description: [
      "Ձեռք բեր Visa Digital քարտը և կատարիր քո գործարքները արագ ու ապահով՝ ցանկացած պահի:",
      "Ակտիվացրու այն EvocaTOUCH հավելվածում ընդամենը մի քանի քայլով և օգտվիր թվային քարտի բոլոր առավելություններից առանց ֆիզիկական սպասման:",
    ],
  },
  {
    id: "mastercard-world-digital",
    title: "Mastercard World Digital",
    shortLabel: "Mastercard World Digital",
    image:
      "https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png",
    description: [
      "Բացահայտիր Mastercard World Digital քարտի հարմարավետությունը ամենօրյա և միջազգային վճարումների համար:",
      "Կառավարիր քարտի տվյալները, սահմանաչափերն ու գործարքները անմիջապես EvocaTOUCH հավելվածում:",
    ],
  },
  {
    id: "digital-gift-card",
    title: "Digital Gift Card",
    shortLabel: "Digital Gift Card",
    image:
      "https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png",
    description: [
      "Նվիրիր Digital Gift Card՝ հարմար և ժամանակակից լուծում ցանկացած առիթի համար:",
      "Ուղարկիր թվային նվեր քարտը հեշտ ու արագ՝ տալով ստացողին ընտրելու ազատություն:",
    ],
  },
];

export default function CardsShowcaseSection({ onDetailsClick }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCard = CARDS_DATA[activeIndex];

  // Կողային ցանկում ցուցադրում ենք մյուս 3 քարտերը՝ պահպանելով նկարի 3 կողային տարրերի դասավորությունը
  const sidebarItems = CARDS_DATA.map((card, index) => ({
    ...card,
    index,
  })).filter((item) => item.index !== activeIndex);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CARDS_DATA.length) % CARDS_DATA.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CARDS_DATA.length);
  };

  return (
    <section className="evoca-cards-section" aria-label="Քարտերի ցուցադրություն">
      <div className="evoca-cards-container">
        {/* Ձախ ուղղահայաց ցանկ՝ վերևի/ներքևի սլաքներով և 3 փոքր քարտերով */}
        <aside className="evoca-cards-sidebar" aria-label="Այլ քարտեր">
          <button
            type="button"
            className="evoca-cards-arrow-btn"
            onClick={handlePrev}
            aria-label="Նախորդ քարտը"
          >
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
              <path
                d="M2 8L8 2L14 8"
                stroke="#5D12D2"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="evoca-cards-thumbs">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="evoca-cards-thumb-item"
                onClick={() => setActiveIndex(item.index)}
              >
                <span className="evoca-cards-thumb-box">
                  <img
                    src={item.image}
                    alt={item.shortLabel}
                    className="evoca-cards-thumb-img"
                  />
                </span>
                <span className="evoca-cards-thumb-label">{item.shortLabel}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="evoca-cards-arrow-btn"
            onClick={handleNext}
            aria-label="Հաջորդ քարտը"
          >
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
              <path
                d="M2 2L8 8L14 2"
                stroke="#5D12D2"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </aside>

        {/* Կենտրոնական մեծ քարտը և ներքևի փափուկ ստվերը */}
        <div className="evoca-cards-featured">
          <div className="evoca-cards-hero-wrap">
            <img
              key={activeCard.id}
              src={activeCard.image}
              alt={activeCard.title}
              className="evoca-cards-hero-img"
            />
          </div>
          <div className="evoca-cards-hero-shadow" aria-hidden="true" />
        </div>

        {/* Աջ տեղեկատվական բլոկը */}
        <div className="evoca-cards-info">
          <h2 className="evoca-cards-title">{activeCard.title}</h2>

          <div className="evoca-cards-desc-group">
            {activeCard.description.map((paragraph, idx) => (
              <p key={idx} className="evoca-cards-desc">
                {paragraph}
              </p>
            ))}
          </div>

          <button
            type="button"
            className="evoca-cards-more-btn"
            onClick={() => onDetailsClick?.(activeCard)}
          >
            Մանրամասն
          </button>
        </div>
      </div>
    </section>
  );
}