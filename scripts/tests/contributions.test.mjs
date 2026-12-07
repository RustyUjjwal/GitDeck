import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseGitHubContributionsHtml } from '../../server/github/contributions.ts';

function buildCalendarHtml({ totalHeader, days }) {
  const cells = days
    .map(
      (d, i) =>
        `<td id="cell-${i}" data-date="${d.date}" data-level="${d.level}" class="ContributionCalendar-day"></td>`
    )
    .join('\n');
  const tooltips = days
    .filter((d) => typeof d.tooltipText === 'string')
    .map((d, i) => `<tool-tip for="cell-${i}">${d.tooltipText}</tool-tip>`)
    .join('\n');
  return `
    <div>
      <h2>${totalHeader}</h2>
      <table><tbody><tr>${cells}</tr></tbody></table>
      ${tooltips}
    </div>
  `;
}

describe('parseGitHubContributionsHtml', () => {
  it('parses tooltip counts, comma-formatted totals, streaks, and 52 weekly bars', () => {
    const html = buildCalendarHtml({
      totalHeader: '1,234 contributions in the last year',
      days: [
        { date: '2026-01-01', level: 1, tooltipText: '2 contributions on Jan 1.' },
        { date: '2026-01-02', level: 2, tooltipText: '5 contributions on Jan 2.' },
        { date: '2026-01-03', level: 0, tooltipText: 'No contributions on Jan 3.' },
        { date: '2026-01-04', level: 1, tooltipText: '1 contribution on Jan 4.' },
        { date: '2026-01-05', level: 3, tooltipText: '9 contributions on Jan 5.' },
        { date: '2026-01-06', level: 2, tooltipText: '4 contributions on Jan 6.' },
        // Today has 0 contributions yet — should preserve yesterday's active streak of 3
        { date: '2026-01-07', level: 0, tooltipText: 'No contributions on Jan 7.' },
      ],
    });

    const parsed = parseGitHubContributionsHtml(html);
    assert.equal(parsed.available, true);
    assert.equal(parsed.totalContributions, 1234);
    assert.equal(parsed.longestStreak, 3);
    assert.equal(parsed.currentStreak, 3);
    assert.equal(parsed.weeklyBars.length, 52);
    assert.equal(parsed.weeklyBars[51], 2 + 5 + 0 + 1 + 9 + 4 + 0);
  });

  it('distinguishes a genuine zero-activity calendar (available: true) from broken markup', () => {
    const zeroHtml = buildCalendarHtml({
      totalHeader: '0 contributions in the last year',
      days: [
        { date: '2026-01-01', level: 0, tooltipText: 'No contributions on Jan 1.' },
        { date: '2026-01-02', level: 0, tooltipText: 'No contributions on Jan 2.' },
      ],
    });

    const zeroParsed = parseGitHubContributionsHtml(zeroHtml);
    assert.equal(zeroParsed.available, true);
    assert.equal(zeroParsed.totalContributions, 0);
    assert.equal(zeroParsed.currentStreak, 0);
    assert.equal(zeroParsed.longestStreak, 0);
    assert.equal(zeroParsed.weeklyBars.length, 52);
    assert.ok(zeroParsed.weeklyBars.every((v) => v === 0));
  });

  it('marks contributions unavailable when GitHub HTML markup is unrecognizable or empty', () => {
    const broken = parseGitHubContributionsHtml('<html><body><p>Rate limited or redesign</p></body></html>');
    assert.equal(broken.available, false);
    assert.equal(broken.totalContributions, 0);
    assert.equal(broken.currentStreak, 0);
    assert.equal(broken.longestStreak, 0);
    assert.equal(broken.weeklyBars.length, 52);
    assert.ok(broken.weeklyBars.every((v) => v === 0));
  });

  it('marks contributions unavailable when active cells are missing exact tooltip counts (never guesses)', () => {
    const html = buildCalendarHtml({
      totalHeader: '120 contributions in the last year',
      days: [
        { date: '2026-01-01', level: 1 },
        { date: '2026-01-02', level: 4 },
      ],
    });

    const parsed = parseGitHubContributionsHtml(html);
    assert.equal(parsed.available, false);
    assert.equal(parsed.totalContributions, 0);
    assert.equal(parsed.longestStreak, 0);
    assert.equal(parsed.currentStreak, 0);
    assert.ok(parsed.weeklyBars.every((v) => v === 0));
  });

  it('supports explicit data-count attributes when tooltips are omitted', () => {
    const html = `
      <div>
        <h2>7 contributions in the last year</h2>
        <table><tbody><tr>
          <td data-date="2026-01-01" data-level="1" data-count="2" class="ContributionCalendar-day"></td>
          <td data-date="2026-01-02" data-level="2" data-count="5" class="ContributionCalendar-day"></td>
        </tr></tbody></table>
      </div>
    `;

    const parsed = parseGitHubContributionsHtml(html);
    assert.equal(parsed.available, true);
    assert.equal(parsed.totalContributions, 7);
    assert.equal(parsed.longestStreak, 2);
    assert.equal(parsed.currentStreak, 2);
    assert.equal(parsed.weeklyBars[51], 7);
  });
});
