import { useState } from "react";
import "./Navbar.css";

interface NavItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Find a Bus", href: "#find" },
  { label: "My Bookings", href: "#bookings" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function BusIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3" width="16" height="15" rx="3" />
      <path d="M4 11h16M7 18v2.5M17 18v2.5" />
      <path d="M8 14.5h.01M16 14.5h.01" />
    </svg>
  );
}

export default function Navbar() {
  const [active, setActive] = useState<string>("Home");
  const [open, setOpen] = useState(false);

  const select = (label: string): void => {
    setActive(label);
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#home" className="header__logo" onClick={() => select("Home")}>
          <span className="header__logo-mark"><BusIcon /></span>
          <span>
            <span className="header__logo-name">SwiftRide</span>
            <span className="header__logo-sub">Mobility AG</span>
          </span>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="header-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <div id="header-menu" className={`header__menu ${open ? "is-open" : ""}`}>
          <nav className="header__nav" aria-label="Main">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`header__link ${active === label ? "is-active" : ""}`}
                aria-current={active === label ? "page" : undefined}
                onClick={() => select(label)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a href="#login" className="header__link">Log in</a>
            <a href="#signup" className="header__signup">Sign up</a>
          </div>
        </div>
      </div>
    </header>
  );
}