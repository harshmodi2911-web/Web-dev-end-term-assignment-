import { RESTAURANT_IMAGES, RESTAURANT_LINKS } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function ServicesBanquetSection() {
  return (
    <section className="section-light dotted-surface services-section" id="services">
      <div className="container">
        <div className="section-header-center reveal-up">
          <span className="section-kicker">ELEVATED HOSPITALITY</span>
          <h2 className="section-title">
            We Bring the <em>Finest</em> Experience
          </h2>
          <div className="ornament-divider" aria-hidden="true">
            <span className="line" />
            <span>✦</span>
            <span className="line" />
          </div>
          <p className="section-subtitle">
            Thoughtfully designed for multi-generational vegetarian families, intimate dinners, and
            grand milestone gatherings.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card reveal-up">
            <div className="service-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#965B2D" strokeWidth="1.6">
                <path d="M6 34V18C6 11 13 7 20 3C27 7 34 11 34 18V34H6Z" />
                <path d="M13 34V20C13 15 16.5 12 20 9C23.5 12 27 15 27 20V34" />
              </svg>
            </div>
            <h3>Enjoy the Difference</h3>
            <p>
              Choose between our serene starlit rooftop terrace or plush, climate-controlled indoor
              dining room in the heart of Sindhi Basti.
            </p>
          </article>

          <article className="service-card reveal-up">
            <div className="service-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#965B2D" strokeWidth="1.6">
                <circle cx="20" cy="20" r="14" />
                <path d="M14 20L18 24L27 15" />
              </svg>
            </div>
            <h3>100% Pure Veg &amp; Jain</h3>
            <p>
              Strict vegetarian sanctity with dedicated utensils, zero compromise on purity, and
              custom Jain menu options prepared on request.
            </p>
          </article>

          <article className="service-card reveal-up">
            <div className="service-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#965B2D" strokeWidth="1.6">
                <path d="M8 26H32M11 26C11 19 15 14 20 14C25 14 29 19 29 26M20 9V14" />
                <line x1="6" y1="31" x2="34" y2="31" />
              </svg>
            </div>
            <h3>Extraordinary Flavors</h3>
            <p>
              From smoky clay-oven kebabs and sizzling cast-iron platters to aromatic dum biryanis,
              accompanied by attentive family service.
            </p>
          </article>
        </div>

        <div className="banquet-showcase reveal-up" id="banquet">
          <div className="banquet-content">
            <span className="section-kicker gold-kicker">GRAND CELEBRATIONS &amp; EVENTS</span>
            <h3 className="banquet-title">Fully Air-Conditioned Banquet Hall</h3>
            <p className="banquet-desc">
              Host your family&apos;s most cherished occasions in an expansive, climate-controlled
              banquet hall designed for <strong>200 to 250 guests</strong>. Ideal for engagements,
              pre-wedding celebrations, milestone birthdays, anniversaries, and corporate
              gatherings—complete with bespoke pure-vegetarian &amp; Jain feast curation.
            </p>
            <div className="banquet-specs">
              <div className="spec-pill">
                <strong>200 – 250</strong> Guests Capacity
              </div>
              <div className="spec-pill">
                <strong>100% AC</strong> Climate Controlled
              </div>
              <div className="spec-pill">
                <strong>Custom</strong> Pure-Veg &amp; Jain Menus
              </div>
            </div>
            <div className="banquet-actions">
              <a
                href={RESTAURANT_LINKS.banquetWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Chat on WhatsApp
              </a>
              <a
                href={RESTAURANT_LINKS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-instagram"
              >
                DM on Instagram
              </a>
              <a href={RESTAURANT_LINKS.phoneHref} className="btn btn-gold">
                Call {RESTAURANT_LINKS.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="banquet-media">
            <ResilientImage
              src={RESTAURANT_IMAGES.banquetHall}
              alt="Jharokha Banquet Hall with wooden tables, cane chairs, and warm ceiling lighting in Burhanpur"
              loading="lazy"
            />
            <div className="banquet-capacity-tag">
              <span>CAPACITY</span>
              <strong>200–250</strong>
              <span>GUESTS</span>
            </div>
            <a
              href={RESTAURANT_LINKS.banquetMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="banquet-gmaps-badge"
            >
              View Banquet Photos on Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
