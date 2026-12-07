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
    const numMatch = text.match(/(\d+)\s+contribution/i);
    tooltipCounts.set(cellId, numMatch ? parseInt(numMatch[1], 10) : 0);
  }

  const days: ContributionDay[] = [];
  const tdRe = /<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRe.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="(\d+)"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    if (!dateMatch) continue;

    const date = dateMatch[1];
    const level = levelMatch ? parseInt(levelMatch[1], 10) : 0;
    const count =
      idMatch && tooltipCounts.has(idMatch[1])
        ? (tooltipCounts.get(idMatch[1]) ?? 0)
        : level === 0
          ? 0
          : level === 1
            ? 1
            : level === 2
              ? 3
              : level === 3
                ? 6
                : 10;

    days.push({ date, count, level });
  }

  const available = days.length > 0 || hasTotalHeader;
  days.sort((a, b) => a.date.localeCompare(b.date));

  if (totalContributions === 0 && days.length > 0) {
    totalContributions = days.reduce((sum, d) => sum + d.count, 0);
  }

  let longestStreak = 0;
  let running = 0;
  for (const day of days) {
    if (day.count > 0 || day.level > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  if (days.length > 0) {
    let idx = days.length - 1;
    if (days[idx].count === 0 && days[idx].level === 0 && idx > 0) {
      idx -= 1;
    }
    while (idx >= 0 && (days[idx].count > 0 || days[idx].level > 0)) {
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
    available,
    totalContributions,
    currentStreak,
    longestStreak,
    weeklyBars: weeklyBars.length === 52 ? weeklyBars : Array<number>(52).fill(0),
  };
}
