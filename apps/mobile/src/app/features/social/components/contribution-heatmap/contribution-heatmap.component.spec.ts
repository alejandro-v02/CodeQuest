import { describe, expect, it } from 'vitest';
import { heatmapDateKeys } from './contribution-heatmap.component';

describe('heatmapDateKeys', () => {
  it('uses UTC calendar days for the 365-day window', () => {
    const dates = heatmapDateKeys(new Date('2026-11-21T00:30:00+14:00'));

    expect(dates).toHaveLength(365);
    expect(dates[0]).toBe('2025-11-21');
    expect(dates.at(-1)).toBe('2026-11-20');
  });
});
