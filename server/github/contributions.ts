interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface ParsedContributions {
  available: boolean;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeklyBars: number[];
}

const EMPTY_WEEKLY_BARS = (): number[] => Array<number>(52).fill(0);

function unavailableContributions(): ParsedContributions {
  return {
    available: false,
    totalContributions: 0,
    currentStreak: 0,
    longestStreak: 0,
    weeklyBars: EMPTY_WEEKLY_BARS(),
  };
}

/**
 * Parses GitHub's public `/users/:username/contributions` calendar HTML.
 *
 * Strictly requires exact per-day counts (via `<tool-tip for="...">` or `data-count="..."`)
 * for every active day (`data-level > 0`). If GitHub changes its markup so active days lack
 * exact counts, returns `{ available: false }` instead of guessing counts from color levels.
 */
export function parseGitHubContributionsHtml(html: string): ParsedContributions {
  let totalContributions = 0;
  let hasTotalHeader = false;
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  if (totalMatch) {
    totalContributions = parseInt(totalMatch[1].replace(/,/g, ''), 10) || 0;
    hasTotalHeader = true;
  }

  const tooltipCounts = new Map<string, number>();
  const tooltipRe = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let ttMatch: RegExpExecArray | null;
  while ((ttMatch = tooltipRe.exec(html)) !== null) {
    const cellId = ttMatch[1];
    const text = ttMatch[2].trim();
    const numMatch = text.match(/([\d,]+)\s+contribution/i);
    if (numMatch) {
      tooltipCounts.set(cellId, parseInt(numMatch[1].replace(/,/g, ''), 10) || 0);
    } else if (/no\s+contributions/i.test(text)) {
      tooltipCounts.set(cellId, 0);
    }
  }

  const days: ContributionDay[] = [];
  let missingExactActiveCount = false;

  const tdRe = /<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRe.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="(\d+)"/);
    const countAttrMatch = tag.match(/data-count="(\d+)"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    if (!dateMatch) continue;

    const date = dateMatch[1];
    const level = levelMatch ? parseInt(levelMatch[1], 10) : 0;

    let count: number | null = null;
    if (idMatch && tooltipCounts.has(idMatch[1])) {
      count = tooltipCounts.get(idMatch[1]) ?? 0;
    } else if (countAttrMatch) {
      count = parseInt(countAttrMatch[1], 10) || 0;
    } else if (level === 0) {
      // Level 0 deterministically represents zero contributions.
      count = 0;
    }

    if (count === null) {
      missingExactActiveCount = true;
      continue;
    }

    days.push({ date, count, level });
  }

  // Never publish approximate totals or weekly bars when active cells are missing exact counts.
  if (missingExactActiveCount) {
    return unavailableContributions();
  }

  const available = days.length > 0 || hasTotalHeader;
  if (!available) {
    return unavailableContributions();
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  if (!hasTotalHeader && days.length > 0) {
    totalContributions = days.reduce((sum, d) => sum + d.count, 0);
  }

  let longestStreak = 0;
  let running = 0;
  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  if (days.length > 0) {
    let idx = days.length - 1;
    // Allow today to still be 0 without breaking yesterday's active streak.
    if (days[idx].count === 0 && idx > 0) {
      idx -= 1;
    }
    while (idx >= 0 && days[idx].count > 0) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  const weeklyBars: number[] = [];
  if (days.length > 0) {
    const recentDays = days.slice(-364);
    const padCount = Math.max(0, 364 - recentDays.length);
    const padded: number[] = [
      ...Array<number>(padCount).fill(0),
      ...recentDays.map((d) => d.count),
    ];
    for (let w = 0; w < 52; w++) {
      let sum = 0;
      for (let d = 0; d < 7; d++) {
        sum += padded[w * 7 + d] || 0;
      }
      weeklyBars.push(sum);
    }
  }

  return {
    available: true,
    totalContributions,
    currentStreak,
    longestStreak,
    weeklyBars: weeklyBars.length === 52 ? weeklyBars : EMPTY_WEEKLY_BARS(),
  };
}
