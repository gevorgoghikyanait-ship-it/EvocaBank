import { useState } from "react";
import "./OnlineMobileBankingSection.css";

const LAPTOP_SCREEN_IMG =
  "https://www.evoca.am/images-cache/banners/1/16170067683633/485x304.jpg";
const PHONE_SCREEN_IMG =
  "https://www.evoca.am/images-cache/banners/1/16153622710205/140x300.jpg";
const QR_CODE_IMG =
  "https://www.evoca.am/images-cache/banners/1/16136269557179/101x101.png";

export default function OnlineMobileBankingSection({ onPlayVideo }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handlePlayClick = () => {
    if (onPlayVideo) {
      onPlayVideo();
    } else {
      setIsVideoOpen(true);
    }
  };

  return (
    <section
      className="evoca-omb-section"
      aria-labelledby="evoca-omb-heading"
    >
      {/* Մանուշակագույն կոր ֆոնը */}
      <div className="evoca-omb-bg" aria-hidden="true" />

      {/* Դեկորատիվ երկրաչափական տարրեր */}
      <span className="evoca-omb-shape evoca-omb-top-tri" aria-hidden="true" />
      <span className="evoca-omb-shape evoca-omb-left-dots" aria-hidden="true" />
      <span className="evoca-omb-shape evoca-omb-left-yellow-tri" aria-hidden="true" />
      <span className="evoca-omb-shape evoca-omb-right-tri" aria-hidden="true" />
      <span className="evoca-omb-shape evoca-omb-right-zigzag" aria-hidden="true" />

      <div className="evoca-omb-container">
        {/* Ձախ հատված՝ Նոութբուք և սմարթֆոն */}
        <div className="evoca-omb-devices">
          {/* Նոութբուք */}
          <div className="evoca-omb-laptop">
            <div className="evoca-omb-laptop-bezel">
              <div className="evoca-omb-laptop-screen">
                <img
                  src={LAPTOP_SCREEN_IMG}
                  alt="Օնլայն բանկինգի գրաֆիկական ներկայացում"
                  className="evoca-omb-laptop-img"
                />
                <button
                  type="button"
                  className="evoca-omb-play-btn"
                  onClick={handlePlayClick}
                  aria-label="Միացնել տեսահոլովակը"
                >
                  <svg
                    width="18"
                    height="20"
                    viewBox="0 0 18 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 2.2L15.5 10L3 17.8V2.2Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="evoca-omb-laptop-base">
              <span className="evoca-omb-laptop-notch" />
            </div>
          </div>

          {/* Սմարթֆոն */}
          <div className="evoca-omb-phone">
            <div className="evoca-omb-phone-frame">
              <span className="evoca-omb-phone-speaker" aria-hidden="true" />
              <div className="evoca-omb-phone-screen">
                <img
                  src={PHONE_SCREEN_IMG}
                  alt="Evoca մոբայլ հավելված"
                  className="evoca-omb-phone-img"
                />
                <div className="evoca-omb-phone-overlay">
                  <span className="evoca-omb-phone-logo">evoca</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Աջ հատված՝ տեքստ, QR և խանութների կոճակներ */}
        <div className="evoca-omb-content">
          <h2 id="evoca-omb-heading" className="evoca-omb-title">
            Օնլայն և մոբայլ բանկինգ
          </h2>

          <p className="evoca-omb-desc">
            Evocabank-ը արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է, որն
            առանձնանում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ կիրառմամբ:
          </p>

          <p className="evoca-omb-store-caption">Ներբեռնել հավելվածները՝</p>

          <div className="evoca-omb-download-row">
            <div className="evoca-omb-qr-card">
              <img
                src={QR_CODE_IMG}
                alt="QR կոդ հավելվածը ներբեռնելու համար"
                className="evoca-omb-qr-img"
              />
            </div>

            <div className="evoca-omb-badges">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noreferrer"
                className="evoca-omb-store-btn"
                aria-label="Download on the App Store"
              >
                <svg
                  width="18"
                  height="22"
                  viewBox="0 0 24 28"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19.6 14.8c0-2.9 2.4-4.3 2.5-4.4-1.4-2-3.5-2.3-4.2-2.3-1.8-.2-3.5 1.1-4.4 1.1-.9 0-2.3-1.1-3.8-1-1.9 0-3.7 1.1-4.7 2.8-2 3.5-.5 8.7 1.4 11.5.9 1.4 2.1 2.9 3.6 2.9 1.4-.1 2-.9 3.7-.9 1.7 0 2.2.9 3.8.9 1.5 0 2.5-1.4 3.4-2.8 1.1-1.6 1.5-3.1 1.6-3.2-.1 0-3.1-1.2-3.1-4.2zM16.7 5.7c.8-1 1.3-2.3 1.2-3.7-1.1.1-2.5.8-3.3 1.7-.7.8-1.4 2.2-1.2 3.5 1.3.1 2.5-.6 3.3-1.5z" />
                </svg>
                <span className="evoca-omb-store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </a>

              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                className="evoca-omb-store-btn"
                aria-label="Get it on Google Play"
              >
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 24 26"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M2 1.8L14.6 13 2 24.2V1.8Z" fill="#4285F4" />
                  <path d="M2 1.8L18.2 10.9 14.6 13 2 1.8Z" fill="#34A853" />
                  <path d="M14.6 13L18.2 15.1 2 24.2 14.6 13Z" fill="#FBBC05" />
                  <path d="M14.6 13L18.2 10.9L22.2 13L18.2 15.1L14.6 13Z" fill="#EA4335" />
                </svg>
                <span className="evoca-omb-store-text">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {isVideoOpen ? (
        <div
          className="evoca-omb-modal"
          onClick={() => setIsVideoOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Օնլայն և մոբայլ բանկինգի տեսահոլովակ"
        >
          <div
            className="evoca-omb-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="evoca-omb-modal-title">EvocaTOUCH Օնլայն և մոբայլ բանկինգ</p>
            <p className="evoca-omb-modal-desc">
              Այստեղ կարող ես միացնել բանկի ներածական տեսահոլովակը կամ փոխանցել քո
              <code> onPlayVideo </code> ֆունկցիան։
            </p>
            <button
              type="button"
              className="evoca-omb-modal-close"
              onClick={() => setIsVideoOpen(false)}
            >
              Փակել
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}