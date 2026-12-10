import "./BiometricSection.css";

export default function BiometricSection() {
  const faceImgUrl = "https://www.evoca.am/img/temp/biometric/face3.png";

  // 25x25 QR մատրիցա՝ նկարի QR կոդի խտությանն ու կենտրոնում 'v' լոգոյին մոտ տեսքով
  const qrMatrix = [
    "1111111010110101011111111",
    "1000001011001011010000001",
    "1011101001101010010111101",
    "1011101010110101010111101",
    "1011101001011010110111101",
    "1000001011001101010000001",
    "1111111010101010111111111",
    "0000000011011011000000000",
    "1011011100101100110110101",
    "0110101011010110101101010",
    "1101100101101011010011011",
    "0110111010000000111010110",
    "1011010110000000101101101",
    "0101101010000000011010110",
    "1110011101011010110110101",
    "0000000011001101101011010",
    "1111111010110101011010111",
    "1000001011011011101101010",
    "1011101001101010110110111",
    "1011101010110111010101010",
    "1011101001011010111011101",
    "1000001011001101010101101",
    "1111111010101011101101011",
    "0000000011011010110110110",
    "1101101101101101101101101",
  ];

  return (
    <section className="evoca-bio-section">
      <div className="evoca-bio-container">
        {/* Ձախ հատված՝ կետիկավոր շրջանաձև ֆոն և բիոմետրիկ դեմքի նկար */}
        <div className="evoca-bio-visual">
          <svg
            className="evoca-bio-dots-ring"
            viewBox="0 0 520 520"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="260"
              cy="260"
              r="236"
              stroke="#E7E7EC"
              strokeWidth="2.4"
              strokeDasharray="1.5 11.5"
              strokeLinecap="round"
            />
            <circle
              cx="260"
              cy="260"
              r="212"
              stroke="#E7E7EC"
              strokeWidth="2.2"
              strokeDasharray="1.5 12.5"
              strokeLinecap="round"
            />
            <circle
              cx="260"
              cy="260"
              r="188"
              stroke="#ECECF1"
              strokeWidth="2"
              strokeDasharray="1.5 13.5"
              strokeLinecap="round"
            />
          </svg>

          <img
            src={faceImgUrl}
            alt="Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ"
            className="evoca-bio-face-img"
          />
        </div>

        {/* Աջ հատված՝ տեքստեր, QR կոդ և կոճակ */}
        <div className="evoca-bio-content">
          <h2 className="evoca-bio-title">
            Դարձիր Evocabank-ի հաճախորդ
            <br />
            բիոմետրիկ նույնականացմամբ
          </h2>

          <p className="evoca-bio-description">
            Սկանավորի՛ր QR կոդը, ներբեռնի՛ր EvocaTOUCH հարմարավետ հավելվածը,
            ստեղծի՛ր քո հաշիվը և ստացիր քարտ
          </p>

          <div className="evoca-bio-bottom-row">
            <div className="evoca-bio-qr-box" aria-label="EvocaTOUCH QR կոդ">
              <svg
                viewBox="0 0 25 25"
                className="evoca-bio-qr-svg"
                shapeRendering="crispEdges"
              >
                {qrMatrix.map((row, y) =>
                  row.split("").map((cell, x) => {
                    const isCenterLogoArea =
                      x >= 10 && x <= 14 && y >= 10 && y <= 14;
                    if (isCenterLogoArea || cell === "0") return null;

                    return (
                      <rect
                        key={`${x}-${y}`}
                        x={x}
                        y={y}
                        width="1"
                        height="1"
                        fill="#6D1ED4"
                      />
                    );
                  })
                )}

                {/* Կենտրոնի մանուշակագույն 'v' տարբերանշանը */}
                <path
                  d="M10.3 10.6 L12.5 14.4 L14.7 10.6 H13.3 L12.5 12.1 L11.7 10.6 Z"
                  fill="#6D1ED4"
                />
              </svg>
            </div>

            <a href="#biometric" className="evoca-bio-btn">
              Իմանալ ավելին
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}