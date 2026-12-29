import { resolveCard, type GrooveSessionState } from './shareState';

function formatIcsDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

/**
 * Generates an RFC-5545 .ics calendar file for Groove's exact review cadence:
 * +3 days, +1 week, +1 month, and +3 months.
 */
export function buildRoadmapCalendarIcs(session: GrooveSessionState): string {
  const now = new Date();
  const stamp = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const topWords = session.topFive
    .map((s) => {
      const top = resolveCard(s.topId, session.customCards)?.word ?? s.topId;
      const subs = s.stackedIds.map((id) => resolveCard(id, session.customCards)?.word).filter(Boolean);
      return subs.length ? `${top} (+ ${subs.join(', ')})` : top;
    })
    .join(', ');

  const checkpoints = [
    {
      offsetDays: 3,
      summary: 'Career Roadmap Check-In (Day 3)',
      description: `Take 15 minutes to re-read your Career Roadmap, tweak anything that feels off, and pick one tiny experiment to run this week.\n\nTop 5 Drivers: ${topWords}\n\nWhy: ${session.whySentence || '(fill in on your roadmap)'}`,
    },
    {
      offsetDays: 7,
      summary: 'Career Roadmap Check-In (1 Week)',
      description: `Check on your first Now experiment. Who could you talk to or ask for feedback this week?\n\nTop 5 Drivers: ${topWords}`,
    },
    {
      offsetDays: 30,
      summary: 'Career Roadmap Review (1 Month)',
      description: `Review what moved your Needs Met drivers up this month and what to adjust next.\n\nTop 5 Drivers: ${topWords}`,
    },
    {
      offsetDays: 90,
      summary: 'Quarterly Career Conversation & Card Check-In',
      description: `Revisit your Top 5 drivers and schedule a 45-minute forward-looking career conversation with your manager or mentor.\n\nVisit https://meetgroove.com/cards\n\nPrevious Top 5: ${topWords}`,
    },
  ];

  const events = checkpoints.map((cp, i) => {
    const start = new Date(now.getTime() + cp.offsetDays * 86400000);
    const end = new Date(start.getTime() + 86400000);
    return [
      'BEGIN:VEVENT',
      `UID:groove-roadmap-${cp.offsetDays}d-${now.getTime()}-${i}@meetgroove.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${formatIcsDate(start)}`,
      `DTEND;VALUE=DATE:${formatIcsDate(end)}`,
      `SUMMARY:${escapeIcsText(cp.summary)}`,
      `DESCRIPTION:${escapeIcsText(cp.description)}`,
      'END:VEVENT',
    ].join('\r\n');
  });

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Groove//Career Clarity Roadmap//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildRoadmapMarkdown(session: GrooveSessionState): string {
  const lines: string[] = [];
  lines.push('# My Career Roadmap (Groove Career Clarity)');
  lines.push(`*Generated ${new Date().toLocaleDateString()} · meetgroove.com*`);
  lines.push('');
  lines.push('## 1. Why — My Top 5 Career Drivers');
  session.topFive.forEach((stack, idx) => {
    const top = resolveCard(stack.topId, session.customCards)?.word ?? stack.topId;
    const subs = stack.stackedIds.map((id) => resolveCard(id, session.customCards)?.word).filter(Boolean);
    const status = stack.metScore >= 68 ? 'Mostly Met' : stack.metScore >= 40 ? 'Mixed' : 'Needs Attention';
    const stackText = subs.length ? ` (stacked: ${subs.join(', ')})` : '';
    lines.push(`${idx + 1}. **${top}**${stackText} — *${status}*`);
  });
  lines.push('');
  if (session.whySentence.trim()) {
    lines.push(`> ${session.whySentence.trim()}`);
    lines.push('');
  }
  const circled = session.brainstormItems.filter((b) => b.circled);
  if (circled.length > 0) {
    lines.push('## 2. What — Ideal State Possibilities');
    circled.forEach((item) => lines.push(`- ${item.text}`));
    lines.push('');
  }
  if (session.experiments.length > 0) {
    lines.push('## 3. How — Career Experiments (Now / Next / Later)');
    lines.push('');
    lines.push('| Ideal State | Now (This Month) | Next (This Quarter) | Later (This Year) |');
    lines.push('| --- | --- | --- | --- |');
    session.experiments.forEach((exp) => {
      const clean = (s: string) => (s || '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
      lines.push(`| ${clean(exp.outcome)} | ${clean(exp.now)} | ${clean(exp.next)} | ${clean(exp.later)} |`);
    });
    lines.push('');
  }
  lines.push('---');
  lines.push('Next review cadence: 3 days · 1 week · 1 month · 3 months');
  return lines.join('\n');
}
