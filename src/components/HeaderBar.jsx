import { useState, useEffect, useCallback, useRef } from "react";
import { useLanguage } from './HomePage';

const NAV_ITEMS = [
  { id: "about", labelKey: "nav.about" },
  { id: "projects", labelKey: "nav.projects" },
  { id: "experience", labelKey: "nav.experience" },
  { id: "skills", labelKey: "nav.skills" },
];

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Header() {
  const { t, language, showModal, setShowModal, selectLanguage, theme, toggleTheme } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 12);

      // Hide header when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback((id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}${isVisible ? "" : " hidden"}`}>
        <div className="header-inner">
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
          >
            melek<span className="brand-mark">°</span>
          </a>

          <nav className="tab-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="file-dot"></span>
                {t(item.labelKey)}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button
              className="lang-toggle-btn"
              onClick={() => setShowModal(true)}
              aria-label="Change language"
            >
              {language === 'en' ? 'EN' : 'FR'}
            </button>
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact");
              }}
            >
              {t('nav.contact')}
              <span aria-hidden="true">↗</span>
            </a>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        <div className="mobile-nav-actions">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
          <button
            className="lang-toggle-btn"
            onClick={() => setShowModal(true)}
            aria-label="Change language"
          >
            {language === 'en' ? 'EN' : 'FR'}
          </button>
        </div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={activeSection === item.id ? "active" : ""}
            onClick={() => handleNavClick(item.id)}
          >
            <span className="file-dot"></span>
            {t(item.labelKey)}
          </button>
        ))}
        <a
          href="#contact"
          className="btn btn-primary mobile-cta"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("contact");
          }}
        >
          {t('nav.contact')}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Language Selection Modal */}
      {showModal && (
        <div className="lang-modal-overlay">
          <div className="lang-modal">
            <div className="lang-modal-content">
              <h2 className="lang-modal-title" dangerouslySetInnerHTML={{ __html: t('langModal.title') }}></h2>
              <p className="lang-modal-subtitle">{t('langModal.subtitle')}</p>
              <div className="lang-modal-buttons">
                <button
                  className="lang-modal-btn lang-modal-btn-en"
                  onClick={() => selectLanguage('en')}
                >
                  <span>{t('langModal.english')}</span>
                </button>
                <button
                  className="lang-modal-btn lang-modal-btn-fr"
                  onClick={() => selectLanguage('fr')}
                >
                  <span>{t('langModal.french')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}