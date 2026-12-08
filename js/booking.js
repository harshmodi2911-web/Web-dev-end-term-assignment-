/**
 * Pure reservation, menu filtering, and carousel utilities.
 * Decoupled from DOM APIs for deterministic unit testing via node:test.
 */

export function getTodayIsoDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function wrapSlideIndex(currentIndex, delta, totalSlides) {
  if (!Number.isFinite(totalSlides) || totalSlides <= 0) return 0;
  return (((currentIndex + delta) % totalSlides) + totalSlides) % totalSlides;
}

export function filterMenuCategories(categories, selectedCategory) {
  if (!Array.isArray(categories)) return [];
  if (!selectedCategory || selectedCategory === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === selectedCategory);
}

export function validateBookingInput(input, todayIso = getTodayIsoDate()) {
  const guestName = String(input?.guestName || '').trim();
  const guestPhone = String(input?.guestPhone || '').trim();
  const bookingType = String(input?.bookingType || '').trim();
  const bookingDate = String(input?.bookingDate || '').trim();
  const guestCount = String(input?.guestCount || '').trim();
  const specialNotes = String(input?.specialNotes || '').trim();

  if (guestName.length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }

  const phoneDigits = guestPhone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return { valid: false, error: 'Please enter a valid 10-digit phone number.' };
  }

  if (!bookingType) {
    return { valid: false, error: 'Please select an experience type.' };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
    return { valid: false, error: 'Please choose a preferred reservation date.' };
  }

  if (bookingDate < todayIso) {
    return { valid: false, error: 'Please select today or a future date.' };
  }

  if (!guestCount) {
    return { valid: false, error: 'Please specify the number of guests.' };
  }

  return {
    valid: true,
    normalized: {
      guestName,
      guestPhone,
      bookingType,
      bookingDate,
      guestCount,
      specialNotes,
    },
  };
}

export function buildWhatsAppBookingUrl(normalized, whatsappNumber) {
  const cleanNumber = String(whatsappNumber || '').replace(/\D/g, '');
  const lines = [
    '*Jharokha Fine Dine Restaurant — Booking Request*',
    `Name: ${normalized.guestName}`,
    `Phone: ${normalized.guestPhone}`,
    `Experience: ${normalized.bookingType}`,
    `Date: ${normalized.bookingDate}`,
    `Guests: ${normalized.guestCount}`,
  ];

  if (normalized.specialNotes) {
    lines.push(`Preferences: ${normalized.specialNotes}`);
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
