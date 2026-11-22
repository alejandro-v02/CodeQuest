import { rankWeeklyXpRows } from './ranking-rules';

describe('rankWeeklyXpRows', () => {
  it('gives equal XP equal ranks and skips ranks after ties', () => {
    const ranked = rankWeeklyXpRows([
      { userId: 'a', displayName: 'Ada', weeklyXp: '50' },
      { userId: 'b', displayName: 'Ben', weeklyXp: '50' },
      { userId: 'c', displayName: 'Cam', weeklyXp: '30' },
    ]);

    expect(ranked.map(({ userId, rank }) => [userId, rank])).toEqual([
      ['a', 1],
      ['b', 1],
      ['c', 3],
    ]);
  });
});
