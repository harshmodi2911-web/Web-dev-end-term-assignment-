import { RESTAURANT_LINKS } from './data.js';
import {
  buildWhatsAppBookingUrl,
  getTodayIsoDate,
  validateBookingInput,
} from './booking.js';

export function initContactForm({ onInternalNav }) {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  const dateInput = document.getElementById('bookingDate');
  const submitBtn = document.getElementById('bookingSubmitBtn');
  const feedbackEl = document.getElementById('formFeedback');
  const todayIso = getTodayIsoDate();

  if (dateInput) {
    dateInput.setAttribute('min', todayIso);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!feedbackEl) return;

    feedbackEl.classList.remove('error');
    feedbackEl.innerHTML = '';

    const formData = new FormData(form);
    const validation = validateBookingInput(
      {
        guestName: formData.get('guestName'),
        guestPhone: formData.get('guestPhone'),
        bookingType: formData.get('bookingType'),
        bookingDate: formData.get('bookingDate'),
        guestCount: formData.get('guestCount'),
        specialNotes: formData.get('specialNotes'),
      },
      todayIso,
    );

    if (!validation.valid) {
      feedbackEl.classList.add('error');
      const span = document.createElement('span');
      span.textContent = `Error: ${validation.error || 'Please check your reservation details.'}`;
      feedbackEl.appendChild(span);
      return;
    }

    const whatsappUrl = buildWhatsAppBookingUrl(
      validation.normalized,
      RESTAURANT_LINKS.whatsappNumber,
    );

    if (submitBtn) {
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('disabled', 'true');
    }

    onInternalNav('Preparing WhatsApp');

    const readyBox = document.createElement('div');
    readyBox.className = 'whatsapp-ready-box';

    const messageSpan = document.createElement('span');
    messageSpan.textContent = 'Request ready! Click below to send via WhatsApp: ';

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'whatsapp-dispatch-link';
    link.textContent = 'Open WhatsApp Request ↗';

    readyBox.appendChild(messageSpan);
    readyBox.appendChild(link);
    feedbackEl.appendChild(readyBox);

    window.setTimeout(() => {
      if (submitBtn) {
        submitBtn.classList.remove('is-loading');
        submitBtn.removeAttribute('disabled');
      }
    }, 450);
  });
}
