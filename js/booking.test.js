import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  filterMenuCategories,
  getTodayIsoDate,
  validateBookingInput,
  wrapSlideIndex,
} from './booking.js';

test('getTodayIsoDate formats YYYY-MM-DD consistently', () => {
  const sample = new Date(2026, 11, 8, 15, 30, 0);
  assert.equal(getTodayIsoDate(sample), '2026-12-08');
});

test('wrapSlideIndex wraps forward and backward cleanly', () => {
  assert.equal(wrapSlideIndex(0, 1, 3), 1);
  assert.equal(wrapSlideIndex(2, 1, 3), 0);
  assert.equal(wrapSlideIndex(0, -1, 3), 2);
  assert.equal(wrapSlideIndex(1, -1, 3), 0);
  assert.equal(wrapSlideIndex(0, 1, 0), 0);
});

test('filterMenuCategories returns all or single matching category', () => {
  const categories = [
    { id: 'starters', heading: 'Starters' },
    { id: 'global', heading: 'Global' },
    { id: 'rice', heading: 'Rice' },
  ];
  assert.equal(filterMenuCategories(categories, 'all').length, 3);
  assert.deepEqual(filterMenuCategories(categories, 'rice'), [{ id: 'rice', heading: 'Rice' }]);
  assert.deepEqual(filterMenuCategories(categories, 'missing'), []);
});

test('validateBookingInput rejects missing or invalid fields', () => {
  const today = '2026-12-08';

  assert.equal(
    validateBookingInput({ guestName: 'A', guestPhone: '9826012345', bookingType: 'Dining', bookingDate: today, guestCount: '4' }, today).valid,
    false,
  );
  assert.equal(
    validateBookingInput({ guestName: 'Rajeshwar', guestPhone: '12345', bookingType: 'Dining', bookingDate: today, guestCount: '4' }, today).valid,
    false,
  );
  assert.equal(
    validateBookingInput({ guestName: 'Rajeshwar', guestPhone: '9826012345', bookingType: 'Dining', bookingDate: '2026-12-07', guestCount: '4' }, today).valid,
    false,
  );
  assert.equal(
    validateBookingInput({ guestName: 'Rajeshwar', guestPhone: '9826012345', bookingType: 'Dining', bookingDate: today, guestCount: '' }, today).valid,
    false,
  );
});

test('validateBookingInput normalizes valid data and buildWhatsAppBookingUrl encodes payload', () => {
  const today = '2026-12-08';
  const result = validateBookingInput(
    {
      guestName: '  Rajeshwar Sharma ',
      guestPhone: ' +91 98260 12345 ',
      bookingType: 'AC Banquet Hall (200-250 Guests)',
      bookingDate: '2026-12-20',
      guestCount: '220 Banquet',
      specialNotes: 'Pure Jain menu',
    },
    today,
  );

  assert.equal(result.valid, true);
  assert.equal(result.normalized.guestName, 'Rajeshwar Sharma');

  const url = buildWhatsAppBookingUrl(result.normalized, '+91 98260 45033');
  assert.ok(url.startsWith('https://wa.me/919826045033?text='));
  assert.ok(url.includes(encodeURIComponent('Rajeshwar Sharma')));
  assert.ok(url.includes(encodeURIComponent('Pure Jain menu')));
});
