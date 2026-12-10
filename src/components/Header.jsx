import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState(
    location.pathname === "/instant-payments"
      ? "Ակնթարթային վճարումներ"
      : "Անհատ"
  );
  const [openDropdown, setOpenDropdown] = useState(null);

  const leftNav = [
    { label: "Անհատ", path: "/" },
    { label: "Բիզնես", path: null },
    { label: "Ակնթարթային վճարումներ", path: "/instant-payments" },
    { label: "Մեր մասին", path: null },
    { label: "Նորություններ", path: null },
    { label: "Բլոգ", path: null },
    { label: "Կարիերա", path: null },
  ];

  useEffect(() => {
    if (location.pathname === "/instant-payments") {
      setActiveTab("Ակնթարթային վճարումներ");
    } else if (location.pathname === "/") {
      setActiveTab("Անհատ");
    }
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setActiveTab(item.label);
    if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <header className="evoca-header">
      <div className="evoca-header-container">
        {/* Ձախ հատված՝ հիմնական մենյու */}
        <nav className="evoca-nav-left">
          {leftNav.map((item) => {
            const isActive = activeTab === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`evoca-nav-item ${isActive ? "active" : ""}`}
              >
                {isActive && <span className="evoca-active-bar" />}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Աջ հատված՝ Առցանց հայտեր, Հետադարձ կապ և պատկերակներ */}
        <div className="evoca-nav-right">
          {/* Dropdown 1: Առցանց հայտեր */}
          <div className="evoca-dropdown-wrapper">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "apps" ? null : "apps")
              }
              className="evoca-dropdown-btn"
            >
              <span>Առցանց հայտեր</span>
              <svg
                className={`evoca-chevron ${
                  openDropdown === "apps" ? "rotate" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7C2AE8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {openDropdown === "apps" && (
              <div className="evoca-dropdown-menu">
                <a href="#card" className="evoca-dropdown-link">
                  Պատվիրել քարտ
                </a>
                <a href="#loan" className="evoca-dropdown-link">
                  Առցանց վարկ
                </a>
                <a href="#deposit" className="evoca-dropdown-link">
                  Առցանց ավանդ
                </a>
              </div>
            )}
          </div>

          {/* Dropdown 2: Հետադարձ կապ */}
          <div className="evoca-dropdown-wrapper">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "contact" ? null : "contact")
              }
              className="evoca-dropdown-btn"
            >
              <span>Հետադարձ կապ</span>
              <svg
                className={`evoca-chevron ${
                  openDropdown === "contact" ? "rotate" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7C2AE8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {openDropdown === "contact" && (
              <div className="evoca-dropdown-menu evoca-dropdown-menu-sm">
                <a href="#call" className="evoca-dropdown-link">
                  Պատվիրել զանգ
                </a>
                <a href="#write" className="evoca-dropdown-link">
                  Գրել մեզ
                </a>
              </div>
            )}
          </div>

          {/* Պատկերակներ */}
          <div className="evoca-icons-group">
            {/* Location Pin */}
            <button type="button" aria-label="Մասնաճյուղեր" className="evoca-icon-btn">
              <svg className="evoca-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
            </button>

            {/* Question Mark Circle */}
            <button type="button" aria-label="Օգնություն" className="evoca-icon-btn">
              <svg className="evoca-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
              </svg>
            </button>

            {/* Globe */}
            <button type="button" aria-label="Լեզու" className="evoca-icon-btn">
              <svg
                className="evoca-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9.5" />
                <line x1="2.5" y1="12" x2="21.5" y2="12" />
                <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z" />
              </svg>
            </button>

            {/* Search Magnifier */}
            <button type="button" aria-label="Որոնում" className="evoca-icon-btn">
              <svg
                className="evoca-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7.5" />
                <line x1="20.5" y1="20.5" x2="16.35" y2="16.35" />
              </svg>
            </button>

            {/* Hamburger Menu */}
            <button type="button" aria-label="Մենյու" className="evoca-icon-btn evoca-menu-btn">
              <svg
                className="evoca-menu-icon"
                viewBox="0 0 24 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="2" y1="4" x2="22" y2="4" />
                <line x1="6" y1="10" x2="22" y2="10" />
                <line x1="2" y1="16" x2="22" y2="16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}