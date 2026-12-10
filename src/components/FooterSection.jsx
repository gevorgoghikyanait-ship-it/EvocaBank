import "./FooterSection.css";

const ABOUT_LINKS = [
  { label: "Մեր մասին", href: "#about" },
  { label: "Ղեկավարություն", href: "#management" },
  { label: "Բաժնետերեր", href: "#shareholders" },
  { label: "Հաշվետվություններ", href: "#reports" },
  { label: "Իրավական ակտեր", href: "#legal-acts" },
  { label: "Սակագներ", href: "#tariffs" },
  { label: "Օտարվող գույք", href: "#property-for-sale" },
  { label: "Կառուցապատողներ", href: "#developers" },
  { label: "Գործընկեր ավտոսրահներ", href: "#partner-auto-salons" },
  { label: "Սակագների արխիվ", href: "#tariffs-archive" },
];

const USEFUL_LINKS = [
  {
    label: "Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)",
    href: "#customer-rights",
  },
  {
    label: "Հաճախորդի ռեզիդենտության չափանիշներ",
    href: "#residency-criteria",
  },
  { label: "Կարգավորում", href: "#regulation" },
  { label: "Գաղտնիության քաղաքականություն", href: "#privacy-policy" },
  { label: "Ֆին. հաշտարար", href: "#financial-mediator" },
  {
    label: "Ֆինանսական հանցագործությունների կանխարգելում",
    href: "#financial-crime-prevention",
  },
  {
    label: "Հղումներ Բանկի քարտապանների համար",
    href: "#cardholder-links",
  },
];

const OTHER_LINKS = [
  { label: "EvocaONLINE", href: "#evoca-online" },
  { label: "Պահատուփեր", href: "#safe-deposit-boxes" },
  { label: "Հաճախ տրվող հարցեր", href: "#faq" },
  { label: "Հայտարարություններ", href: "#announcements" },
  { label: "Dibrary", href: "#dibrary" },
  { label: "Բուկլետներ", href: "#booklets" },
  { label: "Հետադարձ կապ", href: "#feedback" },
  { label: "Կայքի քարտեզ", href: "#sitemap" },
];

export default function FooterSection() {
  return (
    <footer className="evoca-footer" aria-label="Կայքի ստորին հատված">
      {/* Վերին հիմնական հատված */}
      <div className="evoca-footer-main">
        <div className="evoca-footer-container">
          {/* Սյունակ 1՝ Լոգո, հասցե, վերահսկողություն, ITA */}
          <div className="evoca-footer-brand-col">
            <a href="#top" className="evoca-footer-logo" aria-label="Evocabank գլխավոր էջ">
              <span className="evoca-footer-logo-bold">evoca</span>
              <span className="evoca-footer-logo-thin">BANK</span>
            </a>

            <address className="evoca-footer-address">
              ք. Երևան, 0010,
              <br />
              Հանրապետության 44/2
            </address>

            <p className="evoca-footer-supervision">
              Evocabank-ը վերահսկվում է
              <br />
              Հայաստանի Հանրապետության
              <br />
              Կենտրոնական բանկի կողմից
            </p>

            <p className="evoca-footer-copyright">
              1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ
              <br />
              ՊԱՇՏՊԱՆՎԱԾ ԵՆ
            </p>

            {/* ITA լոգո */}
            <div className="evoca-footer-ita" aria-label="ITA International Technical Alliance">
              <div className="evoca-ita-top">
                <span className="evoca-ita-letters">ITA</span>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M14 2.5C7.65 2.5 2.5 7.65 2.5 14C2.5 20.35 7.65 25.5 14 25.5C20.35 25.5 25.5 20.35 25.5 14C25.5 12.1 25.03 10.31 24.2 8.74L14.2 18.74L9.2 13.74L11.3 11.64L14.2 14.54L22.3 6.44C20.22 4.02 17.27 2.5 14 2.5Z"
                    fill="#9A9AA2"
                  />
                </svg>
              </div>
              <div className="evoca-ita-line" />
              <div className="evoca-ita-sub">
                INTERNATIONAL
                <br />
                TECHNICAL ALLIANCE
              </div>
            </div>
          </div>

          {/* Սյունակ 2՝ Բանկի մասին */}
          <div className="evoca-footer-links-col">
            <h3 className="evoca-footer-col-title">Բանկի մասին</h3>
            <ul className="evoca-footer-list">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="evoca-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Սյունակ 3՝ Օգտակար հղումներ */}
          <div className="evoca-footer-links-col">
            <h3 className="evoca-footer-col-title">Օգտակար հղումներ</h3>
            <ul className="evoca-footer-list">
              {USEFUL_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="evoca-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Սյունակ 4՝ Այլ հղումներ */}
          <div className="evoca-footer-links-col">
            <h3 className="evoca-footer-col-title">Այլ հղումներ</h3>
            <ul className="evoca-footer-list">
              {OTHER_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="evoca-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Սյունակ 5՝ Սոցցանցեր, հավելվածներ և կոնտակտներ */}
          <div className="evoca-footer-contact-col">
            <div className="evoca-footer-socials" aria-label="Սոցիալական ցանցեր">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="evoca-footer-social-link"
                aria-label="Facebook"
              >
                <svg width="10" height="18" viewBox="0 0 10 18" fill="currentColor">
                  <path d="M6.5 18V9.8H9.2L9.6 6.6H6.5V4.6C6.5 3.7 6.8 3 8.1 3H9.7V0.1C9.4 0.1 8.4 0 7.3 0C4.9 0 3.3 1.4 3.3 4.1V6.6H0.6V9.8H3.3V18H6.5Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="evoca-footer-social-link"
                aria-label="Instagram"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="2.5"
                    y="2.5"
                    width="19"
                    height="19"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4.2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                  <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="evoca-footer-social-link"
                aria-label="YouTube"
              >
                <svg width="20" height="15" viewBox="0 0 24 18" fill="currentColor">
                  <path d="M23.5 2.8C23.2 1.7 22.3 0.8 21.2 0.5C19.3 0 12 0 12 0C12 0 4.7 0 2.8 0.5C1.7 0.8 0.8 1.7 0.5 2.8C0 4.7 0 9 0 9C0 9 0 13.3 0.5 15.2C0.8 16.3 1.7 17.2 2.8 17.5C4.7 18 12 18 12 18C12 18 19.3 18 21.2 17.5C22.3 17.2 23.2 16.3 23.5 15.2C24 13.3 24 9 24 9C24 9 24 4.7 23.5 2.8ZM9.6 12.8V5.2L15.9 9L9.6 12.8Z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="evoca-footer-social-link"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6C1.12 6 0 4.88 0 3.5C0 2.12 1.12 1 2.5 1C3.87 1 4.98 2.12 4.98 3.5ZM0.3 8H4.7V22H0.3V8ZM8.3 8H12.5V9.9H12.56C13.15 8.8 14.58 7.64 16.72 7.64C21.16 7.64 22 10.56 22 14.36V22H17.6V15.24C17.6 13.62 17.57 11.54 15.35 11.54C13.1 11.54 12.75 13.3 12.75 15.12V22H8.3V8Z" />
                </svg>
              </a>
            </div>

            {/* App Store & Google Play կոճակներ */}
            <div className="evoca-footer-stores">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noreferrer"
                className="evoca-footer-store-btn"
                aria-label="Download on the App Store"
              >
                <svg width="14" height="17" viewBox="0 0 24 28" fill="currentColor" aria-hidden="true">
                  <path d="M19.6 14.8c0-2.9 2.4-4.3 2.5-4.4-1.4-2-3.5-2.3-4.2-2.3-1.8-.2-3.5 1.1-4.4 1.1-.9 0-2.3-1.1-3.8-1-1.9 0-3.7 1.1-4.7 2.8-2 3.5-.5 8.7 1.4 11.5.9 1.4 2.1 2.9 3.6 2.9 1.4-.1 2-.9 3.7-.9 1.7 0 2.2.9 3.8.9 1.5 0 2.5-1.4 3.4-2.8 1.1-1.6 1.5-3.1 1.6-3.2-.1 0-3.1-1.2-3.1-4.2zM16.7 5.7c.8-1 1.3-2.3 1.2-3.7-1.1.1-2.5.8-3.3 1.7-.7.8-1.4 2.2-1.2 3.5 1.3.1 2.5-.6 3.3-1.5z" />
                </svg>
                <span className="evoca-footer-store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </a>

              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                className="evoca-footer-store-btn"
                aria-label="Get it on Google Play"
              >
                <svg width="14" height="16" viewBox="0 0 24 26" fill="none" aria-hidden="true">
                  <path d="M2 1.8L14.6 13 2 24.2V1.8Z" fill="#4285F4" />
                  <path d="M2 1.8L18.2 10.9 14.6 13 2 1.8Z" fill="#34A853" />
                  <path d="M14.6 13L18.2 15.1 2 24.2 14.6 13Z" fill="#FBBC05" />
                  <path d="M14.6 13L18.2 10.9L22.2 13L18.2 15.1L14.6 13Z" fill="#EA4335" />
                </svg>
                <span className="evoca-footer-store-text">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </a>
            </div>

            {/* Մանուշակագույն կոնտակտային հղումներ */}
            <div className="evoca-footer-contacts">
              <a href="#branches-map" className="evoca-footer-purple-link">
                Բանկի հասցեները և
                <br />
                աշխատաժամերը
              </a>
              <a href="#contact-us" className="evoca-footer-purple-link">
                Կապ մեզ հետ
              </a>
              <a href="tel:+37410605555" className="evoca-footer-purple-link">
                +374 10 605555
              </a>
              <a href="tel:8444" className="evoca-footer-purple-link">
                8444
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Ներքևի մոխրագույն շերտ՝ իրավական տեքստ և գործընկեր/կարգավորող լոգոներ */}
      <div className="evoca-footer-bottom">
        <div className="evoca-footer-bottom-container">
          <p className="evoca-footer-legal">
            Հարգելի՛ այցելու, Կայքի որևէ տեղեկատվության վերաբերյալ տարբեր լեզուներում անհամապատասխանություն, ինչպես նաև ռուսերեն և անգլերեն լեզուներում ոչ ամբողջական նյութ տեսնելու դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով: «Էվոկաբանկ» ԲԲԸ-ն պատասխանատվություն չի կրում իր ինտերնետային կայքում հղված այլ անձանց ինտերնետային կայքերի բովանդակության ստույգության և արժանահավատության, այնտեղ տեղադրված գովազդների, ինչպես նաև երրորդ անձանց կողմից այդ կայքերում տեղադրված տեղեկատվության օգտագործման հնարավոր հետևանքների համար:
          </p>

          {/* Ներքևի 7 մոխրագույն լոգոները */}
          <div className="evoca-footer-badges" aria-label="Կարգավորող և գործընկեր կազմակերպություններ">
            {/* 1. Պետական/կարգավորող նշան */}
            <a href="#regulator-1" className="evoca-badge-item" title="ՀՀ Կենտրոնական բանկ">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="2" fill="#B8B8BE" />
                <path d="M6 12H13V6M11 18V12H18" stroke="#ECECEF" strokeWidth="2.2" />
              </svg>
            </a>

            {/* 2. Ֆինանսական համակարգի հաշտարար */}
            <a href="#fsm" className="evoca-badge-item" title="Ֆինանսական համակարգի հաշտարար">
              <div className="evoca-badge-fsm">
                <span className="evoca-badge-fsm-mark">ՖՀ</span>
                <small>Ֆինանսական համակարգի հաշտարար</small>
              </div>
            </a>

            {/* 3. fininfo */}
            <a href="https://fininfo.am" target="_blank" rel="noreferrer" className="evoca-badge-item" title="fininfo.am">
              <div className="evoca-badge-fininfo">
                <span className="evoca-fininfo-grid">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <div>
                  <strong>fininfo</strong>
                  <small>Ֆինանսական տեղեկատու</small>
                </div>
              </div>
            </a>

            {/* 4. abcfinance.am */}
            <a href="https://abcfinance.am" target="_blank" rel="noreferrer" className="evoca-badge-item" title="abcfinance.am">
              <div className="evoca-badge-abc">
                <span className="evoca-abc-dots">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <strong>abcfinance.am</strong>
              </div>
            </a>

            {/* 5. Ավանդների հատուցումը երաշխավորող հիմնադրամ */}
            <a href="#adgf" className="evoca-badge-item" title="Ավանդների հատուցումը երաշխավորող հիմնադրամ">
              <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
                <path d="M3 13L18 4L33 13" stroke="#9B9BA2" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M7 16L18 9.5L29 16" stroke="#9B9BA2" strokeWidth="2" strokeLinecap="round" />
                <path d="M11 19L18 14.8L25 19" stroke="#9B9BA2" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </a>

            {/* 6. ArCa */}
            <a href="https://arca.am" target="_blank" rel="noreferrer" className="evoca-badge-item" title="ArCa">
              <span className="evoca-badge-arca">arca</span>
            </a>

            {/* 7. ACRA Credit Bureau */}
            <a href="https://acra.am" target="_blank" rel="noreferrer" className="evoca-badge-item" title="ACRA Credit Bureau">
              <div className="evoca-badge-acra">
                <strong>AA</strong>
                <span>credit bureau</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}