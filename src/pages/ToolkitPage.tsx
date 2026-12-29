import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clipboard,
  Download,
  Eye,
  FileText,
  FlaskConical,
  HelpCircle,
  Lock,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  Scale,
  Sliders,
  Trash2,
} from 'lucide-react';
import type { RoutePath } from '../components/Navbar';
import type { ModalTopic } from '../components/InquiryModal';
import { CATEGORY_MAP } from '../data/deck';
import {
  getDriverProfile,
  SDT_LENS_META,
  TENSION_PAIRS,
  type SdtLens,
} from '../data/driverProfiles';
import {
  createDemoSession,
  getUnlockedTier,
  loadSession,
  resolveCard,
  type GrooveSessionState,
  type UnlockedTier,
} from '../lib/shareState';

type ToolkitTabId = 'field-guide' | 'week' | 'offer' | 'two-week' | 'prompts';

interface WeekTask {
  id: string;
  name: string;
  currentHours: number;
  targetHours: number;
  driverId: string; // Top 5 card id or 'none'
  permission: 'solo' | 'manager';
}

interface OfferState {
  optionALabel: string;
  optionBLabel: string;
  scoresA: Record<string, number>;
  scoresB: Record<string, number | null>;
  premortemCardId: string;
  premortemNote: string;
}

interface TwoWeekTestRecord {
  id: string;
  cardId: string;
  cardWord: string;
  currentScore: number;
  bigMove: string;
  smallTest: string;
  whenTrigger: string;
  thenAction: string;
  predictedScore: number;
  actualScore: number | null;
  day14Note: string;
  createdAt: string;
  dueDateIso: string;
}

const WEEK_STORAGE_KEY = 'groove_toolkit_week_v1';
const OFFER_STORAGE_KEY = 'groove_toolkit_offer_v1';
const TESTS_STORAGE_KEY = 'groove_toolkit_tests_v1';

const TABS: {
  id: ToolkitTabId;
  label: string;
  shortLabel: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'field-guide', label: 'Top-5 Field Guide', shortLabel: 'Field Guide', icon: BookOpen },
  { id: 'week', label: 'Redesign My Week', shortLabel: 'My Week', icon: Sliders },
  { id: 'offer', label: 'Offer & Role Scorecard', shortLabel: 'Scorecard', icon: Scale },
  { id: 'two-week', label: 'Two-Week Test', shortLabel: '14-Day Test', icon: FlaskConical },
  { id: 'prompts', label: 'AI Prompt Pack', shortLabel: 'AI Prompts', icon: FileText },
];

function getMetLabel(score: number): { label: string; tone: string; bar: string } {
  if (score >= 68) {
    return {
      label: 'Mostly Met',
      tone: 'bg-[#6CA13B]/15 text-[#2E5412] border-[#6CA13B]/30',
      bar: '#6CA13B',
    };
  }
  if (score >= 40) {
    return {
      label: 'Mixed',
      tone: 'bg-[#D8833B]/15 text-[#7A4212] border-[#D8833B]/30',
      bar: '#D8833B',
    };
  }
  return {
    label: 'Needs Attention',
    tone: 'bg-[#C94A3D]/15 text-[#7E2118] border-[#C94A3D]/30',
    bar: '#C94A3D',
  };
}

function buildDefaultWeekTasks(topFiveIds: string[]): WeekTask[] {
  const first = topFiveIds[0] ?? 'none';
  const second = topFiveIds[1] ?? first;
  const fourth = topFiveIds[3] ?? 'none';
  return [
    {
      id: 'wk-1',
      name: 'Status & sync meetings',
      currentHours: 6,
      targetHours: 4,
      driverId: 'none',
      permission: 'manager',
    },
    {
      id: 'wk-2',
      name: 'Deep project work',
      currentHours: 14,
      targetHours: 17,
      driverId: first,
      permission: 'solo',
    },
    {
      id: 'wk-3',
      name: 'Ad-hoc Slack & inbox',
      currentHours: 7,
      targetHours: 5,
      driverId: 'none',
      permission: 'solo',
    },
    {
      id: 'wk-4',
      name: '1:1s & mentoring',
      currentHours: 4,
      targetHours: 5,
      driverId: fourth,
      permission: 'solo',
    },
    {
      id: 'wk-5',
      name: 'Admin & reporting',
      currentHours: 5,
      targetHours: 3,
      driverId: 'none',
      permission: 'manager',
    },
    {
      id: 'wk-6',
      name: 'Strategy & planning',
      currentHours: 4,
      targetHours: 6,
      driverId: second,
      permission: 'manager',
    },
  ];
}

function buildDefaultOfferState(session: GrooveSessionState): OfferState {
  const scoresA: Record<string, number> = {};
  const scoresB: Record<string, number | null> = {};
  session.topFive.forEach((stack) => {
    // Seed Current Job from the user's Needs Met score (1-5), while keeping Option B strictly Unknown (null)
    const approx = Math.max(1, Math.min(5, Math.round((stack.metScore / 100) * 4 + 1)));
    scoresA[stack.topId] = approx;
    scoresB[stack.topId] = null;
  });
  return {
    optionALabel: 'Current Job',
    optionBLabel: 'New Offer / Internal Move',
    scoresA,
    scoresB,
    premortemCardId: session.topFive[0]?.topId ?? '',
    premortemNote: '',
  };
}

function formatIcsDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function downloadTwoWeekTestIcs(test: TwoWeekTestRecord): void {
  const now = new Date();
  const stamp = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const due = new Date(test.dueDateIso);
  const nextDay = new Date(due.getTime() + 86400000);

  const summary = `Groove Day-14 Check-In: ${test.cardWord}`;
  const descriptionLines = [
    `Time to score your 14-day test for ${test.cardWord}.`,
    '',
    `14-day test: ${test.smallTest}`,
    `If-Then plan: When ${test.whenTrigger}, I will ${test.thenAction}.`,
    `Starting Needs Met score: ${test.currentScore}/100`,
    `Your Day-14 prediction before starting: ${test.predictedScore}/100`,
    '',
    'Log your actual score at https://meetgroove.com/tools and compare it against your prediction.',
  ];

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Groove//Two-Week Test Reminder//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:groove-test-${test.id}@meetgroove.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${formatIcsDate(due)}`,
    `DTEND;VALUE=DATE:${formatIcsDate(nextDay)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join('\n'))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `groove-14-day-test-${test.cardId}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadTextFile(filename: string, content: string, mime = 'text/markdown;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getUnknownInterviewQuestion(cardId: string, cardWord: string): string {
  const specific: Record<string, string> = {
    autonomy:
      'Ask the hiring manager to walk through the last decision an IC on the team made without asking permission, and one decision they reversed.',
    stability:
      'Ask how many times the team’s top priorities changed over the past two quarters and why.',
    impact:
      'Ask what concrete metric or customer problem this role will own in the first 90 days, and who decides if it succeeded.',
    learning:
      'Ask who on the team you would learn the most from, and what hard problem they solved recently.',
    trust:
      'Ask a future peer (without the manager present) what happens on this team when someone misses a deadline or pushes back on leadership.',
    balance:
      'Ask two teammates what time they logged off yesterday and when they last took a full week offline.',
    compensation:
      'Ask for the full pay band, how raises and refreshes work after year one, and what specifically moves someone up a level.',
    flexibility:
      'Ask what happens if you need to step out for two hours on a Tuesday afternoon without burning PTO.',
    leadership:
      'Ask what tough trade-off the leadership team made recently and how they communicated it to staff.',
    structure:
      'Ask to see how work moves from idea to shipped on a typical week, including who signs off.',
  };
  if (specific[cardId]) return specific[cardId];
  return `Ask a future peer for one concrete example from the past month that shows how ${cardWord} works day to day on this team, rather than what is written on the careers page.`;
}

function buildGrooveExportText(
  session: GrooveSessionState,
  opts: {
    includeWhy: boolean;
    includePrivateNotes: boolean;
    includeWeekAndTests: boolean;
    weekTasks: WeekTask[];
    tests: TwoWeekTestRecord[];
  },
): string {
  const lines: string[] = [];
  lines.push('MY GROOVE CAREER CARD SORT');
  lines.push('Top 5 Career Drivers (ranked 1 to 5, with Needs Met out of 100):');

  session.topFive.forEach((stack, index) => {
    const card = resolveCard(stack.topId, session.customCards);
    const word = card?.word ?? stack.topId;
    const category = card ? CATEGORY_MAP[card.category].shortName : 'Custom';
    const subs = stack.stackedIds
      .map((id) => resolveCard(id, session.customCards)?.word)
      .filter(Boolean);
    const met = getMetLabel(stack.metScore).label;
    const subText = subs.length > 0 ? ` [stacked underneath: ${subs.join(', ')}]` : '';
    lines.push(`${index + 1}. ${word} (${category})${subText}: ${Math.round(stack.metScore)}/100 (${met})`);

    if (opts.includePrivateNotes) {
      const note = session.driverNotes[stack.topId];
      if (note?.meaning?.trim()) {
        lines.push(`   What it means to me: ${note.meaning.trim()}`);
      }
      if (note?.moveUp?.trim()) {
        lines.push(`   Idea to move it up: ${note.moveUp.trim()}`);
      }
    }
  });

  if (opts.includeWhy && session.whySentence.trim()) {
    lines.push('');
    lines.push(`My summary sentence: "${session.whySentence.trim()}"`);
  }

  if (opts.includeWeekAndTests) {
    const shifted = opts.weekTasks.filter((t) => t.targetHours !== t.currentHours);
    if (shifted.length > 0) {
      lines.push('');
      lines.push('Weekly shifts I am considering:');
      shifted.forEach((t) => {
        const diff = t.targetHours - t.currentHours;
        const sign = diff > 0 ? `+${diff}h` : `${diff}h`;
        const perm = t.permission === 'solo' ? 'can do without asking' : 'needs manager';
        lines.push(`- ${t.name}: ${t.currentHours}h to ${t.targetHours}h (${sign}, ${perm})`);
      });
    }
    if (opts.tests.length > 0) {
      lines.push('');
      lines.push('Active 14-day tests:');
      opts.tests.slice(0, 3).forEach((t) => {
        const actualPart =
          t.actualScore !== null ? ` | actual Day-14: ${t.actualScore}/100` : '';
        lines.push(
          `- ${t.cardWord}: ${t.smallTest} (predicted ${t.predictedScore}/100${actualPart})`,
        );
      });
    }
  }

  return lines.join('\n');
}

function buildRehearsePrompt(exportBlock: string): string {
  return [
    'Act as my career conversation sparring partner using Motivational Interviewing and Amy Edmondson’s psychological safety principles.',
    '',
    'Here is my Groove Career Cards export:',
    exportBlock,
    '',
    'How I want you to run this:',
    '1. First, ask me 3 short grounding questions: which single unmet card I want to bring up, what my manager cares most about this quarter, and what makes me nervous about raising this. Wait for my reply.',
    '2. Once I answer, role-play my busy, slightly skeptical manager (not a cheerleader). Push back realistically on timing, team fairness, or priorities so I can practice handling friction calmly.',
    '3. After 3 to 4 turns of role-play, step out of character and critique what I said. Rule: give zero compliments or praise unless you quote the exact sentence I wrote that earned it. Tell me plainly where I sounded vague, defensive, or overly apologetic.',
    '4. End with two concrete outputs: (a) the exact first two sentences I should say to open the 1:1, and (b) one clear If-Then plan ("When my manager says X, I will reply Y") for the pushback I am most worried about.',
  ].join('\n');
}

function buildStayCraftOfferPrompt(exportBlock: string): string {
  return [
    'Help me think clearly through a stay, job-craft, or switch-roles decision without validating whatever I already want to hear.',
    '',
    'Here is my Groove Career Cards export:',
    exportBlock,
    '',
    'Follow these rules in order:',
    '1. Do not give advice yet. Start by asking me 8 concrete, factual questions about my actual last work week (where my hours went, what drained me, what gave me energy, what my manager has or hasn’t tried, and what I actually know versus assume about the other option). Wait for my answers.',
    '2. Once I reply, first test what could change inside my current role using Wrzesniewski & Dutton’s Job Crafting approach (task mix, relationships, and scope). Separate fixes I can run myself from fixes that require my manager or a new company.',
    '3. Run a Gary Klein Premortem on BOTH options: assume it is 12 months from now and staying went badly, and separately assume taking the new option went badly. Name which of my Top 5 cards probably broke in each case.',
    '4. Argue forcefully for whichever option I seem to be leaning against.',
    '5. Explicitly split my Top 5 cards into two buckets: cards that higher pay or a new title can fix, and cards that money won’t fix.',
  ].join('\n');
}

function buildCoachSkillMarkdown(exportBlock: string): string {
  return [
    '# Groove Career Coach Instructions',
    '',
    'Drop this file into a Claude Project, Custom GPT, Codex workspace, or Gemini Gem so your AI uses your Groove Career Cards properly.',
    '',
    '## Core Rules',
    '',
    '- Never define a Groove card word for the user. Card words are intentionally blank so the user defines what "Autonomy", "Stability", or "Impact" means in their own life. Ask before assuming.',
    '- Weight unmet Top 5 cards first. Cards with lower Needs Met scores are usually where the highest frustration lives.',
    '- Keep feedback blunt, calm, and specific. Give zero compliments unless you quote the exact sentence from the user that earned it.',
    '- Never hype up a resignation or a new job offer. Treat unknown facts about a new role as unknown, not optimistic.',
    '- Prefer small, reversible 14-day tests over dramatic all-or-nothing moves whenever the user has not tested what can shift in place.',
    '- Write plainly in short paragraphs. Avoid corporate buzzwords, filler motivation, and neat wrap-up speeches.',
    '',
    '## Methods to Use',
    '',
    '1. **Motivational Interviewing**: Ask open questions about concrete events from the last two weeks before offering suggestions.',
    '2. **Job Crafting (Wrzesniewski & Dutton)**: Check what tasks, relationships, or calendar blocks can move inside the current job.',
    '3. **Gary Klein Premortem**: Before big commitments, imagine it is 12 months later and the choice failed; identify which Top 5 card broke.',
    '4. **If-Then Plans (Gollwitzer & Sheeran)**: Close conversations with one specific trigger and action ("When [moment], I will [action]").',
    '',
    '## My Current Groove Export',
    '',
    '```text',
    exportBlock,
    '```',
  ].join('\n');
}

export function ToolkitPage({
  onNavigate,
  onOpenModal,
}: {
  onNavigate: (path: RoutePath) => void;
  onOpenModal: (topic: ModalTopic) => void;
}) {
  const [savedSession] = useState<GrooveSessionState | null>(() => loadSession());
  const [tier] = useState<UnlockedTier>(() => getUnlockedTier());
  const [previewUnlocked, setPreviewUnlocked] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<ToolkitTabId>('field-guide');
  const [showAllTensions, setShowAllTensions] = useState(false);

  const hasCompletedSort = Boolean(savedSession && savedSession.topFive.length >= 5);
  const session: GrooveSessionState = useMemo(
    () => (hasCompletedSort && savedSession ? savedSession : createDemoSession()),
    [hasCompletedSort, savedSession],
  );

  const topFiveResolved = useMemo(
    () =>
      session.topFive.map((stack, index) => {
        const card = resolveCard(stack.topId, session.customCards);
        const word = card?.word ?? stack.topId;
        const category = card ? CATEGORY_MAP[card.category] : CATEGORY_MAP['job-nature'];
        const stackedCards = stack.stackedIds
          .map((id) => resolveCard(id, session.customCards))
          .filter((c): c is NonNullable<typeof c> => Boolean(c));
        const profile = getDriverProfile(stack.topId, word);
        const weight = 5 - index + stack.stackedIds.length;
        return {
          rank: index + 1,
          stack,
          word,
          category,
          stackedCards,
          profile,
          weight,
        };
      }),
    [session],
  );

  const topFiveIds = useMemo(() => topFiveResolved.map((item) => item.stack.topId), [topFiveResolved]);

  // SDT Distribution across Top 5
  const sdtDistribution = useMemo(() => {
    const counts: Record<SdtLens, number> = {
      autonomy: 0,
      competence: 0,
      relatedness: 0,
    };
    topFiveResolved.forEach((item) => {
      counts[item.profile.sdtLens] += 1;
    });
    return counts;
  }, [topFiveResolved]);

  // Matching Tension Pairs in Top 5
  const matchedTensions = useMemo(() => {
    const idSet = new Set(topFiveIds);
    return TENSION_PAIRS.filter(
      (pair) => idSet.has(pair.cardIds[0]) && idSet.has(pair.cardIds[1]),
    );
  }, [topFiveIds]);

  // Tab 2: Redesign My Week state
  const [weekTasks, setWeekTasks] = useState<WeekTask[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(WEEK_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as WeekTask[];
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // fallback to defaults
      }
    }
    return buildDefaultWeekTasks(topFiveIds);
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(WEEK_STORAGE_KEY, JSON.stringify(weekTasks));
    } catch {
      // ignore storage errors
    }
  }, [weekTasks]);

  const weekSummary = useMemo(() => {
    const topSet = new Set(topFiveIds);
    let currentTotal = 0;
    let targetTotal = 0;
    let currentFed = 0;
    let targetFed = 0;
    let soloChanges = 0;
    let managerChanges = 0;

    weekTasks.forEach((t) => {
      currentTotal += t.currentHours;
      targetTotal += t.targetHours;
      if (topSet.has(t.driverId)) {
        currentFed += t.currentHours;
        targetFed += t.targetHours;
      }
      if (t.targetHours !== t.currentHours) {
        if (t.permission === 'solo') soloChanges += 1;
        else managerChanges += 1;
      }
    });

    return {
      currentTotal,
      targetTotal,
      delta: targetTotal - currentTotal,
      currentFed,
      targetFed,
      soloChanges,
      managerChanges,
    };
  }, [weekTasks, topFiveIds]);

  // Tab 3: Offer & Role Scorecard state
  const [offerState, setOfferState] = useState<OfferState>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(OFFER_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<OfferState>;
          const defaults = buildDefaultOfferState(session);
          return {
            ...defaults,
            ...parsed,
            scoresA: { ...defaults.scoresA, ...(parsed.scoresA ?? {}) },
            scoresB: { ...defaults.scoresB, ...(parsed.scoresB ?? {}) },
          };
        }
      } catch {
        // fallback
      }
    }
    return buildDefaultOfferState(session);
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(OFFER_STORAGE_KEY, JSON.stringify(offerState));
    } catch {
      // ignore
    }
  }, [offerState]);

  const offerMetrics = useMemo(() => {
    let totalWeightA = 0;
    let earnedA = 0;
    let totalWeightB = 0;
    let earnedB = 0;
    const unknownCards: { id: string; word: string; weight: number }[] = [];

    topFiveResolved.forEach((item) => {
      const aVal = offerState.scoresA[item.stack.topId];
      if (typeof aVal === 'number' && aVal >= 1 && aVal <= 5) {
        earnedA += aVal * item.weight;
        totalWeightA += 5 * item.weight;
      }
      const bVal = offerState.scoresB[item.stack.topId];
      if (typeof bVal === 'number' && bVal >= 1 && bVal <= 5) {
        earnedB += bVal * item.weight;
        totalWeightB += 5 * item.weight;
      } else {
        unknownCards.push({ id: item.stack.topId, word: item.word, weight: item.weight });
      }
    });

    const pctA = totalWeightA > 0 ? Math.round((earnedA / totalWeightA) * 100) : null;
    const pctB = totalWeightB > 0 ? Math.round((earnedB / totalWeightB) * 100) : null;
    return {
      pctA,
      pctB,
      knownBCount: topFiveResolved.length - unknownCards.length,
      unknownCards,
    };
  }, [topFiveResolved, offerState]);

  // Tab 4: Two-Week Test state
  const lowestCard = useMemo(() => {
    return [...topFiveResolved].sort((a, b) => a.stack.metScore - b.stack.metScore)[0];
  }, [topFiveResolved]);

  const [selectedTestCardId, setSelectedTestCardId] = useState<string>(
    () => lowestCard?.stack.topId ?? topFiveIds[0] ?? '',
  );
  const [bigMoveInput, setBigMoveInput] = useState('');
  const [smallTestInput, setSmallTestInput] = useState('');
  const [whenTriggerInput, setWhenTriggerInput] = useState('');
  const [thenActionInput, setThenActionInput] = useState('');
  const [predictedScoreInput, setPredictedScoreInput] = useState<number>(() =>
    Math.min(90, Math.round((lowestCard?.stack.metScore ?? 40) + 20)),
  );
  const [testError, setTestError] = useState('');

  const [tests, setTests] = useState<TwoWeekTestRecord[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(TESTS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as TwoWeekTestRecord[];
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return [];
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(TESTS_STORAGE_KEY, JSON.stringify(tests));
    } catch {
      // ignore
    }
  }, [tests]);

  const [loggingTestId, setLoggingTestId] = useState<string | null>(null);
  const [actualScoreDraft, setActualScoreDraft] = useState<number>(50);
  const [day14NoteDraft, setDay14NoteDraft] = useState<string>('');

  // Tab 5: AI Prompt Pack state
  const [includeWhy, setIncludeWhy] = useState(true);
  const [includePrivateNotes, setIncludePrivateNotes] = useState(false);
  const [includeWeekAndTests, setIncludeWeekAndTests] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const exportBlock = useMemo(
    () =>
      buildGrooveExportText(session, {
        includeWhy,
        includePrivateNotes,
        includeWeekAndTests,
        weekTasks,
        tests,
      }),
    [session, includeWhy, includePrivateNotes, includeWeekAndTests, weekTasks, tests],
  );

  const rehearsePrompt = useMemo(() => buildRehearsePrompt(exportBlock), [exportBlock]);
  const stayCraftPrompt = useMemo(() => buildStayCraftOfferPrompt(exportBlock), [exportBlock]);

  const hasFullAccess = tier !== 'free' || previewUnlocked;
  const isTabLocked = !hasFullAccess && activeTab !== 'field-guide';

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2200);
    } catch {
      // fallback copy via textarea
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2200);
    }
  };

  const handleJumpToTest = (cardId: string, currentScore: number, suggestion: string) => {
    setSelectedTestCardId(cardId);
    setSmallTestInput(suggestion);
    setPredictedScoreInput(Math.min(95, Math.round(currentScore + 20)));
    setActiveTab('two-week');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveTest = () => {
    const selectedItem =
      topFiveResolved.find((i) => i.stack.topId === selectedTestCardId) ?? topFiveResolved[0];
    if (!selectedItem) return;

    if (!smallTestInput.trim() || !whenTriggerInput.trim() || !thenActionInput.trim()) {
      setTestError('Fill in your 14-day test and your When / I will plan before saving.');
      return;
    }

    const now = new Date();
    const due = new Date(now.getTime() + 14 * 86400000);
    const nextRecord: TwoWeekTestRecord = {
      id: `test-${Date.now()}`,
      cardId: selectedItem.stack.topId,
      cardWord: selectedItem.word,
      currentScore: Math.round(selectedItem.stack.metScore),
      bigMove: bigMoveInput.trim() || 'Making a larger job change',
      smallTest: smallTestInput.trim(),
      whenTrigger: whenTriggerInput.trim(),
      thenAction: thenActionInput.trim(),
      predictedScore: predictedScoreInput,
      actualScore: null,
      day14Note: '',
      createdAt: now.toISOString(),
      dueDateIso: due.toISOString(),
    };

    setTests((prev) => [nextRecord, ...prev]);
    setBigMoveInput('');
    setSmallTestInput('');
    setWhenTriggerInput('');
    setThenActionInput('');
    setTestError('');
  };

  const selectedTestItem =
    topFiveResolved.find((i) => i.stack.topId === selectedTestCardId) ?? topFiveResolved[0];

  const updateWeekTask = (id: string, patch: Partial<WeekTask>) => {
    setWeekTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const addWeekTask = () => {
    setWeekTasks((prev) => [
      ...prev,
      {
        id: `wk-${Date.now()}`,
        name: 'New recurring block',
        currentHours: 2,
        targetHours: 2,
        driverId: 'none',
        permission: 'solo',
      },
    ]);
  };

  const removeWeekTask = (id: string) => {
    setWeekTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const hasPrivateNotesInSession = useMemo(
    () =>
      Object.values(session.driverNotes).some(
        (n) => Boolean(n?.meaning?.trim()) || Boolean(n?.moveUp?.trim()),
      ),
    [session.driverNotes],
  );

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#0A1D31] font-sans">
      {/* Top editorial header */}
      <div className="border-b border-[#0A1D31]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4E6073]">
                Groove Workspace / Turn Cards Into Action
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A1D31] sm:text-4xl">
                Career Clarity Toolkit
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4E6073] sm:text-base">
                Your Top 5 cards are only useful if they change next week’s calendar, your next 1:1,
                or how you judge a new offer. Everything here saves locally in your browser.
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/cards')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1D31]/20 bg-[#FAF9F7] px-4 py-2 text-xs font-medium text-[#0A1D31] transition-colors hover:bg-[#F3F1EC] cursor-pointer"
              >
                {hasCompletedSort ? 'Edit my card sort' : 'Start card sort'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Combined compact status strip (example sort + preview toggle) */}
          {(!hasCompletedSort || tier === 'free') && (
            <div className="no-print mt-5 flex flex-col gap-3 rounded-xl border border-[#0A1D31]/10 bg-[#F3F1EC]/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4E6073] sm:text-sm">
                {!hasCompletedSort && (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B86419]" />
                )}
                <div>
                  {!hasCompletedSort && (
                    <span className="font-semibold text-[#0A1D31]">
                      Showing an example Top 5 until you sort your own cards.{' '}
                    </span>
                  )}
                  {tier === 'free' ? (
                    <span>
                      Included with{' '}
                      <strong className="font-medium text-[#0A1D31]">Full Digital ($29)</strong> or{' '}
                      <strong className="font-medium text-[#0A1D31]">
                        Physical Deck + Full Digital ($49)
                      </strong>
                      . All five tools are open below in preview mode.
                    </span>
                  ) : (
                    <span>
                      You can try every tool below now, or finish your 50-card sort in about 15
                      minutes.
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {tier === 'free' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setPreviewUnlocked((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1D31]/18 bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0A1D31] hover:bg-[#FAF9F7] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#4E6073]" />
                      Preview: {previewUnlocked ? 'On' : 'Off'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('toolkit')}
                      className="rounded-full bg-[#F08D27] px-3.5 py-1.5 text-xs font-semibold text-[#0A1D31] hover:bg-[#e17d17] transition-colors cursor-pointer"
                    >
                      Full Digital ($29)
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('physical-deck')}
                      className="rounded-full border border-[#0A1D31]/20 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#0A1D31] hover:bg-[#FAF9F7] transition-colors cursor-pointer"
                    >
                      Physical + Digital ($49)
                    </button>
                  </>
                )}
                {!hasCompletedSort && tier !== 'free' && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/cards')}
                    className="rounded-full bg-[#F08D27] px-4 py-1.5 text-xs font-semibold text-[#0A1D31] hover:bg-[#e17d17] transition-colors cursor-pointer"
                  >
                    Go to Career Cards
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 5-Tab Bar */}
          <nav
            className="no-print mt-7 -mb-8 flex gap-1 overflow-x-auto sm:-mb-10 sm:gap-2"
            aria-label="Toolkit sections"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const locked = !hasFullAccess && tab.id !== 'field-guide';
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-3 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#F08D27] text-[#0A1D31]'
                      : 'border-transparent text-[#4E6073] hover:border-[#0A1D31]/20 hover:text-[#0A1D31]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  {locked && <Lock className="h-3 w-3 text-[#4E6073]" />}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {isTabLocked ? (
          <div className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-8 text-center">
            <Lock className="mx-auto h-8 w-8 text-[#4E6073]" />
            <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
              Included in the Full Digital Toolkit ($29)
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4E6073]">
              Full Digital ($29 one-time) gives you all 50 cards plus write-ins, Top 5 stacking,
              the Needs Met map, the Live 2-Person Table, guides, and all five interactive tools in
              this workspace. Or grab the Physical Deck + Full Digital ($49, shipped in the US).
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('toolkit')}
                className="rounded-full bg-[#F08D27] px-5 py-2.5 text-sm font-semibold text-[#0A1D31] hover:bg-[#e17d17] cursor-pointer"
              >
                Get Full Digital ($29)
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('physical-deck')}
                className="rounded-full border border-[#0A1D31]/20 bg-[#FAF9F7] px-5 py-2.5 text-sm font-medium text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
              >
                Physical Deck + Digital ($49)
              </button>
              <button
                type="button"
                onClick={() => setPreviewUnlocked(true)}
                className="rounded-full px-4 py-2.5 text-sm font-medium text-[#4E6073] underline underline-offset-4 hover:text-[#0A1D31] cursor-pointer"
              >
                Turn preview back on
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ============================================================ */}
            {/* TAB 1: TOP-5 FIELD GUIDE                                     */}
            {/* ============================================================ */}
            {activeTab === 'field-guide' && (
              <div className="print-sheet space-y-8">
                {/* Summary Strip */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                        {hasCompletedSort ? 'Your Sorted Top 5' : 'Example Top 5'}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                        Top-5 Field Guide
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm text-[#4E6073]">
                        Practical field notes for each of your top five cards: what work feels like
                        when that card is fed, early warning signs when it is starved, one concrete
                        1:1 ask, and a small 14-day test.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="no-print inline-flex shrink-0 items-center gap-2 rounded-full border border-[#0A1D31]/18 bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      Print / Save PDF
                    </button>
                  </div>

                  {/* Quick Top 5 overview chips */}
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-5">
                    {topFiveResolved.map((item) => {
                      const met = getMetLabel(item.stack.metScore);
                      return (
                        <div
                          key={item.stack.topId}
                          className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-3"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-mono text-[11px] text-[#4E6073] tabular-nums">
                              #{item.rank}
                            </span>
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: item.category.accent }}
                              title={item.category.name}
                            />
                          </div>
                          <div className="mt-1 font-display text-sm font-bold text-[#0A1D31]">
                            {item.word}
                          </div>
                          {item.stackedCards.length > 0 && (
                            <div className="mt-0.5 text-[11px] text-[#4E6073] truncate">
                              + {item.stackedCards.map((c) => c.word).join(', ')}
                            </div>
                          )}
                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#0A1D31]/10">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${Math.round(item.stack.metScore)}%`,
                                  backgroundColor: met.bar,
                                }}
                              />
                            </div>
                            <span className="font-mono text-[11px] text-[#0A1D31] tabular-nums">
                              {Math.round(item.stack.metScore)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {session.whySentence.trim() && (
                    <blockquote className="mt-5 rounded-xl border-l-2 border-[#F08D27] bg-[#F3F1EC]/70 px-4 py-3 text-sm italic text-[#0A1D31]">
                      “{session.whySentence.trim()}”
                    </blockquote>
                  )}
                </section>

                {/* Self-Determination Theory Distribution */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                      Three basic work needs (Self-Determination Theory)
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4E6073]">
                      Deci &amp; Ryan; Van den Broeck et al., 2010
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#4E6073]">
                    This mapping is Groove’s own way of grouping the cards, not a clinical score. It
                    helps spot whether your Top 5 lean heavily toward choice, mastery, or the people
                    around you.
                  </p>

                  {/* Segmented Bar */}
                  <div className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-[#F3F1EC]">
                    {(['autonomy', 'competence', 'relatedness'] as SdtLens[]).map((lens) => {
                      const count = sdtDistribution[lens];
                      if (count === 0) return null;
                      const pct = (count / Math.max(1, topFiveResolved.length)) * 100;
                      return (
                        <div
                          key={lens}
                          style={{
                            width: `${pct}%`,
                            backgroundColor: SDT_LENS_META[lens].color,
                          }}
                          title={`${SDT_LENS_META[lens].label}: ${count} of ${topFiveResolved.length}`}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {(['autonomy', 'competence', 'relatedness'] as SdtLens[]).map((lens) => {
                      const meta = SDT_LENS_META[lens];
                      const count = sdtDistribution[lens];
                      const cardsInLens = topFiveResolved
                        .filter((i) => i.profile.sdtLens === lens)
                        .map((i) => i.word);
                      return (
                        <div
                          key={lens}
                          className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: meta.color }}
                              />
                              <span className="font-display text-sm font-bold text-[#0A1D31]">
                                {meta.label}
                              </span>
                            </div>
                            <span className="font-mono text-xs font-semibold text-[#0A1D31] tabular-nums">
                              {count} / {topFiveResolved.length}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#4E6073]">
                            {meta.shortNote}
                          </p>
                          <p className="mt-2 font-mono text-[11px] text-[#0A1D31]">
                            {cardsInLens.length > 0 ? cardsInLens.join(', ') : 'None in Top 5'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Detected Tension Pairs */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                        Built-In Push &amp; Pull
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                        {matchedTensions.length > 0
                          ? `Tension pairs spotted in your Top 5 (${matchedTensions.length})`
                          : 'No common tension pairs in your Top 5'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAllTensions((v) => !v)}
                      className="no-print self-start rounded-full border border-[#0A1D31]/15 bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-medium text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                    >
                      {showAllTensions
                        ? 'Show only my matches'
                        : `Browse all ${TENSION_PAIRS.length} common pairs`}
                    </button>
                  </div>

                  {matchedTensions.length === 0 && !showAllTensions && (
                    <p className="mt-3 text-sm text-[#4E6073]">
                      None of the 12 common push-pull pairs showed up in your top five primary
                      cards. That usually means your top drivers pull in a similar direction, though
                      it is still worth checking whether a stacked sub-card creates quiet friction.
                    </p>
                  )}

                  {(matchedTensions.length > 0 || showAllTensions) && (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {(showAllTensions ? TENSION_PAIRS : matchedTensions).map((pair) => {
                        const isMatch = matchedTensions.some((m) => m.id === pair.id);
                        return (
                          <div
                            key={pair.id}
                            className={`rounded-xl border p-4 ${
                              isMatch
                                ? 'border-[#D8833B]/40 bg-[#FAF9F7]'
                                : 'border-[#0A1D31]/10 bg-[#FFFFFF]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-display text-base font-bold text-[#0A1D31]">
                                {pair.title}
                              </h4>
                              {isMatch && (
                                <span className="rounded-full bg-[#D8833B]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#874811]">
                                  In your Top 5
                                </span>
                              )}
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-[#4E6073]">
                              {pair.friction}
                            </p>
                            <div className="mt-3 rounded-lg bg-[#F3F1EC]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#0A1D31]">
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[#4E6073] block mb-0.5">
                                Question to ask yourself
                              </span>
                              {pair.question}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Detailed Card-by-Card Profiles */}
                <section className="space-y-4">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    Card-by-card field notes
                  </h3>
                  {topFiveResolved.map((item) => {
                    const met = getMetLabel(item.stack.metScore);
                    const lensMeta = SDT_LENS_META[item.profile.sdtLens];
                    const ownNote = session.driverNotes[item.stack.topId];
                    return (
                      <article
                        key={item.stack.topId}
                        className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-5 sm:p-6"
                        style={{ borderLeftWidth: '4px', borderLeftColor: item.category.accent }}
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-semibold text-[#4E6073] tabular-nums">
                                #{item.rank}
                              </span>
                              <h4 className="font-display text-xl font-bold text-[#0A1D31]">
                                {item.word}
                              </h4>
                              <span
                                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                                style={{
                                  backgroundColor: item.category.accentSoft,
                                  color: '#0A1D31',
                                }}
                              >
                                {item.category.shortName}
                              </span>
                              <span
                                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                                style={{
                                  backgroundColor: lensMeta.tint,
                                  color: '#0A1D31',
                                }}
                              >
                                {lensMeta.label}
                              </span>
                            </div>

                            {item.stackedCards.length > 0 && (
                              <p className="mt-1.5 text-xs text-[#4E6073]">
                                Stacked underneath:{' '}
                                <span className="font-medium text-[#0A1D31]">
                                  {item.stackedCards.map((c) => c.word).join(', ')}
                                </span>
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium tabular-nums ${met.tone}`}
                            >
                              Needs Met: {Math.round(item.stack.metScore)}/100 ({met.label})
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleJumpToTest(
                                  item.stack.topId,
                                  item.stack.metScore,
                                  item.profile.twoWeekExperiment,
                                )
                              }
                              className="no-print inline-flex items-center gap-1 rounded-full border border-[#0A1D31]/18 bg-[#FAF9F7] px-3 py-1 text-xs font-medium text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                            >
                              Try 14-day test
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {(ownNote?.meaning?.trim() || ownNote?.moveUp?.trim()) && (
                          <div className="mt-4 rounded-xl border border-[#0A1D31]/10 bg-[#F3F1EC]/65 px-4 py-3 text-xs leading-relaxed text-[#0A1D31]">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#4E6073] block mb-1">
                              Your own notes from the sort
                            </span>
                            {ownNote?.meaning?.trim() && (
                              <p>
                                <span className="font-semibold">What it means:</span>{' '}
                                {ownNote.meaning.trim()}
                              </p>
                            )}
                            {ownNote?.moveUp?.trim() && (
                              <p className="mt-1">
                                <span className="font-semibold">How to move it up:</span>{' '}
                                {ownNote.moveUp.trim()}
                              </p>
                            )}
                          </div>
                        )}

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E5412]">
                              When it’s fed
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#0A1D31]">
                              {item.profile.whenFed}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A291F]">
                              When it’s starved
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#0A1D31]">
                              {item.profile.whenStarved}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#0A1D31]/10 bg-[#F3F1EC]/65 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                              One ask to test in a 1:1
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#0A1D31]">
                              “{item.profile.managerAsk}”
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#0A1D31]/10 bg-[#F3F1EC]/65 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                              Small 14-day test
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#0A1D31]">
                              {item.profile.twoWeekExperiment}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </section>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 2: REDESIGN MY WEEK (JOB CRAFTING)                       */}
            {/* ============================================================ */}
            {activeTab === 'week' && (
              <div className="space-y-6">
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                        Job Crafting (Wrzesniewski &amp; Dutton, 2001)
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                        Redesign My Week
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E6073]">
                        Before waiting on a new title or switching companies, map where your hours
                        go in a typical week. Tag which Top 5 card each block feeds, then trim low
                        value hours before adding new ones so the trade-offs stay visible.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWeekTasks(buildDefaultWeekTasks(topFiveIds))}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#0A1D31]/18 bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-medium text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset sample week
                    </button>
                  </div>

                  {/* Live Totals Dashboard */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-4">
                    <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                        Current Week
                      </p>
                      <p className="mt-1 font-mono text-2xl font-semibold text-[#0A1D31] tabular-nums">
                        {weekSummary.currentTotal}h
                      </p>
                    </div>
                    <div
                      className={`rounded-xl border p-4 ${
                        weekSummary.delta > 0
                          ? 'border-[#C94A3D]/40 bg-[#C94A3D]/10'
                          : weekSummary.delta < 0
                            ? 'border-[#6CA13B]/40 bg-[#6CA13B]/10'
                            : 'border-[#0A1D31]/10 bg-[#FAF9F7]'
                      }`}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                        Next Week Target
                      </p>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-mono text-2xl font-semibold text-[#0A1D31] tabular-nums">
                          {weekSummary.targetTotal}h
                        </span>
                        <span className="font-mono text-xs font-medium text-[#4E6073] tabular-nums">
                          {weekSummary.delta === 0
                            ? 'balanced'
                            : weekSummary.delta > 0
                              ? `+${weekSummary.delta}h over`
                              : `${weekSummary.delta}h lighter`}
                        </span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                        Feeding Top 5
                      </p>
                      <p className="mt-1 font-mono text-2xl font-semibold text-[#0A1D31] tabular-nums">
                        {weekSummary.currentFed}h{' '}
                        <span className="text-base font-normal text-[#4E6073]">to</span>{' '}
                        {weekSummary.targetFed}h
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                        Planned Shifts
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#0A1D31] tabular-nums">
                        {weekSummary.soloChanges} solo, {weekSummary.managerChanges} manager
                      </p>
                      <p className="mt-0.5 text-xs text-[#4E6073]">Saved automatically</p>
                    </div>
                  </div>

                  {weekSummary.delta > 0 && (
                    <div className="mt-4 rounded-xl border border-[#C94A3D]/30 bg-[#C94A3D]/8 px-4 py-3 text-xs text-[#7E2118]">
                      Your target week is <strong className="tabular-nums">{weekSummary.delta}h heavier</strong> than
                      your current week. To keep from adding unpaid overtime, trim{' '}
                      <strong className="tabular-nums">{weekSummary.delta}h</strong> from a block that feeds
                      nothing.
                    </div>
                  )}

                  {/* Editable Tasks */}
                  <div className="mt-6 space-y-3">
                    {weekTasks.map((task) => {
                      const diff = task.targetHours - task.currentHours;
                      const isTopFiveDriver = topFiveIds.includes(task.driverId);
                      return (
                        <div
                          key={task.id}
                          className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4"
                        >
                          <div className="grid gap-3 lg:grid-cols-12 lg:items-center">
                            {/* Name */}
                            <div className="lg:col-span-4">
                              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1">
                                Weekly block
                              </label>
                              <input
                                type="text"
                                value={task.name}
                                onChange={(e) => updateWeekTask(task.id, { name: e.target.value })}
                                className="w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-3 py-2 text-sm font-medium text-[#0A1D31] focus:border-[#F08D27] focus:outline-none"
                              />
                            </div>

                            {/* Driver tag */}
                            <div className="lg:col-span-3">
                              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1">
                                Feeds which Top 5 card?
                              </label>
                              <select
                                value={isTopFiveDriver ? task.driverId : 'none'}
                                onChange={(e) =>
                                  updateWeekTask(task.id, { driverId: e.target.value })
                                }
                                className="w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-2.5 py-2 text-sm text-[#0A1D31] focus:border-[#F08D27] focus:outline-none"
                              >
                                <option value="none">Feeds nothing</option>
                                {topFiveResolved.map((item) => (
                                  <option key={item.stack.topId} value={item.stack.topId}>
                                    #{item.rank} {item.word}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Current vs Target hours */}
                            <div className="grid grid-cols-2 gap-2 lg:col-span-3">
                              <div>
                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1">
                                  Current
                                </span>
                                <div className="flex items-center justify-between rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-1.5 py-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateWeekTask(task.id, {
                                        currentHours: Math.max(0, task.currentHours - 1),
                                      })
                                    }
                                    aria-label={`Decrease current hours for ${task.name}`}
                                    className="rounded p-1 text-[#4E6073] hover:bg-[#F3F1EC] hover:text-[#0A1D31] cursor-pointer"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="font-mono text-sm font-semibold text-[#0A1D31] tabular-nums">
                                    {task.currentHours}h
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateWeekTask(task.id, {
                                        currentHours: Math.min(40, task.currentHours + 1),
                                      })
                                    }
                                    aria-label={`Increase current hours for ${task.name}`}
                                    className="rounded p-1 text-[#4E6073] hover:bg-[#F3F1EC] hover:text-[#0A1D31] cursor-pointer"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div>
                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1">
                                  Next Week{' '}
                                  {diff !== 0 && (
                                    <span
                                      className={
                                        diff > 0 ? 'text-[#2E5412]' : 'text-[#8A291F]'
                                      }
                                    >
                                      ({diff > 0 ? `+${diff}` : diff})
                                    </span>
                                  )}
                                </span>
                                <div className="flex items-center justify-between rounded-lg border border-[#0A1D31]/25 bg-white px-1.5 py-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateWeekTask(task.id, {
                                        targetHours: Math.max(0, task.targetHours - 1),
                                      })
                                    }
                                    aria-label={`Decrease target hours for ${task.name}`}
                                    className="rounded p-1 text-[#4E6073] hover:bg-[#F3F1EC] hover:text-[#0A1D31] cursor-pointer"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="font-mono text-sm font-semibold text-[#0A1D31] tabular-nums">
                                    {task.targetHours}h
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateWeekTask(task.id, {
                                        targetHours: Math.min(40, task.targetHours + 1),
                                      })
                                    }
                                    aria-label={`Increase target hours for ${task.name}`}
                                    className="rounded p-1 text-[#4E6073] hover:bg-[#F3F1EC] hover:text-[#0A1D31] cursor-pointer"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Permission toggle + remove */}
                            <div className="flex items-end justify-between gap-2 lg:col-span-2">
                              <div className="flex-1">
                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1">
                                  Who decides?
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateWeekTask(task.id, {
                                      permission: task.permission === 'solo' ? 'manager' : 'solo',
                                    })
                                  }
                                  className={`w-full rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                                    task.permission === 'solo'
                                      ? 'border-[#6CA13B]/35 bg-[#6CA13B]/12 text-[#2E5412]'
                                      : 'border-[#2B6CA3]/35 bg-[#2B6CA3]/12 text-[#1A4971]'
                                  }`}
                                >
                                  {task.permission === 'solo'
                                    ? 'Can do without asking'
                                    : 'Needs my manager'}
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeWeekTask(task.id)}
                                aria-label={`Remove ${task.name}`}
                                className="rounded-lg p-2 text-[#4E6073] hover:bg-[#F3F1EC] hover:text-[#8A291F] cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={addWeekTask}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#0A1D31]/20 bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add weekly task
                  </button>
                </section>

                {/* Actionable Two-Column Shift Summary */}
                <section className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E5412]">
                      Start Monday without asking
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-[#0A1D31]">
                      {weekTasks
                        .filter((t) => t.permission === 'solo' && t.targetHours !== t.currentHours)
                        .map((t) => {
                          const diff = t.targetHours - t.currentHours;
                          return (
                            <li
                              key={t.id}
                              className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF9F7] px-3 py-2"
                            >
                              <span>{t.name}</span>
                              <span className="font-mono text-xs font-semibold tabular-nums text-[#0A1D31]">
                                {t.currentHours}h to {t.targetHours}h ({diff > 0 ? `+${diff}h` : `${diff}h`})
                              </span>
                            </li>
                          );
                        })}
                      {weekTasks.filter(
                        (t) => t.permission === 'solo' && t.targetHours !== t.currentHours,
                      ).length === 0 && (
                        <li className="text-xs text-[#4E6073]">
                          Adjust next-week hours on any “Can do without asking” block to see your
                          solo moves here.
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1A4971]">
                      Bring to your next 1:1
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-[#0A1D31]">
                      {weekTasks
                        .filter(
                          (t) => t.permission === 'manager' && t.targetHours !== t.currentHours,
                        )
                        .map((t) => {
                          const diff = t.targetHours - t.currentHours;
                          return (
                            <li
                              key={t.id}
                              className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF9F7] px-3 py-2"
                            >
                              <span>{t.name}</span>
                              <span className="font-mono text-xs font-semibold tabular-nums text-[#0A1D31]">
                                {t.currentHours}h to {t.targetHours}h ({diff > 0 ? `+${diff}h` : `${diff}h`})
                              </span>
                            </li>
                          );
                        })}
                      {weekTasks.filter(
                        (t) => t.permission === 'manager' && t.targetHours !== t.currentHours,
                      ).length === 0 && (
                        <li className="text-xs text-[#4E6073]">
                          Adjust next-week hours on any “Needs my manager” block to build your 1:1
                          list.
                        </li>
                      )}
                    </ul>
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 3: OFFER & ROLE SCORECARD                                */}
            {/* ============================================================ */}
            {activeTab === 'offer' && (
              <div className="space-y-6">
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                        Consider the Opposite (Lord, Lepper &amp; Preston, 1984)
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                        Offer &amp; Role Scorecard
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E6073]">
                        Compare your current role against a new offer or internal move across your
                        own Top 5 cards. Higher-ranked cards and thicker stacks carry more weight.
                        Leave anything you haven’t verified on Option B marked{' '}
                        <strong className="text-[#0A1D31]">Unknown</strong> so guesses don’t pad the
                        score.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOfferState(buildDefaultOfferState(session))}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#0A1D31]/18 bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-medium text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset scorecard
                    </button>
                  </div>

                  {/* Option Names + Live Score Summary */}
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073]">
                        Option A
                      </label>
                      <input
                        type="text"
                        value={offerState.optionALabel}
                        onChange={(e) =>
                          setOfferState((prev) => ({ ...prev, optionALabel: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-3 py-1.5 text-sm font-semibold text-[#0A1D31] focus:border-[#F08D27] focus:outline-none"
                      />
                      <div className="mt-3 flex items-baseline justify-between">
                        <span className="text-xs text-[#4E6073]">Weighted fit</span>
                        <span className="font-mono text-2xl font-semibold text-[#0A1D31] tabular-nums">
                          {offerMetrics.pctA !== null ? `${offerMetrics.pctA}%` : 'Unrated'}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-[#4E6073]">
                        Option B
                      </label>
                      <input
                        type="text"
                        value={offerState.optionBLabel}
                        onChange={(e) =>
                          setOfferState((prev) => ({ ...prev, optionBLabel: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-3 py-1.5 text-sm font-semibold text-[#0A1D31] focus:border-[#F08D27] focus:outline-none"
                      />
                      <div className="mt-3 flex items-baseline justify-between">
                        <span className="text-xs text-[#4E6073]">
                          Weighted fit ({offerMetrics.knownBCount} of {topFiveResolved.length} known)
                        </span>
                        <span className="font-mono text-2xl font-semibold text-[#0A1D31] tabular-nums">
                          {offerMetrics.pctB !== null ? `${offerMetrics.pctB}%` : 'All unknown'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Comparison Table */}
                  <div className="mt-6 space-y-3">
                    {topFiveResolved.map((item) => {
                      const valA = offerState.scoresA[item.stack.topId] ?? 3;
                      const valB = offerState.scoresB[item.stack.topId] ?? null;
                      return (
                        <div
                          key={item.stack.topId}
                          className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4"
                        >
                          <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-4">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs text-[#4E6073] tabular-nums">
                                  #{item.rank}
                                </span>
                                <span className="font-display text-base font-bold text-[#0A1D31]">
                                  {item.word}
                                </span>
                                <span className="rounded-full bg-[#F3F1EC] px-2 py-0.5 font-mono text-[10px] text-[#4E6073] tabular-nums">
                                  weight {item.weight}x
                                </span>
                              </div>
                              {item.stackedCards.length > 0 && (
                                <p className="mt-0.5 text-xs text-[#4E6073]">
                                  Includes: {item.stackedCards.map((c) => c.word).join(', ')}
                                </p>
                              )}
                            </div>

                            {/* Option A rating 1-5 */}
                            <div className="lg:col-span-4">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1.5">
                                {offerState.optionALabel || 'Current Job'} (1 to 5)
                              </p>
                              <div className="flex gap-1.5">
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <button
                                    key={n}
                                    type="button"
                                    onClick={() =>
                                      setOfferState((prev) => ({
                                        ...prev,
                                        scoresA: { ...prev.scoresA, [item.stack.topId]: n },
                                      }))
                                    }
                                    className={`h-8 w-9 rounded-lg border font-mono text-xs font-semibold transition-colors cursor-pointer ${
                                      valA === n
                                        ? 'border-[#0A1D31] bg-[#0A1D31] text-[#FFFFFF]'
                                        : 'border-[#0A1D31]/15 bg-[#FFFFFF] text-[#0A1D31] hover:bg-[#F3F1EC]'
                                    }`}
                                  >
                                    {n}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Option B rating 1-5 OR Unknown */}
                            <div className="lg:col-span-4">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#4E6073] mb-1.5">
                                {offerState.optionBLabel || 'Option B'} (1 to 5 or Unknown)
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <button
                                    key={n}
                                    type="button"
                                    onClick={() =>
                                      setOfferState((prev) => ({
                                        ...prev,
                                        scoresB: { ...prev.scoresB, [item.stack.topId]: n },
                                      }))
                                    }
                                    className={`h-8 w-8 rounded-lg border font-mono text-xs font-semibold transition-colors cursor-pointer ${
                                      valB === n
                                        ? 'border-[#F08D27] bg-[#F08D27] text-[#0A1D31]'
                                        : 'border-[#0A1D31]/15 bg-[#FFFFFF] text-[#0A1D31] hover:bg-[#F3F1EC]'
                                    }`}
                                  >
                                    {n}
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOfferState((prev) => ({
                                      ...prev,
                                      scoresB: { ...prev.scoresB, [item.stack.topId]: null },
                                    }))
                                  }
                                  className={`h-8 rounded-lg border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                                    valB === null
                                      ? 'border-[#0A1D31]/40 bg-[#F3F1EC] text-[#0A1D31]'
                                      : 'border-[#0A1D31]/15 bg-[#FFFFFF] text-[#4E6073] hover:bg-[#F3F1EC]'
                                  }`}
                                >
                                  Unknown
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Auto-generated Questions for Unknown Rows */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-[#B86419]" />
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                      Questions to ask before deciding ({offerMetrics.unknownCards.length})
                    </h3>
                  </div>
                  {offerMetrics.unknownCards.length === 0 ? (
                    <p className="mt-2 text-sm text-[#4E6073]">
                      You rated every Top 5 card on {offerState.optionBLabel || 'Option B'}. Double
                      check whether any of those ratings came from sales pitch answers rather than
                      someone doing the job right now, and mark those back to Unknown if needed.
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {offerMetrics.unknownCards.map((c) => (
                        <li
                          key={c.id}
                          className="rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#0A1D31]">
                              {c.word}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#4E6073]">
                              Still unknown (weight {c.weight}x)
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#4E6073]">
                            {getUnknownInterviewQuestion(c.id, c.word)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                {/* Consider the Opposite Premortem Box */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#F3F1EC] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                    Consider the Opposite
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    If {offerState.optionBLabel || 'Option B'} turns out worse than expected a year
                    from now, which Top 5 card probably broke?
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {topFiveResolved.map((item) => {
                      const active = offerState.premortemCardId === item.stack.topId;
                      return (
                        <button
                          key={item.stack.topId}
                          type="button"
                          onClick={() =>
                            setOfferState((prev) => ({
                              ...prev,
                              premortemCardId: item.stack.topId,
                            }))
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0A1D31] bg-[#0A1D31] text-[#FFFFFF]'
                              : 'border-[#0A1D31]/18 bg-[#FFFFFF] text-[#0A1D31] hover:bg-[#FAF9F7]'
                          }`}
                        >
                          {item.word}
                        </button>
                      );
                    })}
                  </div>
                  <textarea
                    rows={3}
                    value={offerState.premortemNote}
                    onChange={(e) =>
                      setOfferState((prev) => ({ ...prev, premortemNote: e.target.value }))
                    }
                    placeholder="Write one honest guess about how that card could break, and one small check you can run before signing..."
                    className="mt-4 w-full rounded-xl border border-[#0A1D31]/15 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A1D31] placeholder:text-[#4E6073]/70 focus:border-[#F08D27] focus:outline-none"
                  />
                </section>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 4: TWO-WEEK TEST                                         */}
            {/* ============================================================ */}
            {activeTab === 'two-week' && (
              <div className="space-y-6">
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                    Working Identity + If-Then Plans (Ibarra; Gollwitzer &amp; Sheeran, 2006)
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    Run a Two-Week Test
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E6073]">
                    Big career moves are slow and expensive to undo. Shrink the move you are tempted
                    to make into a reversible 14-day test, write down your prediction before you
                    start, and score what happened two weeks later.
                  </p>

                  {/* Step 1: Pick one unmet Top 5 card */}
                  <div className="mt-6">
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                      1. Pick one Top 5 card to test
                    </label>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-5">
                      {topFiveResolved.map((item) => {
                        const active = selectedTestItem?.stack.topId === item.stack.topId;
                        return (
                          <button
                            key={item.stack.topId}
                            type="button"
                            onClick={() => {
                              setSelectedTestCardId(item.stack.topId);
                              setPredictedScoreInput(
                                Math.min(95, Math.round(item.stack.metScore + 20)),
                              );
                            }}
                            className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#0A1D31] bg-[#0A1D31] text-[#FFFFFF]'
                                : 'border-[#0A1D31]/15 bg-[#FAF9F7] text-[#0A1D31] hover:bg-[#F3F1EC]'
                            }`}
                          >
                            <div className="font-display text-sm font-bold">{item.word}</div>
                            <div
                              className={`mt-1 font-mono text-[11px] tabular-nums ${
                                active ? 'text-[#FFFFFF]/75' : 'text-[#4E6073]'
                              }`}
                            >
                              Now: {Math.round(item.stack.metScore)}/100
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2 & 3: Big move -> small 14-day test */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073] mb-1.5">
                        2. The big move you’re tempted to make
                      </label>
                      <textarea
                        rows={3}
                        value={bigMoveInput}
                        onChange={(e) => setBigMoveInput(e.target.value)}
                        placeholder="Example: Leave this team and hunt for a smaller company with less overhead."
                        className="w-full rounded-xl border border-[#0A1D31]/15 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#0A1D31] placeholder:text-[#4E6073]/70 focus:border-[#F08D27] focus:outline-none"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                          3. Shrink it to a reversible 14-day test
                        </label>
                        {selectedTestItem && (
                          <button
                            type="button"
                            onClick={() =>
                              setSmallTestInput(selectedTestItem.profile.twoWeekExperiment)
                            }
                            className="text-[11px] font-medium text-[#B86419] underline underline-offset-2 hover:text-[#0A1D31] cursor-pointer"
                          >
                            Use card suggestion
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={3}
                        value={smallTestInput}
                        onChange={(e) => setSmallTestInput(e.target.value)}
                        placeholder="Example: Ask my manager to lock our top 3 priorities for two weeks and park ad-hoc pings in a Monday triage list."
                        className="w-full rounded-xl border border-[#0A1D31]/15 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#0A1D31] placeholder:text-[#4E6073]/70 focus:border-[#F08D27] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Step 4: If-Then Plan */}
                  <div className="mt-5 rounded-xl border border-[#0A1D31]/10 bg-[#F3F1EC]/70 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                      4. Write an If-Then plan (Gollwitzer &amp; Sheeran, 2006)
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#0A1D31] mb-1">
                          When [recurring moment]...
                        </label>
                        <input
                          type="text"
                          value={whenTriggerInput}
                          onChange={(e) => setWhenTriggerInput(e.target.value)}
                          placeholder="e.g., an unscheduled request drops in Slack before noon"
                          className="w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-3 py-2 text-sm text-[#0A1D31] placeholder:text-[#4E6073]/70 focus:border-[#F08D27] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0A1D31] mb-1">
                          ...I will [specific action]
                        </label>
                        <input
                          type="text"
                          value={thenActionInput}
                          onChange={(e) => setThenActionInput(e.target.value)}
                          placeholder="e.g., add it to the Monday queue and confirm what drops if it’s urgent"
                          className="w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-3 py-2 text-sm text-[#0A1D31] placeholder:text-[#4E6073]/70 focus:border-[#F08D27] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 5: Predicted Needs Met Score */}
                  <div className="mt-5 rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                        5. Predicted Needs Met score on Day 14 (Wilson &amp; Gilbert)
                      </label>
                      <span className="font-mono text-sm font-semibold text-[#0A1D31] tabular-nums">
                        Current {Math.round(selectedTestItem?.stack.metScore ?? 0)} to Predicted{' '}
                        {predictedScoreInput}/100
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={predictedScoreInput}
                      onChange={(e) => setPredictedScoreInput(Number(e.target.value))}
                      className="mt-3 w-full accent-[#F08D27] cursor-pointer"
                    />
                    <p className="mt-2 text-xs leading-relaxed text-[#4E6073]">
                      Write down your guess before starting. Two weeks from now it’s easy to forget
                      what you expected, and comparing your prediction to what happened shows you
                      which changes move the needle (and which ones only sounded good on paper).
                    </p>
                  </div>

                  {testError && (
                    <p className="mt-3 text-xs font-medium text-[#8A291F]">{testError}</p>
                  )}

                  <div className="mt-5 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={handleSaveTest}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F08D27] px-5 py-2.5 text-sm font-semibold text-[#0A1D31] transition-colors hover:bg-[#e17d17] cursor-pointer"
                    >
                      Save 14-day test
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </section>

                {/* Saved Experiments Progress Log */}
                <section className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                      Your test log ({tests.length})
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4E6073]">
                      Harkin et al., 2016
                    </span>
                  </div>

                  {tests.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#0A1D31]/20 bg-[#FFFFFF] p-6 text-sm text-[#4E6073]">
                      No 14-day tests saved yet. Build one above, download the Day-14 calendar
                      reminder, and come back in two weeks to log what happened.
                    </div>
                  ) : (
                    tests.map((test) => {
                      const isLogging = loggingTestId === test.id;
                      const gap =
                        test.actualScore !== null ? test.actualScore - test.predictedScore : null;
                      const dueLabel = new Date(test.dueDateIso).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                      });

                      return (
                        <article
                          key={test.id}
                          className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-5"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-display text-lg font-bold text-[#0A1D31]">
                                  {test.cardWord}
                                </span>
                                <span className="rounded-full bg-[#F3F1EC] px-2.5 py-0.5 font-mono text-[11px] text-[#4E6073]">
                                  Day-14 check-in: {dueLabel}
                                </span>
                              </div>
                              <p className="mt-1.5 text-sm font-medium text-[#0A1D31]">
                                14-day test: {test.smallTest}
                              </p>
                              <p className="mt-1 text-xs text-[#4E6073]">
                                Instead of: {test.bigMove}
                              </p>
                              <p className="mt-2 rounded-lg bg-[#FAF9F7] px-3 py-2 text-xs text-[#0A1D31]">
                                <span className="font-semibold">If-Then:</span> When{' '}
                                {test.whenTrigger}, I will {test.thenAction}.
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => downloadTwoWeekTestIcs(test)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1D31]/18 bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-medium text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                              >
                                <Calendar className="h-3.5 w-3.5" />
                                Download Day-14 .ics reminder
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setTests((prev) => prev.filter((item) => item.id !== test.id))
                                }
                                aria-label="Delete test"
                                className="rounded-lg p-1.5 text-[#4E6073] hover:bg-[#F3F1EC] hover:text-[#8A291F] cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          {/* Prediction vs Actual */}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#0A1D31]/10 pt-4">
                            <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums">
                              <span className="text-[#4E6073]">
                                Start: <strong className="text-[#0A1D31]">{test.currentScore}</strong>
                              </span>
                              <span className="text-[#4E6073]">
                                Predicted:{' '}
                                <strong className="text-[#0A1D31]">{test.predictedScore}</strong>
                              </span>
                              {test.actualScore !== null && (
                                <>
                                  <span className="text-[#4E6073]">
                                    Actual Day-14:{' '}
                                    <strong className="text-[#0A1D31]">{test.actualScore}</strong>
                                  </span>
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                                      gap !== null && gap >= 0
                                        ? 'bg-[#6CA13B]/15 text-[#2E5412]'
                                        : 'bg-[#D8833B]/15 text-[#874811]'
                                    }`}
                                  >
                                    Gap: {gap !== null && gap > 0 ? `+${gap}` : gap} pts
                                  </span>
                                </>
                              )}
                            </div>

                            {!isLogging && (
                              <button
                                type="button"
                                onClick={() => {
                                  setLoggingTestId(test.id);
                                  setActualScoreDraft(test.actualScore ?? test.predictedScore);
                                  setDay14NoteDraft(test.day14Note);
                                }}
                                className="rounded-full border border-[#0A1D31]/20 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                              >
                                {test.actualScore === null
                                  ? 'Log Day-14 score'
                                  : 'Update Day-14 score'}
                              </button>
                            )}
                          </div>

                          {test.day14Note && !isLogging && (
                            <p className="mt-2.5 text-xs leading-relaxed text-[#4E6073]">
                              <span className="font-semibold text-[#0A1D31]">Day-14 note:</span>{' '}
                              {test.day14Note}
                            </p>
                          )}

                          {isLogging && (
                            <div className="mt-4 rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4 space-y-3">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-semibold text-[#0A1D31]">
                                  Actual Day-14 Needs Met score
                                </span>
                                <span className="font-mono font-semibold text-[#0A1D31] tabular-nums">
                                  {actualScoreDraft}/100
                                </span>
                              </div>
                              <input
                                type="range"
                                min={0}
                                max={100}
                                value={actualScoreDraft}
                                onChange={(e) => setActualScoreDraft(Number(e.target.value))}
                                className="w-full accent-[#F08D27] cursor-pointer"
                              />
                              <input
                                type="text"
                                value={day14NoteDraft}
                                onChange={(e) => setDay14NoteDraft(e.target.value)}
                                placeholder="One line on what surprised you or what you’ll keep doing..."
                                className="w-full rounded-lg border border-[#0A1D31]/15 bg-[#FFFFFF] px-3 py-2 text-xs text-[#0A1D31] focus:border-[#F08D27] focus:outline-none"
                              />
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setLoggingTestId(null)}
                                  className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#4E6073] hover:text-[#0A1D31] cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setTests((prev) =>
                                      prev.map((item) =>
                                        item.id === test.id
                                          ? {
                                              ...item,
                                              actualScore: actualScoreDraft,
                                              day14Note: day14NoteDraft.trim(),
                                            }
                                          : item,
                                      ),
                                    );
                                    setLoggingTestId(null);
                                  }}
                                  className="rounded-full bg-[#F08D27] px-4 py-1.5 text-xs font-semibold text-[#0A1D31] hover:bg-[#e17d17] cursor-pointer"
                                >
                                  Save Day-14 result
                                </button>
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })
                  )}
                </section>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 5: AI PROMPT PACK (BRING YOUR OWN AI)                    */}
            {/* ============================================================ */}
            {activeTab === 'prompts' && (
              <div className="space-y-6">
                {/* Export Preview + Privacy Checkboxes */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#4E6073]">
                        Bring Your Own AI / Private &amp; Local
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                        AI Prompt Pack
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E6073]">
                        Copy a structured prompt pre-filled with your exact Top 5 cards into Claude,
                        ChatGPT, Gemini, or whichever model you already use. Nothing is sent to
                        Groove servers.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('export', exportBlock)}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#0A1D31]/20 bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#0A1D31] hover:bg-[#F3F1EC] cursor-pointer"
                    >
                      {copiedKey === 'export' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2E5412]" />
                          Export copied
                        </>
                      ) : (
                        <>
                          <Clipboard className="h-3.5 w-3.5" />
                          Copy raw export
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy checkboxes */}
                  <div className="mt-5 flex flex-wrap gap-4 rounded-xl border border-[#0A1D31]/10 bg-[#F3F1EC]/70 px-4 py-3 text-xs text-[#0A1D31]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeWhy}
                        onChange={(e) => setIncludeWhy(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#F08D27]"
                      />
                      Include my “Why” sentence
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includePrivateNotes}
                        onChange={(e) => setIncludePrivateNotes(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#F08D27]"
                      />
                      Include my private card notes
                      {!hasPrivateNotesInSession && (
                        <span className="text-[#4E6073]">(none saved)</span>
                      )}
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeWeekAndTests}
                        onChange={(e) => setIncludeWeekAndTests(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#F08D27]"
                      />
                      Include my Week shifts &amp; 14-day tests
                    </label>
                  </div>

                  <pre className="mt-4 max-h-56 overflow-auto rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-4 font-mono text-xs leading-relaxed text-[#0A1D31] whitespace-pre-wrap">
                    {exportBlock}
                  </pre>
                </section>

                {/* Two Anti-Sycophancy Prompts */}
                <div className="grid gap-5 lg:grid-cols-2">
                  {/* Prompt A */}
                  <article className="flex flex-col rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                          Prompt A / Manager 1:1 Practice
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                          Rehearse my 1:1
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E6073]">
                      Uses Motivational Interviewing and Edmondson (1999) psychological safety, plus
                      a skeptical manager role-play and a strict no-compliments rule. Ends with your
                      first two opening sentences and an if-then plan.
                    </p>
                    <pre className="mt-4 max-h-60 flex-1 overflow-auto rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-3.5 font-mono text-[11px] leading-relaxed text-[#0A1D31] whitespace-pre-wrap">
                      {rehearsePrompt}
                    </pre>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => handleCopy('prompt-a', rehearsePrompt)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F08D27] px-4 py-2.5 text-sm font-semibold text-[#0A1D31] transition-colors hover:bg-[#e17d17] cursor-pointer"
                      >
                        {copiedKey === 'prompt-a' ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied prompt + export
                          </>
                        ) : (
                          <>
                            <Clipboard className="h-4 w-4" />
                            Copy prompt + my export
                          </>
                        )}
                      </button>
                    </div>
                  </article>

                  {/* Prompt B */}
                  <article className="flex flex-col rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                        Prompt B / Big Decision Stress-Test
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                        Stay, craft, or take the offer
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E6073]">
                      Starts with 8 concrete questions about last week before offering advice, tests
                      Wrzesniewski &amp; Dutton Job Crafting, runs a Gary Klein Premortem on both
                      paths, argues against your lean, and separates what money fixes from what it
                      won’t.
                    </p>
                    <pre className="mt-4 max-h-60 flex-1 overflow-auto rounded-xl border border-[#0A1D31]/10 bg-[#FAF9F7] p-3.5 font-mono text-[11px] leading-relaxed text-[#0A1D31] whitespace-pre-wrap">
                      {stayCraftPrompt}
                    </pre>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => handleCopy('prompt-b', stayCraftPrompt)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F08D27] px-4 py-2.5 text-sm font-semibold text-[#0A1D31] transition-colors hover:bg-[#e17d17] cursor-pointer"
                      >
                        {copiedKey === 'prompt-b' ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied prompt + export
                          </>
                        ) : (
                          <>
                            <Clipboard className="h-4 w-4" />
                            Copy prompt + my export
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                </div>

                {/* Downloadable groove-coach-skill.md */}
                <section className="flex flex-col gap-4 rounded-2xl border border-[#0A1D31]/10 bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                      Reusable Agent File
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0A1D31]">
                      Download groove-coach-skill.md
                    </h3>
                    <p className="mt-1 max-w-xl text-sm text-[#4E6073]">
                      A plain Markdown instruction file pre-loaded with your current Groove export.
                      Drop it into Claude Projects, Custom GPTs, Codex, or Gemini Gems so your AI
                      remembers your cards without smoothing over your own definitions.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        'groove-coach-skill.md',
                        buildCoachSkillMarkdown(exportBlock),
                      )
                    }
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#0A1D31]/20 bg-[#0A1D31] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#173857] sm:self-center cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download groove-coach-skill.md
                  </button>
                </section>

                {/* Plain note on why AI stays out of the card sort */}
                <section className="rounded-2xl border border-[#0A1D31]/10 bg-[#F3F1EC] p-5 text-sm leading-relaxed text-[#4E6073]">
                  <p className="font-medium text-[#0A1D31]">
                    Why Groove keeps AI out of the card sort itself
                  </p>
                  <p className="mt-1.5">
                    Sorting 50 cards on your own takes about 15 minutes and forces honest choices
                    about what matters to you right now. When an AI joins too early, it tends to
                    summarize your answers into polite career clichés. Once your own Top 5 are on
                    the table, bringing them into whichever AI you already pay for keeps your career
                    notes private and avoids adding another monthly subscription.
                  </p>
                </section>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
