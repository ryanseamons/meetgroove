import { CARD_MAP, type CareerCard, type CategoryId } from '../data/deck';

export interface DriverStack {
  /** Top (visible) card id */
  topId: string;
  /** Similar cards tucked underneath the top card */
  stackedIds: string[];
  /** Vertical position on the Needs Met (100) <-> Needs Not Met (0) spectrum */
  metScore: number;
}

export interface RoadmapExperiment {
  id: string;
  outcome: string;
  checks: {
    fulfillment: boolean;
    feasible: boolean;
    validation: boolean;
    enabled: boolean;
    equipped: boolean;
  };
  now: string;
  next: string;
  later: string;
}

export interface GrooveSessionState {
  stage: 'box' | 'select' | 'narrow' | 'needs' | 'conversation' | 'roadmap';
  mode: 'solo' | 'partner';
  roundIndex: number;
  selectedByCategory: Record<string, string[]>;
  /** User-authored write-in cards stored by custom id */
  customCards: Record<string, CareerCard>;
  /** Step 2 state */
  topFive: DriverStack[];
  drawPile: string[];
  currentDrawId: string | null;
  discardedIds: string[];
  /** Step 4 private notes (hidden in Zoom screen-share mode) */
  driverNotes: Record<string, { meaning: string; moveUp: string }>;
  /** Step 5 roadmap */
  whySentence: string;
  brainstormItems: { id: string; text: string; circled: boolean }[];
  experiments: RoadmapExperiment[];
  /** Optional active live-synced table room code */
  liveRoomCode?: string;
  updatedAt: number;
}

export interface PartnerPayload {
  v: 1;
  name?: string;
  stacks: { t: string; s: string[]; m: number }[];
  why?: string;
  spotlight?: number;
  /** Custom write-in card definitions referenced by stacks */
  c?: Record<string, { w: string; cat: CategoryId }>;
}

const STORAGE_KEY = 'groove_career_cards_v2';
const UNLOCK_KEY = 'groove_toolkit_tier';

export type UnlockedTier = 'free' | 'toolkit' | 'team';

export function getUnlockedTier(): UnlockedTier {
  if (typeof window === 'undefined') return 'free';
  const saved = window.localStorage.getItem(UNLOCK_KEY);
  if (saved === 'team' || saved === 'toolkit') return saved;
  return 'free';
}

export function setUnlockedTier(tier: UnlockedTier): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(UNLOCK_KEY, tier);
  } catch {
    // ignore
  }
}

/** Looks up a card in the built-in 50-card deck or user's custom write-in cards */
export function resolveCard(
  id: string,
  customCards?: Record<string, CareerCard>,
): CareerCard | undefined {
  return CARD_MAP[id] ?? customCards?.[id];
}

export function createInitialSession(): GrooveSessionState {
  return {
    stage: 'box',
    mode: 'solo',
    roundIndex: 0,
    selectedByCategory: {
      interpersonal: [],
      lifestyle: [],
      'job-nature': [],
      'work-culture': [],
      'working-conditions': [],
    },
    customCards: {},
    topFive: [],
    drawPile: [],
    currentDrawId: null,
    discardedIds: [],
    driverNotes: {},
    whySentence: '',
    brainstormItems: [],
    experiments: [],
    updatedAt: Date.now(),
  };
}

/** Realistic demo session based on Ryan & Devin's actual recorded session patterns */
export function createDemoSession(): GrooveSessionState {
  const topFive: DriverStack[] = [
    { topId: 'autonomy', stackedIds: ['freedom'], metScore: 82 },
    { topId: 'impact', stackedIds: ['purpose', 'excellence'], metScore: 76 },
    { topId: 'learning', stackedIds: ['curiosity', 'exploration'], metScore: 64 },
    { topId: 'trust', stackedIds: ['integrity', 'feeling-empowered'], metScore: 54 },
    { topId: 'stability', stackedIds: ['balance'], metScore: 26 },
  ];
  return {
    stage: 'needs',
    mode: 'partner',
    roundIndex: 4,
    selectedByCategory: {
      interpersonal: ['integrity', 'purpose', 'respect'],
      lifestyle: ['freedom', 'learning', 'curiosity'],
      'job-nature': ['autonomy', 'impact', 'excellence'],
      'work-culture': ['trust', 'feeling-empowered', 'culture'],
      'working-conditions': ['stability', 'balance', 'flexibility'],
    },
    customCards: {},
    topFive,
    drawPile: [],
    currentDrawId: null,
    discardedIds: ['respect', 'culture', 'flexibility'],
    driverNotes: {
      autonomy: {
        meaning: 'Having clear goals and the room to choose how I get there without micromanagement.',
        moveUp: 'Agree on quarterly outcomes upfront instead of weekly task check-ins.',
      },
      stability: {
        meaning: 'Predictable rhythm and sustainable pace so I am not running hot every sprint.',
        moveUp: 'Protect two deep-work mornings a week and clarify top 3 team priorities.',
      },
    },
    whySentence:
      'I do my best work when I have real autonomy, a trustworthy team, and steady room to keep learning without burning out.',
    brainstormItems: [
      { id: 'b1', text: 'Lead a cross-functional 6-week product bet from discovery to launch', circled: true },
      { id: 'b2', text: 'Shadow a VP or GM on quarterly planning', circled: true },
      { id: 'b3', text: 'Build a sustainable weekly operating cadence with fewer reactive meetings', circled: true },
      { id: 'b4', text: 'Mentor a junior teammate once a month', circled: false },
      { id: 'b5', text: 'Write and share one case study on what actually worked this quarter', circled: true },
    ],
    experiments: [
      {
        id: 'exp-1',
        outcome: 'Lead a cross-functional 6-week product bet from discovery to launch',
        checks: { fulfillment: true, feasible: true, validation: true, enabled: false, equipped: true },
        now: 'Draft a 1-page pitch for one customer pain point and review with my manager in our next 1:1.',
        next: 'Run a 4-week pilot with engineering and design.',
        later: 'Own a full product area end-to-end.',
      },
      {
        id: 'exp-2',
        outcome: 'Build a sustainable weekly operating cadence with fewer reactive meetings',
        checks: { fulfillment: true, feasible: true, validation: false, enabled: true, equipped: true },
        now: 'Audit my calendar for 2 weeks and propose dropping or shortening 3 recurring status meetings.',
        next: 'Test async Friday updates across the team for one month.',
        later: 'Document team operating norms for new hires.',
      },
    ],
    updatedAt: Date.now(),
  };
}

export function loadSession(): GrooveSessionState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GrooveSessionState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.stage) return null;
    return {
      ...createInitialSession(),
      ...parsed,
      customCards: parsed.customCards ?? {},
    };
  } catch {
    return null;
  }
}

export function saveSession(state: GrooveSessionState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, updatedAt: Date.now() }));
  } catch {
    // Ignore quota errors
  }
}

export function clearSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function buildPartnerPayload(
  state: GrooveSessionState,
  opts?: { senderName?: string; spotlight?: number },
): PartnerPayload {
  const referencedCustom: Record<string, { w: string; cat: CategoryId }> = {};
  state.topFive.forEach((stack) => {
    [stack.topId, ...stack.stackedIds].forEach((id) => {
      const custom = state.customCards?.[id];
      if (custom) {
        referencedCustom[id] = { w: custom.word, cat: custom.category };
      }
    });
  });

  return {
    v: 1,
    name: opts?.senderName?.trim() || undefined,
    stacks: state.topFive.map((s) => ({
      t: s.topId,
      s: s.stackedIds,
      m: Math.round(s.metScore),
    })),
    why: state.whySentence.trim() || undefined,
    spotlight: typeof opts?.spotlight === 'number' ? opts.spotlight : undefined,
    c: Object.keys(referencedCustom).length > 0 ? referencedCustom : undefined,
  };
}

export function payloadToCustomCards(payload: PartnerPayload): Record<string, CareerCard> {
  const map: Record<string, CareerCard> = {};
  if (!payload.c) return map;
  Object.entries(payload.c).forEach(([id, entry]) => {
    if (entry?.w && entry?.cat) {
      map[id] = {
        id,
        word: entry.w.slice(0, 28),
        category: entry.cat,
        verifiedFromOriginal: false,
      };
    }
  });
  return map;
}

export function encodePartnerShare(state: GrooveSessionState, senderName?: string): string {
  const payload = buildPartnerPayload(state, { senderName });
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodePartnerShare(encoded: string): PartnerPayload | null {
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as PartnerPayload;
    if (parsed?.v !== 1 || !Array.isArray(parsed.stacks)) return null;
    const customMap = payloadToCustomCards(parsed);
    const validStacks = parsed.stacks.filter(
      (s) => typeof s.t === 'string' && Boolean(resolveCard(s.t, customMap)) && typeof s.m === 'number',
    );
    if (validStacks.length === 0) return null;
    return {
      ...parsed,
      stacks: validStacks.map((s) => ({
        t: s.t,
        s: Array.isArray(s.s) ? s.s.filter((id) => Boolean(resolveCard(id, customMap))) : [],
        m: Math.max(0, Math.min(100, s.m)),
      })),
    };
  } catch {
    return null;
  }
}

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}
