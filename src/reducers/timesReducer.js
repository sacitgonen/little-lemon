import { fetchAPI } from '../api/bookingApi';
import { isSameDay, timeToMinutes } from '../utils/date';

export const UPDATE_TIMES = 'UPDATE_TIMES';

export function getAvailableTimes(date, now = new Date()) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return [];

  const times = fetchAPI(date);
  if (!isSameDay(date, now)) return times;

  const minutesNow = now.getHours() * 60 + now.getMinutes();
  return times.filter((time) => timeToMinutes(time) > minutesNow);
}

export function initializeTimes(date = new Date()) {
  return getAvailableTimes(date);
}

export function updateTimes(state, action) {
  switch (action.type) {
    case UPDATE_TIMES:
      return getAvailableTimes(action.date);
    default:
      return state;
  }
}
