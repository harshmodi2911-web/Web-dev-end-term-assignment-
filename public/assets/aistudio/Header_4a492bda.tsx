import { useEffect, useRef, useState } from 'react';
import { RESTAURANT_LINKS } from '../data/restaurantData';

interface HeaderProps {
  activeSection: string;
  isScrolled: boolean;
  onInternalNav: (label: string) => void;
}

const NAV_ITEMS = [
  { href: '#home', label: 'Home', navTitle: 'Home' },
  { href: '#about', label: 'About', navTitle: 'About' },
  { href: '#menu', label: 'Menu', navTitle: 'Pure-Veg Menu' },
  { href: '#gallery', label: 'Gallery', navTitle: 'Gallery' },
  { href: '#banquet', label: 'Banquet', navTitle: 'AC Banquet Hall' },
  { href: '#contact', label: 'Contact', navTitle: 'Reservations' },
];

export function Header({ activeSection, isScrolled, onInternalNav }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 920 && menuOpen) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header ${isScrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}
      id="siteHeader"
    >
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-logo"
          aria-label="Jharokha Fine Dine Home"
          onClick={() => {
            onInternalNav('Welcome');
            setMenuOpen(false);
          }}
        >
          <svg
            className="brand-arch"
            viewBox="0 0 48 48"
            width="34"
            height="34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M9 43V22C9 15 14 12 18 9C21 7 22.5 5.5 24 4C25.5 5.5 27 7 30 9C34 12 39 15 39 22V43H9Z" />
            <path d="M15 43V24C15 18 19.5 14.5 24 11C28.5 14.5 33 18 33 24V43" />
            <circle cx="24" cy="26" r="2.2" fill="currentColor" />
          </svg>
          <span className="brand-name">JHAROKHA</span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? 'open' : ''}`}
          id="mainNav"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeSection === item.href ? 'active' : ''}`}
              onClick={() => {
                onInternalNav(item.navTitle);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}

          <div className="nav-order-cta">
            <span className="nav-order-label">Order Online</span>
            <a
              href={RESTAURANT_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-zomato btn-sm"
              aria-label="Order Jharokha Fine Dine Restaurant on Zomato"
              onClick={() => setMenuOpen(false)}
            >
              Zomato
            </a>
            <a
              href={RESTAURANT_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-swiggy btn-sm"
              aria-label="Order Jharokha Fine Dine Restaurant on Swiggy"
              onClick={() => setMenuOpen(false)}
            >
              Swiggy
            </a>
          </div>
        </nav>

        <div className="header-actions">
          <a
            href={RESTAURANT_LINKS.phoneHref}
            className="header-phone"
            aria-label="Call Jharokha"
          >
            {RESTAURANT_LINKS.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="btn btn-gold btn-sm"
            onClick={() => {
              onInternalNav('Reserve Table');
              setMenuOpen(false);
            }}
          >
            Reserve Table
          </a>
          <button
            ref={toggleBtnRef}
            type="button"
            className="mobile-toggle"
            id="mobileToggle"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            aria-controls="mainNav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
