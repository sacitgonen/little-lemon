import { fetchAPI } from '../api/bookingApi';
import { addDays } from '../utils/date';
import { getAvailableTimes, initializeTimes, UPDATE_TIMES, updateTimes } from './timesReducer';

const futureDate = addDays(new Date(), 10);

describe('initializeTimes', () => {
  test('returns the times from fetchAPI for the given date', () => {
    const times = initializeTimes(futureDate);
    expect(times).toEqual(fetchAPI(futureDate));
    expect(times.length).toBeGreaterThan(0);
  });

  test('returns a non-empty array of "HH:MM" strings', () => {
    initializeTimes(futureDate).forEach((time) => expect(time).toMatch(/^\d{2}:\d{2}$/));
  });
});

describe('updateTimes', () => {
  test('returns the times for the date in the action', () => {
    const otherDate = addDays(new Date(), 20);
    const newState = updateTimes(['17:00'], { type: UPDATE_TIMES, date: otherDate });
    expect(newState).toEqual(fetchAPI(otherDate));
  });

  test('returns the same state for an unknown action', () => {
    const state = ['17:00', '18:00'];
    expect(updateTimes(state, { type: 'UNKNOWN' })).toBe(state);
  });

  test('returns an empty list when the date is missing or invalid', () => {
    expect(updateTimes(['17:00'], { type: UPDATE_TIMES, date: null })).toEqual([]);
    expect(updateTimes(['17:00'], { type: UPDATE_TIMES, date: new Date('invalid') })).toEqual([]);
  });
});

describe('getAvailableTimes', () => {
  test('hides slots that have already started when the date is today', () => {
    const now = new Date(2027, 2, 15, 20, 10);
    const times = getAvailableTimes(new Date(2027, 2, 15), now);
    times.forEach((time) => expect(time > '20:10').toBe(true));
  });

  test('keeps every slot for a future date', () => {
    const now = new Date(2027, 2, 15, 20, 10);
    const tomorrow = new Date(2027, 2, 16);
    expect(getAvailableTimes(tomorrow, now)).toEqual(fetchAPI(tomorrow));
  });
});
