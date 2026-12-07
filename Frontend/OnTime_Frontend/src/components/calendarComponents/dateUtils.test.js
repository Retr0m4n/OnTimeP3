import { getMonday, getWeekNumber, isSameDay } from './dateUtils';

describe('getMonday', () => {
  test('returns the Monday of the same week at midnight', () => {
    const saturday = new Date(2026, 10, 21, 15, 30); // Sat 21 Nov 2026
    expect(getMonday(saturday)).toEqual(new Date(2026, 10, 16));
  });

  test('treats Sunday as the last day of the week', () => {
    const sunday = new Date(2026, 10, 22); // Sun 22 Nov 2026
    expect(getMonday(sunday)).toEqual(new Date(2026, 10, 16));
  });
});

describe('getWeekNumber', () => {
  test('uses ISO 8601 week numbers', () => {
    expect(getWeekNumber(new Date(2026, 0, 1))).toBe(1); // Thu 1 Jan 2026
    expect(getWeekNumber(new Date(2026, 11, 7))).toBe(50);
    expect(getWeekNumber(new Date(2027, 0, 1))).toBe(53); // Fri 1 Jan 2027 belongs to 2026-W53
  });
});

describe('isSameDay', () => {
  test('ignores the time of day', () => {
    expect(isSameDay(new Date(2026, 0, 1, 8), new Date(2026, 0, 1, 23))).toBe(
      true,
    );
    expect(isSameDay(new Date(2026, 0, 1), new Date(2026, 0, 2))).toBe(false);
  });
});
