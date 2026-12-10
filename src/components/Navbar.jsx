import "./Navbar.css";

export default function Navbar() {
  const navItems = [
    "Վարկեր",
    "Քարտեր",
    "Ավանդներ",
    "Հաշիվներ",
    "Փոխանցումներ",
    "Արժեթղթեր",
    "EvocaSALARY",
    "EvocaTOUCH",
  ];

  return (
    <div className="evoca-main-nav">
      <div className="evoca-main-nav-container">
        {/* Լոգո՝ evoca (v-ն՝ մանուշակագույն) */}
        <a href="#home" className="evoca-logo" aria-label="Evocabank">
          <span className="evoca-logo-letter">e</span>
          <svg
            className="evoca-logo-v"
            viewBox="0 0 28 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.2 2.5L13.8 21.8L25.6 2.5H18.4L13.8 10.6L9.4 2.5H2.2Z"
              fill="#7C2AE8"
            />
          </svg>
          <span className="evoca-logo-letter">o</span>
          <span className="evoca-logo-letter">c</span>
          <span className="evoca-logo-letter">a</span>
        </a>

        {/* Կենտրոնական մենյու */}
        <nav className="evoca-main-menu">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} className="evoca-main-link">
              {item}
            </a>
          ))}
        </nav>

        {/* Աջ կոճակ՝ EvocaONLINE */}
        <div className="evoca-main-actions">
          <a href="#evoca-online" className="evoca-online-btn">
            EvocaONLINE
          </a>
        </div>
      </div>
    </div>
  );
}