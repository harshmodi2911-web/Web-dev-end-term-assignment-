import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section className="section-light dotted-surface about-section" id="about">
      <div className="container about-grid">
        <div className="about-media reveal-up">
          <div className="about-img-main">
            <ResilientImage
              src={RESTAURANT_IMAGES.rooftopEvening}
              alt="Rooftop Evening terrace seating with glowing string lights at Jharokha Fine Dine"
              loading="lazy"
            />
          </div>
          <div className="about-img-accent">
            <ResilientImage
              src={RESTAURANT_IMAGES.cashewCurry}
              alt="Cashew Curry topped with roasted cashews and fresh coriander served with tandoori rotis"
              loading="lazy"
            />
          </div>
          <div className="experience-badge">
            <span className="badge-big">100%</span>
            <span className="badge-small">Pure Veg &amp; Jain Kitchen</span>
          </div>
        </div>

        <div className="about-content reveal-up">
          <span className="section-kicker">OUR STORY &amp; CULINARY PHILOSOPHY</span>
          <h2 className="section-title">
            Rooted in Indian Tradition, Reimagined for <em>Today&apos;s</em> Table
          </h2>
          <div className="ornament-divider left-align" aria-hidden="true">
            <span className="line" />
            <span>✦</span>
            <span className="line" />
          </div>
          <p className="lead-paragraph">
            <strong>Jharokha Fine Dine Restaurant</strong> was created for families who enjoy
            relaxed dining, warm surroundings, and dependable pure-vegetarian cooking.
          </p>
          <p className="body-paragraph">
            Inspired by the timeless architectural jharokha—a window meant for gathering,
            conversation, and unhurried evenings—our kitchen pairs time-honoured North Indian
            tandoor traditions with global sizzlers, pastas, and custom Jain preparations made
            fresh to order. Whether you join us under the evening sky on our rooftop terrace,
            settle into our indoor dining room, or celebrate milestones with 200 to 250 guests in
            our air-conditioned banquet hall, every detail is shaped around comfort, purity, and
            memorable flavour.
          </p>

          <div className="about-highlights">
            <div className="highlight-item">
              <strong>Rooftop &amp; Indoor Dining</strong>
              <span>Open-air evening breeze &amp; comfortable family seating</span>
            </div>
            <div className="highlight-item">
              <strong>100% Pure Veg &amp; Jain Kitchen</strong>
              <span>Freshly prepared dishes with dedicated Jain options</span>
            </div>
          </div>

          <div className="signature-block">
            <svg
              className="founder-signature"
              viewBox="0 0 280 75"
              width="210"
              height="58"
              fill="none"
              stroke="#1E1916"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 52 C28 18, 42 12, 36 48 C32 64, 14 62, 24 44 C38 28, 56 38, 64 46 C72 34, 82 24, 86 48 C92 36, 106 34, 112 46 C122 32, 134 22, 132 52 C138 38, 152 36, 158 46 C168 38, 178 36, 186 46 C198 30, 212 28, 224 46 C236 42, 250 40, 265 44" />
            </svg>
            <div className="signature-meta">
              <span className="sig-name">Jharokha Hospitality</span>
              <span className="sig-role">Sindhi Basti, Burhanpur</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
