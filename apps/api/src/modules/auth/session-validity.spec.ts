import { isTokenStale } from './session-validity';

describe('isTokenStale', () => {
  const changedAt = new Date('2026-01-01T00:00:10.500Z');
  const second = Math.floor(changedAt.getTime() / 1000);

  it('keeps every token while the password was never changed', () => {
    expect(isTokenStale(1, null)).toBe(false);
  });

  it('rejects tokens signed before the change', () => {
    expect(isTokenStale(second - 1, changedAt)).toBe(true);
    expect(isTokenStale(undefined, changedAt)).toBe(true);
  });

  it('accepts tokens signed from the same second on', () => {
    expect(isTokenStale(second, changedAt)).toBe(false);
    expect(isTokenStale(second + 60, changedAt)).toBe(false);
  });
});
