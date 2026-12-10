import { useState } from "react";
import "./PartnersSection.css";

const HAND_IMG_URL = "https://www.evoca.am/img/hand.png";

const PARTNERS = [
  {
    id: "dignisi",
    name: "DIGNISI",
    url: "#dignisi",
    renderLogo: () => (
      <div className="evoca-partner-logo-dignisi" aria-label="DIGNISI">
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 14.5L18 7.5L28 14.5V26.5C28 27.6 27.1 28.5 26 28.5H10C8.9 28.5 8 27.6 8 26.5V14.5Z"
            stroke="#585B63"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M14 21.5H20.5C22.2 21.5 23.5 20.2 23.5 18.5C23.5 16.8 22.2 15.5 20.5 15.5H14V21.5Z"
            stroke="#585B63"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
        <span>DIGNISI</span>
      </div>
    ),
  },
  {
    id: "wizzy",
    name: "WIZZY kids business club",
    url: "#wizzy",
    renderLogo: () => (
      <div className="evoca-partner-logo-wizzy" aria-label="WIZZY kids business club">
        <div className="evoca-wizzy-word">WIZZY</div>
        <div className="evoca-wizzy-sub">kids business club</div>
      </div>
    ),
  },
  {
    id: "kamoblog",
    name: "KAMOBLOG 15",
    url: "#kamoblog",
    renderLogo: () => (
      <div className="evoca-partner-logo-kamo" aria-label="KAMOBLOG 15">
        <span className="evoca-kamo-num">15</span>
        <div className="evoca-kamo-oval">
          <span>KA</span>
          <span>MO</span>
          <span>BLOG</span>
        </div>
      </div>
    ),
  },
  {
    id: "evoca-club",
    name: "Evoca Club",
    url: "#evoca-club",
    renderLogo: () => (
      <div className="evoca-partner-logo-generic">
        <span className="evoca-generic-mark">EVOCA</span>
        <span className="evoca-generic-sub">PARTNER CLUB</span>
      </div>
    ),
  },
];

export default function PartnersSection({ onAllPartnersClick }) {
  const [startIndex, setStartIndex] = useState(0);
  const [handError, setHandError] = useState(false);

  const visiblePartners = Array.from({ length: 3 }, (_, offset) => {
    const idx = (startIndex + offset) % PARTNERS.length;
    return PARTNERS[idx];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + PARTNERS.length) % PARTNERS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % PARTNERS.length);
  };

  return (
    <section
      className="evoca-partners-section"
      aria-labelledby="evoca-partners-heading"
    >
      <div className="evoca-partners-container">
        {/* Ձախ տեքստային բլոկը */}
        <div className="evoca-partners-info">
          <h2 id="evoca-partners-heading" className="evoca-partners-title">
            Գործընկերներ
          </h2>

          <p className="evoca-partners-desc">
            Դարձե՛ք Evocabank-ի Գործընկեր և եկեք միասին գնանք դեպի գունեղ նոր
            իրականություն: Դառնալով Evoca ընտանիքի անդամ՝ Դուք մուտք կգործեք
            ժամանակակից և յուրահատուկ աշխարհ: Մենք մշտապես բաց ենք հետաքրքիր
            առաջարկների ու համագործակցությունների համար:
          </p>

          <a
            href="#all-partners"
            className="evoca-partners-all-btn"
            onClick={(e) => {
              if (onAllPartnersClick) {
                e.preventDefault();
                onAllPartnersClick();
              }
            }}
          >
            <span>Բոլոր գործընկերները</span>
            <svg
              width="7"
              height="12"
              viewBox="0 0 7 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L5.5 6L1.5 10.5"
                stroke="#5D12D2"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* Աջ գրաֆիկական և գործընկերների սլայդերի հատվածը */}
        <div className="evoca-partners-visual">
          {/* Դեղին կետիկավոր շրջանակ */}
          <div className="evoca-partners-dotted-ring" aria-hidden="true" />

          {/* Ձեռքի նկարը */}
          {!handError ? (
            <img
              src={HAND_IMG_URL}
              alt=""
              aria-hidden="true"
              className="evoca-partners-hand-img"
              onError={() => setHandError(true)}
            />
          ) : null}

          {/* Գործընկերների կոնտեյներ՝ ձախ/աջ սլաքներով և 3 տեսանելի քարտով */}
          <div className="evoca-partners-strip">
            <button
              type="button"
              className="evoca-partners-nav-btn is-prev"
              onClick={handlePrev}
              aria-label="Նախորդ գործընկերները"
            >
              <svg
                width="8"
                height="14"
                viewBox="0 0 8 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6.5 1.5L1.5 7L6.5 12.5"
                  stroke="#5D12D2"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="evoca-partners-items">
              {visiblePartners.map((partner) => (
                <a
                  key={partner.id}
                  href={partner.url}
                  className="evoca-partner-card"
                  title={partner.name}
                >
                  {partner.renderLogo()}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="evoca-partners-nav-btn is-next"
              onClick={handleNext}
              aria-label="Հաջորդ գործընկերները"
            >
              <svg
                width="8"
                height="14"
                viewBox="0 0 8 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1.5 1.5L6.5 7L1.5 12.5"
                  stroke="#5D12D2"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}