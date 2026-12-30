import { validateBooking } from './validation';

const TODAY = '2027-01-10';
const TIMES = ['17:00', '19:30'];

const validValues = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  date: '2027-01-12',
  time: '19:30',
  guests: '4',
  occasion: 'Anniversary',
  seating: 'indoor',
  requests: '',
};

const validate = (overrides) =>
  validateBooking({ ...validValues, ...overrides }, { availableTimes: TIMES, today: TODAY });

describe('validateBooking', () => {
  test('returns no errors for valid values', () => {
    expect(validate({})).toEqual({});
  });

  test('accepts names with accents, apostrophes and hyphens', () => {
    expect(validate({ name: "Zoë O'Neil-Şahin" })).toEqual({});
  });

  test.each([
    ['', 'Please enter your name.'],
    ['   ', 'Please enter your name.'],
    ['J', 'Name must be at least 2 characters.'],
    ['J0hn', 'Name can only contain letters, spaces, apostrophes, dots and hyphens.'],
  ])('name %j -> %s', (name, message) => {
    expect(validate({ name }).name).toBe(message);
  });

  test.each(['', 'jane', 'jane@', 'jane@example', 'jane @example.com'])(
    'rejects email %j',
    (email) => {
      expect(validate({ email }).email).toBeDefined();
    },
  );

  test('rejects a date in the past', () => {
    expect(validate({ date: '2027-01-09' }).date).toMatch(/past date/);
  });

  test('accepts today as a date', () => {
    expect(validate({ date: TODAY }).date).toBeUndefined();
  });

  test('rejects an impossible date like 31 February', () => {
    expect(validate({ date: '2027-02-31' }).date).toBe('Please enter a valid date.');
  });

  test('rejects a date more than 90 days ahead', () => {
    expect(validate({ date: '2027-06-01' }).date).toMatch(/90 days/);
  });

  test('rejects a time that is not available', () => {
    expect(validate({ time: '18:00' }).time).toMatch(/no longer available/);
  });

  test('requires a time', () => {
    expect(validate({ time: '' }).time).toBe('Please choose a time.');
  });

  test.each([
    ['', 'Please enter the number of guests.'],
    ['0', 'A reservation needs at least 1 guest.'],
    ['-3', 'A reservation needs at least 1 guest.'],
    ['2.5', 'Number of guests must be a whole number.'],
  ])('guests %j -> %s', (guests, message) => {
    expect(validate({ guests }).guests).toBe(message);
  });

  test('suggests calling for more than 10 guests', () => {
    expect(validate({ guests: '11' }).guests).toMatch(/please call us/);
  });

  test('rejects an unknown occasion', () => {
    expect(validate({ occasion: 'Party' }).occasion).toBeDefined();
  });

  test('requires indoor or outdoor seating', () => {
    expect(validate({ seating: '' }).seating).toBeDefined();
  });

  test('limits special requests to 200 characters', () => {
    expect(validate({ requests: 'a'.repeat(201) }).requests).toBeDefined();
    expect(validate({ requests: 'a'.repeat(200) }).requests).toBeUndefined();
  });
});
