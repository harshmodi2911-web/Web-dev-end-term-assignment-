import { useState, type FormEvent } from 'react';
import { RESTAURANT_LINKS } from '../data/restaurantData';
import {
  buildWhatsAppBookingUrl,
  getTodayIsoDate,
  validateBookingInput,
} from '../utils/booking';

interface ContactSectionProps {
  onInternalNav: (label: string) => void;
}

export function ContactSection({ onInternalNav }: ContactSectionProps) {
  const todayIso = getTodayIsoDate();
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [bookingType, setBookingType] = useState('Rooftop / Indoor Family Dining');
  const [bookingDate, setBookingDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setWhatsappUrl(null);

    const validation = validateBookingInput(
      {
        guestName,
        guestPhone,
        bookingType,
        bookingDate,
        guestCount,
        specialNotes,
      },
      todayIso,
    );

    if (!validation.valid) {
      setErrorMessage(validation.error || 'Please check your reservation details.');
      return;
    }

    const url = buildWhatsAppBookingUrl(validation.normalized, RESTAURANT_LINKS.whatsappNumber);
    setIsSubmitting(true);
    onInternalNav('Preparing WhatsApp');
    setWhatsappUrl(url);

    window.setTimeout(() => {
      setIsSubmitting(false);
    }, 450);
  };

  return (
    <section className="section-light dotted-surface contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-info reveal-up">
          <span className="section-kicker">VISIT OR CONNECT DIRECTLY</span>
          <h2 className="section-title">
            Call Hotline or <em>Book</em> Online
          </h2>
          <div className="ornament-divider left-align" aria-hidden="true">
            <span className="line" />
            <span>✦</span>
            <span className="line" />
          </div>
          <p className="contact-lead">
            Whether reserving an intimate rooftop table for two or planning a 200–250 guest
            celebration in our air-conditioned banquet hall, our team is ready to assist you.
          </p>

          <div className="location-details-box">
            <div className="detail-row">
              <strong>Address:</strong>
              <span>
                Sindhi Basti (near Rajasthani Bhavan, New Rana Ji Building), Burhanpur, Madhya
                Pradesh 450331
              </span>
            </div>
            <div className="detail-row">
              <strong>Dining Hours:</strong>
              <span>Monday – Sunday: 3:00 PM – 11:00 PM (Banquet Events: Flexible Timings)</span>
            </div>
            <div className="detail-row">
              <strong>Cuisine:</strong>
              <span>
                100% Pure-Vegetarian · North Indian, Tandoor, Sizzlers, Continental &amp; Jain
                Options
              </span>
            </div>
            <div className="detail-row">
              <strong>Direct Desk:</strong>
              <div className="contact-actions">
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
              </div>
            </div>
          </div>
        </div>

        <div className="reservation-form-card reveal-up">
          <h3 className="form-title">Reserve Your Table or Banquet</h3>
          <p className="form-subtitle">
            Fill in your details to prepare your instant booking request for WhatsApp.
          </p>

          <form id="bookingForm" className="booking-form" noValidate onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="guestName">Full Name *</label>
              <input
                type="text"
                id="guestName"
                name="guestName"
                autoComplete="name"
                placeholder="e.g., Rajeshwar Sharma"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="guestPhone">Phone Number *</label>
                <input
                  type="tel"
                  id="guestPhone"
                  name="guestPhone"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="bookingType">Experience Type *</label>
                <select
                  id="bookingType"
                  name="bookingType"
                  value={bookingType}
                  onChange={(e) => setBookingType(e.target.value)}
                  required
                >
                  <option value="Rooftop / Indoor Family Dining">
                    Family Fine Dining (Rooftop / Indoor)
                  </option>
                  <option value="AC Banquet Hall (200-250 Guests)">
                    AC Banquet Hall (200–250 Guests)
                  </option>
                  <option value="Private Celebration / Birthday">
                    Private Milestone Celebration
                  </option>
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="bookingDate">Preferred Date *</label>
                <input
                  type="date"
                  id="bookingDate"
                  name="bookingDate"
                  min={todayIso}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="guestCount">Number of Guests *</label>
                <input
                  type="text"
                  id="guestCount"
                  name="guestCount"
                  placeholder="e.g., 4 Guests or 220 Banquet"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="specialNotes">Dietary / Event Preferences</label>
              <textarea
                id="specialNotes"
                name="specialNotes"
                rows={3}
                placeholder="Pure Jain menu preferences, rooftop table request, or banquet stage requirements..."
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className={`btn btn-gold btn-full ${isSubmitting ? 'is-loading' : ''}`}
              id="bookingSubmitBtn"
              disabled={isSubmitting}
            >
              <span className="btn-spinner" aria-hidden="true" />
              <span className="btn-label">Confirm via WhatsApp</span>
            </button>

            <div
              className={`form-feedback ${errorMessage ? 'error' : ''}`}
              id="formFeedback"
              role="status"
              aria-live="polite"
            >
              {errorMessage && <span>Error: {errorMessage}</span>}
              {!errorMessage && whatsappUrl && (
                <div className="whatsapp-ready-box">
                  <span>Request ready! Click below to send via WhatsApp: </span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-dispatch-link"
                  >
                    Open WhatsApp Request ↗
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
