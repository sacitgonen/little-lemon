import { fetchAPI, getStoredBookings, STORAGE_KEY, submitAPI } from './bookingApi';

const date = new Date(2027, 0, 15);

describe('fetchAPI', () => {
  test('always returns the same slots for the same date', () => {
    expect(fetchAPI(date)).toEqual(fetchAPI(new Date(2027, 0, 15)));
  });

  test('returns slots between 17:00 and 23:30', () => {
    const times = fetchAPI(date);
    expect(times.length).toBeGreaterThan(0);
    times.forEach((time) => {
      expect(time).toMatch(/^(1[7-9]|2[0-3]):(00|30)$/);
    });
  });
});

describe('submitAPI', () => {
  test('saves a valid booking and returns true', () => {
    const [firstSlot] = fetchAPI(date);
    expect(submitAPI({ date: '2027-01-15', time: firstSlot, name: 'Jane' })).toBe(true);
    expect(getStoredBookings()).toHaveLength(1);
  });

  test('removes a booked slot from the available times', () => {
    const [firstSlot] = fetchAPI(date);
    submitAPI({ date: '2027-01-15', time: firstSlot });
    expect(fetchAPI(date)).not.toContain(firstSlot);
  });

  test('rejects a second booking for the same date and time', () => {
    const [firstSlot] = fetchAPI(date);
    expect(submitAPI({ date: '2027-01-15', time: firstSlot })).toBe(true);
    expect(submitAPI({ date: '2027-01-15', time: firstSlot })).toBe(false);
  });

  test('rejects incomplete data', () => {
    expect(submitAPI(null)).toBe(false);
    expect(submitAPI({ date: '2027-01-15' })).toBe(false);
  });

  test('ignores corrupt data in localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not valid json');
    expect(getStoredBookings()).toEqual([]);
    expect(fetchAPI(date).length).toBeGreaterThan(0);
  });

  test('ignores malformed entries without crashing availability', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([null, 12, {}, { date: 'bad' }]));
    expect(getStoredBookings()).toEqual([]);
    expect(fetchAPI(date).length).toBeGreaterThan(0);
  });

  test('rejects invalid dates and slots that are not offered', () => {
    expect(fetchAPI(new Date('invalid'))).toEqual([]);
    expect(submitAPI({ date: '2027-02-30', time: '18:00' })).toBe(false);
    expect(submitAPI({ date: '2027-01-15', time: '03:00' })).toBe(false);
    expect(getStoredBookings()).toEqual([]);
  });

  test('does not report success when browser storage is unavailable', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage quota exceeded');
    });
    const [time] = fetchAPI(date);
    expect(submitAPI({ date: '2027-01-15', time })).toBe(false);
    expect(getStoredBookings()).toEqual([]);
  });

  test('handles browser storage read errors', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage is blocked');
    });
    expect(getStoredBookings()).toEqual([]);
    expect(fetchAPI(date).length).toBeGreaterThan(0);
  });
});
