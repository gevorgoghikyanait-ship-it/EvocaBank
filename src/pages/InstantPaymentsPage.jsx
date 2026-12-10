import "./InstantPaymentsPage.css";

const MAIN_PAYMENT_CARDS = [
  {
    id: "evocabank",
    title: "EVOCABANK",
    highlightTitle: true,
    iconType: "evoca",
    imgSrc: "",
    href: "#evocabank",
  },
  {
    id: "international-mobile",
    title: "Միջազգային բջջային օպերատորներ",
    highlightTitle: false,
    iconType: "globe",
    imgSrc: "",
    href: "#international-mobile",
  },
  {
    id: "utilities",
    title: "Կոմունալ վճարումներ",
    highlightTitle: false,
    iconType: "stove",
    imgSrc: "",
    href: "#utilities",
  },
  {
    id: "internet-tv",
    title: "Ինտերնետ և TV",
    highlightTitle: false,
    iconType: "tv",
    imgSrc: "",
    href: "#internet-tv",
  },
  {
    id: "traffic-fines",
    title: "ՃՈ վճարներ",
    highlightTitle: false,
    iconType: "police",
    imgSrc: "",
    href: "#traffic-fines",
  },
  {
    id: "credit-orgs",
    title: "Վարկային կազմակերպություններ",
    highlightTitle: false,
    iconType: "loan",
    imgSrc: "",
    href: "#credit-orgs",
  },
  {
    id: "events",
    title: "Միջոցառումներ",
    highlightTitle: false,
    iconType: "tickets",
    imgSrc: "",
    href: "#events",
  },
];

function CategoryIllustration({ type, imgSrc, title }) {
  if (imgSrc) {
    return <img src={imgSrc} alt={title} className="ip-card-img" />;
  }

  switch (type) {
    case "evoca":
      return (
        <svg viewBox="0 0 80 64" className="ip-card-svg" aria-hidden="true">
          <path d="M22 10h12l11 26-6 14L22 10z" fill="#5d12d2" />
          <path d="M46 10h12L44 46h-9l11-36z" fill="#7c2ae8" />
        </svg>
      );

    case "globe":
      return (
        <svg viewBox="0 0 88 72" className="ip-card-svg" aria-hidden="true">
          <circle cx="44" cy="38" r="18" fill="#5d12d2" />
          <path
            d="M35 24c3 2 3 6 0 9-2 2 1 5 5 5 3 0 5 3 4 7-1 3-3 5-5 7-5-2-8-6-9-11-1-6 1-12 5-17z"
            fill="#9b6bff"
          />
          <path
            d="M52 25c4 2 7 6 8 11-3 1-6 0-8-2-2-2-2-6 0-9z"
            fill="#9b6bff"
          />
          {/* Left pin */}
          <path
            d="M27 11c-4.4 0-8 3.5-8 7.8 0 5.9 8 14.2 8 14.2s8-8.3 8-14.2c0-4.3-3.6-7.8-8-7.8zm0 10.6a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"
            fill="#d926b8"
          />
          {/* Right pin */}
          <circle cx="66" cy="34" r="5.5" fill="#e81cff" />
          <circle cx="66" cy="34" r="2.2" fill="#ffffff" />
        </svg>
      );

    case "stove":
      return (
        <svg viewBox="0 0 92 72" className="ip-card-svg" aria-hidden="true">
          <path
            d="M22 25c3-9 16-14 27-11 10 3 18 11 19 21 1 9-5 19-15 21-11 2-26-1-31-10-3-6-2-15 0-21z"
            fill="#e6dcf8"
          />
          <rect x="26" y="34" width="38" height="19" rx="6" fill="#6b21e8" />
          <circle cx="35" cy="44" r="2.3" fill="#ffffff" />
          <circle cx="43" cy="44" r="2.3" fill="#ffffff" />
          <path d="M31 32c0-4 2-7 4-9 2 2 4 5 4 9h-8z" fill="#38bdf8" />
          <path d="M41 32c0-4 2-7 4-9 2 2 4 5 4 9h-8z" fill="#38bdf8" />
          <path d="M51 32c0-4 2-7 4-9 2 2 4 5 4 9h-8z" fill="#38bdf8" />
          <circle cx="20" cy="24" r="4" fill="none" stroke="#e81cff" strokeWidth="2.5" />
          <circle cx="71" cy="35" r="3" fill="#facc15" />
          <polygon points="65,15 71,24 60,24" fill="#d926b8" />
        </svg>
      );

    case "tv":
      return (
        <svg viewBox="0 0 92 72" className="ip-card-svg" aria-hidden="true">
          <path
            d="M25 22c6-8 22-10 32-4 9 5 12 18 7 28-5 9-18 12-29 9-10-3-16-12-15-22 0-4 2-8 5-11z"
            fill="#e6dcf8"
          />
          <rect x="33" y="22" width="32" height="22" rx="3" fill="#4f46e5" />
          <rect x="36" y="25" width="26" height="16" rx="1.5" fill="#e0e7ff" />
          <rect x="44" y="44" width="10" height="3" fill="#6366f1" />
          <rect x="40" y="47" width="18" height="2.5" rx="1" fill="#4f46e5" />
          <rect x="23" y="41" width="15" height="9" rx="2" fill="#5d12d2" />
          <circle cx="27" cy="45.5" r="1.5" fill="#22d3ee" />
          <circle cx="31" cy="45.5" r="1.5" fill="#22d3ee" />
          <circle cx="29" cy="19" r="3.5" fill="#facc15" />
          <circle cx="67" cy="46" r="3" fill="#a855f7" />
          <polygon points="61,15 68,24 56,24" fill="#e81cff" />
        </svg>
      );

    case "police":
      return (
        <svg viewBox="0 0 92 72" className="ip-card-svg" aria-hidden="true">
          <path
            d="M24 23c6-8 22-10 32-4 9 5 12 18 7 28-5 9-18 12-29 9-10-3-16-12-15-22 0-4 2-8 5-11z"
            fill="#e6dcf8"
          />
          <rect x="39" y="25" width="14" height="3" rx="1.5" fill="#ec4899" />
          <path
            d="M26 42h38l-3-8c-1-3-3-5-6-5H37c-3 0-5 2-6 5l-5 8z"
            fill="#5d12d2"
          />
          <rect x="24" y="40" width="42" height="9" rx="4" fill="#6b21e8" />
          <text
            x="45"
            y="46.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="5.5"
            fontWeight="700"
            letterSpacing="0.5"
          >
            POLICE
          </text>
          <circle cx="32" cy="49" r="5" fill="#1e1b4b" />
          <circle cx="32" cy="49" r="2" fill="#cbd5e1" />
          <circle cx="58" cy="49" r="5" fill="#1e1b4b" />
          <circle cx="58" cy="49" r="2" fill="#cbd5e1" />
          <circle cx="22" cy="24" r="3.5" fill="#facc15" />
          <polygon points="64,15 70,24 58,24" fill="#e81cff" />
        </svg>
      );

    case "loan":
      return (
        <svg viewBox="0 0 92 72" className="ip-card-svg" aria-hidden="true">
          <path
            d="M23 24c5-9 21-12 31-6 9 5 13 18 8 28-5 9-18 13-29 10-10-3-16-12-15-22 0-3 2-7 5-10z"
            fill="#e6dcf8"
          />
          {/* Money bag */}
          <path
            d="M36 24h16l-3 5c6 4 9 10 8 17-1 6-6 9-13 9s-12-3-13-9c-1-7 2-13 8-17l-3-5z"
            fill="#6b21e8"
          />
          <rect x="37" y="28" width="14" height="3" rx="1.5" fill="#a855f7" />
          <text
            x="44"
            y="45"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
          >
            ₺
          </text>
          <circle cx="33" cy="52" r="3.5" fill="#facc15" />
          <circle cx="41" cy="54" r="3.5" fill="#facc15" />
          <polygon points="64,23 70,32 58,32" fill="#e81cff" />
        </svg>
      );

    case "tickets":
    default:
      return (
        <svg viewBox="0 0 92 72" className="ip-card-svg" aria-hidden="true">
          <path
            d="M24 23c6-8 22-10 32-4 9 5 12 18 7 28-5 9-18 12-29 9-10-3-16-12-15-22 0-4 2-8 5-11z"
            fill="#e6dcf8"
          />
          {/* Back purple ticket */}
          <rect
            x="42"
            y="18"
            width="13"
            height="28"
            rx="2.5"
            transform="rotate(22 48 32)"
            fill="#7c2ae8"
          />
          {/* Front white/lavender ticket */}
          <rect
            x="33"
            y="24"
            width="14"
            height="28"
            rx="2.5"
            transform="rotate(22 40 38)"
            fill="#f5f3ff"
            stroke="#c4b5fd"
            strokeWidth="1.2"
          />
          <circle cx="66" cy="28" r="3.5" fill="#facc15" />
          <polygon points="56,47 64,54 51,55" fill="#7c2ae8" />
        </svg>
      );
  }
}

export default function InstantPaymentsPage() {
  const topRowCards = MAIN_PAYMENT_CARDS.slice(0, 4);
  const bottomRowCards = MAIN_PAYMENT_CARDS.slice(4);

  return (
    <section className="ip-main-section" aria-labelledby="ip-main-heading">
      <div className="ip-main-container">
        <h1 id="ip-main-heading" className="ip-main-title">
          Գլխավոր
        </h1>

        <div className="ip-cards-grid ip-cards-grid--top">
          {topRowCards.map((card) => (
            <a key={card.id} href={card.href} className="ip-category-card">
              <div className="ip-card-visual">
                <CategoryIllustration
                  type={card.iconType}
                  imgSrc={card.imgSrc}
                  title={card.title}
                />
              </div>
              <span
                className={`ip-card-label ${
                  card.highlightTitle ? "ip-card-label--brand" : ""
                }`}
              >
                {card.title}
              </span>
            </a>
          ))}
        </div>

        <div className="ip-cards-grid ip-cards-grid--bottom">
          {bottomRowCards.map((card) => (
            <a key={card.id} href={card.href} className="ip-category-card">
              <div className="ip-card-visual">
                <CategoryIllustration
                  type={card.iconType}
                  imgSrc={card.imgSrc}
                  title={card.title}
                />
              </div>
              <span
                className={`ip-card-label ${
                  card.highlightTitle ? "ip-card-label--brand" : ""
                }`}
              >
                {card.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}