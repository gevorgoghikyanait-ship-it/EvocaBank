import { useState } from "react";
import "./ReviewsSection.css";

const HAND_1_IMG = "https://www.evoca.am/img/reviews/hand1.png";
const HAND_2_IMG = "https://www.evoca.am/img/reviews/hand2.png";

const REVIEWS_DATA = [
  {
    id: "review-1",
    rating: 5,
    quotePrefix:
      "Բանկ, որ իր ռեբրենդինգի շքեղ միջոցառմամբ ու աշխատանքային ձևաչափով բանկային ոլորտում ամրապնդեց որակ և ճաշակ թելադրեց: ",
    linkText: "Evocabank",
    linkUrl: "#evocabank",
    quoteSuffix: "-ն առաջին իսկ վայրկյանից ստիպեց նորովի և ժամանակակից...",
    author: "Արամ Պետրոսյան",
    role: "Ձեռներեց, գործընկեր",
    updatedAt: "08/12/2026 12:02",
  },
  {
    id: "review-2",
    rating: 5,
    quotePrefix:
      "Ամենօրյա ֆինանսական գործարքներն ու քարտերի կառավարումը դարձել են շատ ավելի արագ և հարմար: ",
    linkText: "Evocabank",
    linkUrl: "#evocabank",
    quoteSuffix: "-ի թվային լուծումները խնայում են ժամանակը ցանկացած պահի...",
    author: "Մարիամ Հակոբյան",
    role: "Մարքեթինգի մասնագետ",
    updatedAt: "08/12/2026 12:02",
  },
  {
    id: "review-3",
    rating: 5,
    quotePrefix:
      "Թափանցիկ պայմաններ, օպերատիվ աջակցություն և ժամանակակից մոտեցում թե՛ անհատ, թե՛ բիզնես հաճախորդներին: ",
    linkText: "Evocabank",
    linkUrl: "#evocabank",
    quoteSuffix: "-ի հետ համագործակցությունը միշտ վստահելի է...",
    author: "Դավիթ Սարգսյան",
    role: "ՏՏ ընկերության ղեկավար",
    updatedAt: "08/12/2026 12:02",
  },
  {
    id: "review-4",
    rating: 5,
    quotePrefix:
      "Հավելվածի պարզ ինտերֆեյսը և արագ փոխանցումները թույլ են տալիս կառավարել բյուջեն առանց ավելորդ քայլերի: ",
    linkText: "Evocabank",
    linkUrl: "#evocabank",
    quoteSuffix: "-ը իսկապես համապատասխանում է ժամանակակից տեմպին...",
    author: "Նարե Գրիգորյան",
    role: "Դիզայներ, բովանդակության ստեղծող",
    updatedAt: "08/12/2026 12:02",
  },
  {
    id: "review-5",
    rating: 5,
    quotePrefix:
      "Բանկ, որ իր ռեբրենդինգի շքեղ միջոցառմամբ ու աշխատանքային ձևաչափով բանկային ոլորտում ամրապնդեց որակ և ճաշակ թելադրեց: ",
    linkText: "Evocabank",
    linkUrl: "#evocabank",
    quoteSuffix: "-ն առաջին իսկ վայրկյանից ստիպեց նորովի և ժամանակակից...",
    author: "Կամո Թովմասյան",
    role: "KAMOBLOG մեդիա-հարթակի հիմնադիր, influencer",
    updatedAt: "08/12/2026 12:02",
  },
];

function StarIcon() {
  return (
    <svg
      width="20"
      height="19"
      viewBox="0 0 22 21"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 1.2L13.85 6.98L20.23 7.91L15.61 12.41L16.7 18.76L11 15.76L5.3 18.76L6.39 12.41L1.77 7.91L8.15 6.98L11 1.2Z"
        fill="#F4CE14"
      />
    </svg>
  );
}

function QuoteMarkIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="17"
      height="13"
      viewBox="0 0 17 13"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 13V7.35C0 3.22 2.24 0.87 6.72 0L7.7 2.28C5.38 2.86 4.16 4.18 4.04 6.24H6.8V13H0ZM9.8 13V7.35C9.8 3.22 12.04 0.87 16.52 0L17.5 2.28C15.18 2.86 13.96 4.18 13.84 6.24H16.6V13H9.8Z"
        fill="#5D12D2"
      />
    </svg>
  );
}

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(4);
  const [hand1Error, setHand1Error] = useState(false);
  const [hand2Error, setHand2Error] = useState(false);

  const currentReview = REVIEWS_DATA[activeIndex] || REVIEWS_DATA[0];

  return (
    <section
      className="evoca-reviews-wrapper"
      aria-label="Կարծիքներ"
    >
      <div className="evoca-reviews-panel">
        {/* Ձախ ձեռքի նկարը (OK ժեստ) և մանուշակագույն զիգզագը */}
        {!hand1Error ? (
          <img
            src={HAND_1_IMG}
            alt=""
            aria-hidden="true"
            className="evoca-reviews-hand-left"
            onError={() => setHand1Error(true)}
          />
        ) : null}
        <span className="evoca-reviews-zigzag-left" aria-hidden="true" />

        {/* Աջ ձեռքի նկարը (բութ մատը վեր) և վարդագույն/մանուշակագույն զիգզագը */}
        {!hand2Error ? (
          <img
            src={HAND_2_IMG}
            alt=""
            aria-hidden="true"
            className="evoca-reviews-hand-right"
            onError={() => setHand2Error(true)}
          />
        ) : null}
        <span className="evoca-reviews-zigzag-right" aria-hidden="true" />

        {/* Կենտրոնական քարտի բովանդակությունը */}
        <div className="evoca-reviews-content" key={currentReview.id}>
          {/* Աստղեր */}
          <div className="evoca-reviews-stars" aria-label={`${currentReview.rating} աստղ 5-ից`}>
            {Array.from({ length: currentReview.rating }).map((_, idx) => (
              <StarIcon key={idx} />
            ))}
          </div>

          {/* Մեջբերում ձախ և աջ չակերտներով */}
          <div className="evoca-reviews-quote-box">
            <QuoteMarkIcon className="evoca-quote-open" />

            <blockquote className="evoca-reviews-quote">
              {currentReview.quotePrefix}
              <a href={currentReview.linkUrl} className="evoca-reviews-link">
                {currentReview.linkText}
              </a>
              {currentReview.quoteSuffix}
            </blockquote>

            <QuoteMarkIcon className="evoca-quote-close" />
          </div>

          {/* Հեղինակ և կարգավիճակ */}
          <div className="evoca-reviews-author-block">
            <div className="evoca-reviews-author">{currentReview.author}</div>
            <div className="evoca-reviews-role">{currentReview.role}</div>
          </div>

          {/* 5 կետանոց սլայդերի ցուցիչ */}
          <div className="evoca-reviews-dots" role="tablist" aria-label="Կարծիքների էջեր">
            {REVIEWS_DATA.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Կարծիք ${idx + 1}`}
                  className={`evoca-reviews-dot ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Ներքևի թարմացման ժամանակը */}
      <div className="evoca-reviews-footer">
        <span className="evoca-reviews-updated">
          Թարմացվել է՝ {currentReview.updatedAt}
        </span>
      </div>
    </section>
  );
}