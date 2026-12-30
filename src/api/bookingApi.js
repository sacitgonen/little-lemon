import { parseDateInput, toDateInputValue } from '../utils/date';

export const STORAGE_KEY = 'littleLemonCraBookings';
const OPENING_HOUR = 17;
const CLOSING_HOUR = 23;

function createSeededRandom(seed) {
  const modulus = 2147483647;
  let value = seed % modulus;
  if (value <= 0) value += modulus - 1;
  return () => {
    value = (value * 16807) % modulus;
    return (value - 1) / (modulus - 1);
  };
}

export function getStoredBookings() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    // Ignore malformed entries as well as malformed JSON from older demo sessions.
    return Array.isArray(saved)
      ? saved.filter((booking) =>
          booking && typeof booking === 'object' &&
          parseDateInput(booking.date) && typeof booking.time === 'string')
      : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    return true;
  } catch {
    return false;
  }
}

export function fetchAPI(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return [];
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const random = createSeededRandom(seed);
  const slots = [];

  for (let hour = OPENING_HOUR; hour <= CLOSING_HOUR; hour++) {
    if (random() < 0.5) slots.push(`${hour}:00`);
    if (random() < 0.5) slots.push(`${hour}:30`);
  }

  const dateKey = toDateInputValue(date);
  const bookedTimes = getStoredBookings()
    .filter((booking) => booking.date === dateKey)
    .map((booking) => booking.time);

  return slots.filter((slot) => !bookedTimes.includes(slot));
}

export function submitAPI(formData) {
  if (!formData || !formData.date || !formData.time) return false;
  const date = parseDateInput(formData.date);
  if (!date || !fetchAPI(date).includes(formData.time)) return false;

  const bookings = getStoredBookings();
  const isSlotTaken = bookings.some(
    (booking) => booking.date === formData.date && booking.time === formData.time,
  );
  if (isSlotTaken) return false;

  // Never display a confirmation if storage is blocked or its quota is exceeded.
  return saveBookings([...bookings, { ...formData, createdAt: new Date().toISOString() }]);
}
