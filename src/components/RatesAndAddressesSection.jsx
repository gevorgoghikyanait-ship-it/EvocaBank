import { useMemo, useState } from "react";
import "./RatesAndAddressesSection.css";

const ADDRESSES_MAP_IMG = "https://www.evoca.am/img/addresses.png";

const TABS = [
  { id: "cash", label: "Կանխիկ" },
  { id: "non-cash", label: "Անկանխիկ" },
  { id: "transfers", label: "Ոսկու փոխարժեք" },
  { id: "rub-cash", label: "Ռուբլու կանխիկ մուտք" },
];

const RATES_BY_TAB = {
  cash: [
    { code: "USD", flag: "US", buy: 357, sell: 361, trend: "down" },
    { code: "EUR", flag: "EU", buy: 385, sell: 395, trend: "down" },
    { code: "RUB", flag: "RU", buy: 4.18, sell: 4.35, trend: "down" },
  ],
  "non-cash": [
    { code: "USD", flag: "US", buy: 358, sell: 360.5, trend: "down" },
    { code: "EUR", flag: "EU", buy: 386, sell: 394, trend: "up" },
    { code: "RUB", flag: "RU", buy: 4.2, sell: 4.34, trend: "down" },
  ],
  transfers: [
    { code: "USD", flag: "US", buy: 357.5, sell: 360.5, trend: "down" },
    { code: "EUR", flag: "EU", buy: 385.5, sell: 394.5, trend: "down" },
    { code: "RUB", flag: "RU", buy: 4.19, sell: 4.34, trend: "up" },
  ],
  "rub-cash": [
    { code: "USD", flag: "US", buy: 357, sell: 361, trend: "down" },
    { code: "EUR", flag: "EU", buy: 385, sell: 395, trend: "down" },
    { code: "RUB", flag: "RU", buy: 4.22, sell: 4.35, trend: "up" },
  ],
};

// Արժույթների փոխարժեքներ դրամի (AMD) նկատմամբ
const AMD_RATES = {
  AMD: 1,
  USD: 359,
  EUR: 390,
  RUB: 4.26,
};

function CurrencyFlag({ code }) {
  if (code === "US") {
    return (
      <span className="evoca-flag-circle" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24">
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.2" fill="#D82B3A" />
          <rect y="4.4" width="24" height="2.2" fill="#D82B3A" />
          <rect y="8.8" width="24" height="2.2" fill="#D82B3A" />
          <rect y="13.2" width="24" height="2.2" fill="#D82B3A" />
          <rect y="17.6" width="24" height="2.2" fill="#D82B3A" />
          <rect y="22" width="24" height="2" fill="#D82B3A" />
          <rect width="12" height="12.5" fill="#1E3A8A" />
          <circle cx="3" cy="3" r="0.9" fill="#FFF" />
          <circle cx="6" cy="3" r="0.9" fill="#FFF" />
          <circle cx="9" cy="3" r="0.9" fill="#FFF" />
          <circle cx="4.5" cy="6" r="0.9" fill="#FFF" />
          <circle cx="7.5" cy="6" r="0.9" fill="#FFF" />
          <circle cx="3" cy="9" r="0.9" fill="#FFF" />
          <circle cx="6" cy="9" r="0.9" fill="#FFF" />
          <circle cx="9" cy="9" r="0.9" fill="#FFF" />
        </svg>
      </span>
    );
  }

  if (code === "EU") {
    return (
      <span className="evoca-flag-circle" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24">
          <rect width="24" height="24" fill="#1338BE" />
          <circle cx="12" cy="5.5" r="1.1" fill="#FFD426" />
          <circle cx="16.6" cy="7.4" r="1.1" fill="#FFD426" />
          <circle cx="18.5" cy="12" r="1.1" fill="#FFD426" />
          <circle cx="16.6" cy="16.6" r="1.1" fill="#FFD426" />
          <circle cx="12" cy="18.5" r="1.1" fill="#FFD426" />
          <circle cx="7.4" cy="16.6" r="1.1" fill="#FFD426" />
          <circle cx="5.5" cy="12" r="1.1" fill="#FFD426" />
          <circle cx="7.4" cy="7.4" r="1.1" fill="#FFD426" />
        </svg>
      </span>
    );
  }

  return (
    <span className="evoca-flag-circle" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24">
        <rect width="24" height="8" y="0" fill="#FFFFFF" />
        <rect width="24" height="8" y="8" fill="#1C42A8" />
        <rect width="24" height="8" y="16" fill="#D92B2B" />
      </svg>
    </span>
  );
}

export default function RatesAndAddressesSection({
  onOtherCurrenciesClick,
  onMapClick,
}) {
  const [activeTab, setActiveTab] = useState("cash");
  const [fromCurrency, setFromCurrency] = useState("AMD");
  const [toCurrency, setToCurrency] = useState("USD");
  const [fromAmount, setFromAmount] = useState("");
  const [mapError, setMapError] = useState(false);

  const currentRates = RATES_BY_TAB[activeTab] || RATES_BY_TAB.cash;

  const convertedValue = useMemo(() => {
    const num = parseFloat(fromAmount);
    if (Number.isNaN(num) || num <= 0) return "";
    const inAmd = num * (AMD_RATES[fromCurrency] || 1);
    const result = inAmd / (AMD_RATES[toCurrency] || 1);
    return result >= 10 ? result.toFixed(2) : result.toFixed(4);
  }, [fromAmount, fromCurrency, toCurrency]);

  return (
    <section className="evoca-rates-addr-section" aria-label="Փոխարժեքներ և հասցեներ">
      <div className="evoca-rates-addr-container">
        {/* Ձախ հատված՝ ծանուցում, փոխարժեքների աղյուսակ և փոխարկիչ */}
        <div className="evoca-rates-col">
          <p className="evoca-rates-notice">
            20,000 ԱՄՆ դոլարից ավել կամ դրան համարժեք այլ արտարժույթի
            փոխարկման դեպքում գործարքը հաստատվում է Բանկի
            հայեցողությամբ և Բանկի կողմից որոշված փոխարժեքով: 100,000
            դրամ կամ դրան համարժեք արտարժույթից ավելի փոխանակման
            գործարքների իրականացման համար անհրաժեշտ է ներկայացնել
            անձը հաստատող փաստաթուղթ:
          </p>

          {/* Ներդիրներ */}
          <div className="evoca-rates-tabs" role="tablist" aria-label="Փոխարժեքի տեսակ">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`evoca-rates-tab ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Փոխարժեքների և փոխարկիչի քարտ */}
          <div className="evoca-rates-card">
            <div className="evoca-rates-table-side">
              <div className="evoca-rates-cols-header">
                <span />
                <span>Առք</span>
                <span>Վաճառք</span>
              </div>

              <div className="evoca-rates-rows">
                {currentRates.map((row) => (
                  <div key={row.code} className="evoca-rates-row">
                    <div className="evoca-rates-currency">
                      <CurrencyFlag code={row.flag} />
                      <span>{row.code}</span>
                    </div>

                    <div className="evoca-rates-val-cell">
                      <span
                        className={`evoca-rates-arrow ${
                          row.trend === "up" ? "is-up" : "is-down"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="evoca-rates-num">{row.buy}</span>
                    </div>

                    <div className="evoca-rates-val-cell">
                      <span
                        className={`evoca-rates-arrow ${
                          row.trend === "up" ? "is-down" : "is-up"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="evoca-rates-num">{row.sell}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="evoca-rates-meta">
                <span className="evoca-rates-date">Թարմացվել է՝ 10.12.26</span>
                <a
                  href="#other-currencies"
                  className="evoca-rates-other-link"
                  onClick={(e) => {
                    if (onOtherCurrenciesClick) {
                      e.preventDefault();
                      onOtherCurrenciesClick();
                    }
                  }}
                >
                  Այլ արժույթներ
                </a>
              </div>
            </div>

            {/* Փոխարկիչ (Ունեմ / Կստանամ) */}
            <div className="evoca-converter-side">
              <div className="evoca-converter-field">
                <label htmlFor="evoca-have-select" className="evoca-converter-label">
                  Ունեմ
                </label>
                <div className="evoca-converter-input-box">
                  <input
                    type="number"
                    min={0}
                    placeholder=""
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    aria-label="Փոխարկվող գումար"
                    className="evoca-converter-amount"
                  />
                  <div className="evoca-converter-select-wrap">
                    <select
                      id="evoca-have-select"
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="evoca-converter-select"
                    >
                      <option value="AMD">AMD</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="RUB">RUB</option>
                    </select>
                    <svg
                      className="evoca-converter-chevron"
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="#5D12D2"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="evoca-converter-field">
                <label htmlFor="evoca-get-select" className="evoca-converter-label">
                  Կստանամ
                </label>
                <div className="evoca-converter-input-box">
                  <input
                    type="text"
                    readOnly
                    value={convertedValue}
                    placeholder=""
                    aria-label="Ստացվող գումար"
                    className="evoca-converter-amount"
                  />
                  <div className="evoca-converter-select-wrap">
                    <select
                      id="evoca-get-select"
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="evoca-converter-select"
                    >
                      <option value="USD">USD</option>
                      <option value="AMD">AMD</option>
                      <option value="EUR">EUR</option>
                      <option value="RUB">RUB</option>
                    </select>
                    <svg
                      className="evoca-converter-chevron"
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="#5D12D2"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Աջ հատված՝ Մեր հասցեները */}
        <aside className="evoca-addresses-col" aria-labelledby="evoca-addresses-heading">
          <h2 id="evoca-addresses-heading" className="evoca-addresses-title">
            Մեր հասցեները
          </h2>
          <p className="evoca-addresses-subtitle">
            Բանկի հասցեները, աշխատաժամերը,
            <br />
            բանկոմատները
          </p>

          <div className="evoca-addresses-visual">
            {!mapError ? (
              <img
                src={ADDRESSES_MAP_IMG}
                alt="Երևանի քարտեզ և Evoca հասցեների նշիչ"
                className="evoca-addresses-map-img"
                onError={() => setMapError(true)}
              />
            ) : null}
          </div>

          <a
            href="#branches-map"
            className="evoca-addresses-map-btn"
            onClick={(e) => {
              if (onMapClick) {
                e.preventDefault();
                onMapClick();
              }
            }}
          >
            <span>Դիտել քարտեզը</span>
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
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </aside>
      </div>
    </section>
  );
}