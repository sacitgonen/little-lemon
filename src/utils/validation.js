import { RESTAURANT } from '../data/restaurant';
import { addDays, parseDateInput, toDateInputValue } from './date';

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const MAX_DAYS_AHEAD = 90;
export const MAX_NAME_LENGTH = 50;
export const MAX_REQUEST_LENGTH = 200;

export const OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Business meal'];
export const SEATING_OPTIONS = [
  { value: 'indoor', label: 'Indoor' },
  { value: 'outdoor', label: 'Outdoor' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_PATTERN = /^[\p{L}\p{M}' .-]+$/u;

export function validateBooking(values, options = {}) {
  const { availableTimes = [], today = toDateInputValue(new Date()) } = options;
  const errors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Name can be at most ${MAX_NAME_LENGTH} characters.`;
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = 'Name can only contain letters, spaces, apostrophes, dots and hyphens.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address, e.g. name@example.com.';
  }

  const maxDate = toDateInputValue(addDays(parseDateInput(today), MAX_DAYS_AHEAD));
  if (!values.date) {
    errors.date = 'Please choose a date.';
  } else if (!parseDateInput(values.date)) {
    errors.date = 'Please enter a valid date.';
  } else if (values.date < today) {
    errors.date = 'Reservations cannot be made for a past date.';
  } else if (values.date > maxDate) {
    errors.date = `We take reservations up to ${MAX_DAYS_AHEAD} days in advance.`;
  }

  if (!values.time) {
    errors.time = 'Please choose a time.';
  } else if (!availableTimes.includes(values.time)) {
    errors.time = 'This time is no longer available. Please choose another time.';
  }

  const guests = Number(values.guests);
  if (values.guests === '' || values.guests === null || values.guests === undefined) {
    errors.guests = 'Please enter the number of guests.';
  } else if (!Number.isInteger(guests)) {
    errors.guests = 'Number of guests must be a whole number.';
  } else if (guests < MIN_GUESTS) {
    errors.guests = `A reservation needs at least ${MIN_GUESTS} guest.`;
  } else if (guests > MAX_GUESTS) {
    errors.guests = `For parties larger than ${MAX_GUESTS}, please call us at ${RESTAURANT.phone}.`;
  }

  if (values.occasion && !OCCASIONS.includes(values.occasion)) {
    errors.occasion = 'Please choose an occasion from the list.';
  }

  if (!SEATING_OPTIONS.some((option) => option.value === values.seating)) {
    errors.seating = 'Please choose indoor or outdoor seating.';
  }

  if (values.requests && values.requests.length > MAX_REQUEST_LENGTH) {
    errors.requests = `Special requests can be at most ${MAX_REQUEST_LENGTH} characters.`;
  }

  return errors;
}
