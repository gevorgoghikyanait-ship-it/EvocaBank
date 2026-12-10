import "./LatestNewsSection.css";

const NEWS_ITEMS = [
  {
    id: "eib-20m-loan",
    image:
      "https://www.evoca.am/images-cache/news/1/17961257371195/439x320.png",
    category: "Բանկային",
    title: "Evocabank-ը և EIB-ն ստորագրել են 20 մլն եվրոյի պայմանագիր",
    date: "01.12.2026",
    url: "#news/eib-20m-loan",
  },
  {
    id: "iso-27001-2022",
    image:
      "https://www.evoca.am/images-cache/news/1/17956961881212/439x320.png",
    category: "Բանկային",
    title: "Evocabank-ը ստացել է ISO/IEC 27001:2022 միջազգային հավաստագիր",
    date: "31.08.2025",
    url: "#news/iso-27001-2022",
  },
  {
    id: "bonds-usd-eur",
    image:
      "https://www.evoca.am/images-cache/news/1/17955955042904/439x320.png",
    category: "Բանկային",
    title:
      "Evocabank-ը կրկին թողարկել է պարտատոմսեր՝ դոլարով ու եվրոյով",
    date: "25.11.2026",
    url: "#news/bonds-usd-eur",
  },
];

export default function LatestNewsSection({ onAllNewsClick, onNewsClick }) {
  return (
    <section
      className="evoca-news-section"
      aria-labelledby="evoca-news-heading"
    >
      <div className="evoca-news-container">
        {/* Վերին տող՝ վերնագիր և «Բոլոր նորությունները >» կոճակ */}
        <div className="evoca-news-header">
          <h2 id="evoca-news-heading" className="evoca-news-heading">
            Վերջին նորությունները
          </h2>

          <a
            href="#news"
            className="evoca-news-all-btn"
            onClick={(e) => {
              if (onAllNewsClick) {
                e.preventDefault();
                onAllNewsClick();
              }
            }}
          >
            <span>Բոլոր նորությունները</span>
            <svg
              width="6"
              height="10"
              viewBox="0 0 6 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.2 1.2L4.8 5L1.2 8.8"
                stroke="#5D12D2"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* Նորությունների 3 քարտանոց ցանց */}
        <div className="evoca-news-grid">
          {NEWS_ITEMS.map((item) => (
            <article key={item.id} className="evoca-news-card">
              <a
                href={item.url}
                className="evoca-news-card-link"
                onClick={(e) => {
                  if (onNewsClick) {
                    e.preventDefault();
                    onNewsClick(item);
                  }
                }}
              >
                <div className="evoca-news-media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="evoca-news-img"
                  />
                </div>

                <div className="evoca-news-body">
                  <div className="evoca-news-category">
                    <span className="evoca-news-category-bar" aria-hidden="true" />
                    <span>{item.category}</span>
                  </div>

                  <h3 className="evoca-news-title">{item.title}</h3>

                  <time className="evoca-news-date" dateTime={item.date}>
                    {item.date}
                  </time>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}