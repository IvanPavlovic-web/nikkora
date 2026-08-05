import { useState } from "react";
import { motion } from "framer-motion";
import { useHeaderVisibility } from "../../hooks/useHeaderVisibility";
import "./HeroHeader.css";

const NAV_ITEMS = [
  { label: "Usluge", href: "#services" },
  { label: "Projekti", href: "#work" },
  { label: "Proces", href: "#process" },
  { label: "Mreže", href: "#footer" },
];

interface FlipNavItemProps {
  label: string;
  href: string;
  onClick?: () => void;
}

function FlipNavItem({ label, href, onClick }: FlipNavItemProps) {
  return (
    <a href={href} data-cursor="link" className="nav-item" onClick={onClick}>
      <span className="nav-item-text">{label}</span>
      <span className="nav-item-text" aria-hidden="true">
        {label}
      </span>
    </a>
  );
}

export default function HeroHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isHeaderVisible = useHeaderVisibility(isMenuOpen);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`hero-header ${isHeaderVisible ? "is-visible" : "is-hidden"} ${
        isMenuOpen ? "is-menu-open" : ""
      }`}
    >
      <div className="shell hero-header-container">
        <motion.a
          href="#top"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-logo-link"
          data-cursor="link"
          aria-label="Idi na vrh Nikkora početne stranice"
          onClick={closeMenu}
        >
          <img
            src="/logo/nikkora-digital-agency-modern-black-logo.png"
            alt="Logo digitalne agencije Nikkora"
            className="hero-logo"
          />
        </motion.a>

        <nav className="hero-nav" aria-label="Glavna navigacija">
          <div className="hero-nav-links">
            {NAV_ITEMS.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              >
                <FlipNavItem label={item.label} href={item.href} />
              </motion.div>
            ))}
          </div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="nav-contact-cta"
            data-cursor="link"
            aria-label="Idi na kontakt formu"
          >
            Kontakt
          </motion.a>
        </nav>

        <a
          href="#contact"
          className="nav-contact-cta nav-contact-cta-mobile"
          data-cursor="link"
          aria-label="Idi na kontakt formu"
          onClick={closeMenu}
        >
          Kontakt
        </a>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-menu-btn"
          data-cursor="link"
          aria-label={isMenuOpen ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          <span aria-hidden="true">{isMenuOpen ? "×" : "="}</span>
        </motion.button>
      </div>

      <nav
        className="hero-mobile-nav"
        id="mobile-navigation"
        aria-label="Mobilna navigacija"
        hidden={!isMenuOpen}
      >
        <a
          href="#contact"
          className="hero-mobile-contact"
          onClick={closeMenu}
          aria-label="Idi na kontakt formu"
        >
          Kontakt
        </a>
        {NAV_ITEMS.map((item) => (
          <FlipNavItem
            key={item.href}
            label={item.label}
            href={item.href}
            onClick={closeMenu}
          />
        ))}
      </nav>
    </header>
  );
}
