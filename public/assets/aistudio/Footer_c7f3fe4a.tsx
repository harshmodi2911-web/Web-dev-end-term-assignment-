import { RESTAURANT_LINKS } from '../data/restaurantData';

interface FooterProps {
  onInternalNav: (label: string) => void;
}

export function Footer({ onInternalNav }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="footer-brand">
            <svg
              viewBox="0 0 48 48"
              width="34"
              height="34"
              fill="none"
              stroke="#C89B5E"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M9 43V22C9 15 14 12 18 9C21 7 22.5 5.5 24 4C25.5 5.5 27 7 30 9C34 12 39 15 39 22V43H9Z" />
              <path d="M15 43V24C15 18 19.5 14.5 24 11C28.5 14.5 33 18 33 24V43" />
              <circle cx="24" cy="26" r="2" fill="#C89B5E" />
            </svg>
            <div>
              <strong>JHAROKHA</strong>
              <span>FINE DINE &amp; BANQUET</span>
            </div>
          </div>
          <p className="footer-about">
            Burhanpur&apos;s destination for 100% pure-vegetarian evening fine dining, breezy rooftop
            hospitality, and grand air-conditioned banquet celebrations for 200–250 guests.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">LOCATION</h4>
          <p className="footer-text">
            Sindhi Basti (near Rajasthani Bhavan,
            <br />
            New Rana Ji Building),
            <br />
            Burhanpur, Madhya Pradesh 450331
          </p>
          <a
            href={RESTAURANT_LINKS.googleMapsShareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light btn-sm"
          >
            Open in Google Maps →
          </a>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">RESERVATIONS &amp; ONLINE DELIVERY</h4>
          <div className="footer-btn-stack">
            <a href={RESTAURANT_LINKS.phoneHref} className="btn btn-gold btn-sm">
              Call {RESTAURANT_LINKS.phoneDisplay}
            </a>
            <a
              href={RESTAURANT_LINKS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              WhatsApp {RESTAURANT_LINKS.whatsappDisplay}
            </a>
            <a
              href={RESTAURANT_LINKS.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-instagram btn-sm"
            >
              Instagram {RESTAURANT_LINKS.instagramHandle}
            </a>
            <a
              href={RESTAURANT_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-zomato btn-sm"
              aria-label="Order Jharokha Fine Dine Restaurant on Zomato"
            >
              Order on Zomato
            </a>
            <a
              href={RESTAURANT_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-swiggy btn-sm"
              aria-label="Order Jharokha Fine Dine Restaurant on Swiggy"
            >
              Order on Swiggy
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">OPENING HOURS &amp; LINKS</h4>
          <ul className="footer-links">
            <li>
              <span>Mon–Sun: 3:00 PM – 11:00 PM</span>
            </li>
            <li>
              <a href="#about" onClick={() => onInternalNav('About')}>
                About Jharokha
              </a>
            </li>
            <li>
              <a href="#menu" onClick={() => onInternalNav('Pure-Veg Menu')}>
                Pure-Veg Menu
              </a>
            </li>
            <li>
              <a href="#gallery" onClick={() => onInternalNav('Gallery')}>
                Gallery
              </a>
            </li>
            <li>
              <a href="#banquet" onClick={() => onInternalNav('AC Banquet Hall')}>
                AC Banquet Hall
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} Jharokha Fine Dine Restaurant, Burhanpur. All Rights Reserved. 100% Pure
          Vegetarian.
        </p>
        <div className="footer-socials">
          <a
            href={RESTAURANT_LINKS.zomatoHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Zomato"
          >
            Zomato
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={RESTAURANT_LINKS.swiggyHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Swiggy"
          >
            Swiggy
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={RESTAURANT_LINKS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            Instagram
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={RESTAURANT_LINKS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
