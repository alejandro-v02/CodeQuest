import type { RankingEntry } from './gamification.types';

interface WeeklyXpRow {
  userId: string;
  displayName: string;
  weeklyXp: string;
}

export function rankWeeklyXpRows(rows: readonly WeeklyXpRow[]): RankingEntry[] {
  let previousXp: number | null = null;
  let rank = 0;

  return rows.map((row, index) => {
    const weeklyXp = Number(row.weeklyXp);
    if (weeklyXp !== previousXp) {
      rank = index + 1;
      previousXp = weeklyXp;
    }
    return {
      userId: row.userId,
      displayName: row.displayName,
      weeklyXp,
      rank,
    };
  });
}
