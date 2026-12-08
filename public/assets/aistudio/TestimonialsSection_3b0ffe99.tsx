import { TESTIMONIALS } from '../data/restaurantData';

export function TestimonialsSection() {
  return (
    <section className="section-dark testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header-center reveal-up">
          <span className="section-kicker gold-kicker">WORDS FROM OUR GUESTS</span>
          <h2 className="section-title light-title">
            Cherished <em>Experiences</em>
          </h2>
        </div>
      </div>

      <div className="marquee-wrapper" aria-label="Guest Testimonials">
        <div className="marquee-track">
          {TESTIMONIALS.map((item, idx) => (
            <div className="testimonial-card" key={`t1-${idx}`}>
              <div className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p>&ldquo;{item.quote}&rdquo;</p>
              <span className="author">— {item.author}</span>
            </div>
          ))}
          {TESTIMONIALS.map((item, idx) => (
            <div className="testimonial-card" key={`t2-${idx}`} aria-hidden="true">
              <div className="stars">★★★★★</div>
              <p>&ldquo;{item.quote}&rdquo;</p>
              <span className="author">— {item.author}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
