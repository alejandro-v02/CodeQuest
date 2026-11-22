import { Component, computed, input } from '@angular/core';
import type { HeatmapDay } from '../../../../core/models/social.model';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

interface HeatmapCell {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const DAYS_BACK = 364;
const DAY_MS = 24 * 60 * 60 * 1000;

export function heatmapDateKeys(today: Date): string[] {
  const utcToday = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  return Array.from({ length: DAYS_BACK + 1 }, (_, index) =>
    new Date(utcToday - (DAYS_BACK - index) * DAY_MS)
      .toISOString()
      .slice(0, 10),
  );
}

@Component({
  selector: 'app-contribution-heatmap',
  templateUrl: './contribution-heatmap.component.html',
  styleUrls: ['./contribution-heatmap.component.scss'],
  imports: [TranslatePipe],
})
export class ContributionHeatmapComponent {
  readonly heatmapDays = input.required<HeatmapDay[]>();

  readonly cells = computed<HeatmapCell[]>(() => {
    const byDate = new Map(this.heatmapDays().map((d) => [d.date.slice(0, 10), d.count]));
    const maxCount = Math.max(1, ...this.heatmapDays().map((d) => d.count));

    const cells: HeatmapCell[] = [];
    for (const key of heatmapDateKeys(new Date())) {
      const count = byDate.get(key) ?? 0;
      cells.push({ date: key, count, level: this.levelFor(count, maxCount) });
    }
    return cells;
  });

  readonly weeks = computed<HeatmapCell[][]>(() => {
    const cells = this.cells();
    const weeks: HeatmapCell[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  });

  private levelFor(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
    if (count === 0) {
      return 0;
    }
    const ratio = count / maxCount;
    if (ratio <= 0.25) return 1;
    if (ratio <= 0.5) return 2;
    if (ratio <= 0.75) return 3;
    return 4;
  }
}
