export type CategoryId =
  | 'interpersonal'
  | 'lifestyle'
  | 'job-nature'
  | 'work-culture'
  | 'working-conditions';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  /** Primary ink / hairline frame color matching the original Groove deck photography */
  accent: string;
  /** Soft tint for pills & highlights */
  accentSoft: string;
  /** Deep card-back base color */
  backBg: string;
  /** Topographic contour stroke on the dark card back */
  backTopo: string;
  /** Text badge color on dark UI */
  badgeText: string;
}

export interface CareerCard {
  id: string;
  word: string;
  category: CategoryId;
  /** True when directly verified from Ryan's Groove photos, Forbes interview, essays, or live sessions */
  verifiedFromOriginal: boolean;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'interpersonal',
    name: 'Interpersonal Values',
    shortName: 'Interpersonal',
    description: 'How you relate to people and show up in working relationships.',
    accent: '#D8833B',
    accentSoft: 'rgba(216, 131, 59, 0.14)',
    backBg: '#2F2622',
    backTopo: 'rgba(216, 131, 59, 0.36)',
    badgeText: '#F4B176',
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle Values',
    shortName: 'Lifestyle',
    description: 'How work fits into the life you want to live.',
    accent: '#C94A3D',
    accentSoft: 'rgba(201, 74, 61, 0.14)',
    backBg: '#2E232B',
    backTopo: 'rgba(209, 88, 76, 0.38)',
    badgeText: '#F08C82',
  },
  {
    id: 'job-nature',
    name: 'The Nature of the Job',
    shortName: 'Nature of the Job',
    description: 'What the day-to-day work itself looks and feels like.',
    accent: '#2B6CA3',
    accentSoft: 'rgba(43, 108, 163, 0.15)',
    backBg: '#193148',
    backTopo: 'rgba(92, 162, 224, 0.36)',
    badgeText: '#7CC0F5',
  },
  {
    id: 'work-culture',
    name: 'Broader Work Culture',
    shortName: 'Work Culture',
    description: 'The environment, leadership, and norms around your team.',
    accent: '#6A5699',
    accentSoft: 'rgba(106, 86, 153, 0.16)',
    backBg: '#26233E',
    backTopo: 'rgba(148, 126, 206, 0.38)',
    badgeText: '#B6A3E8',
  },
  {
    id: 'working-conditions',
    name: 'Working Conditions',
    shortName: 'Working Conditions',
    description: 'The practical structure, rewards, and foundations of the role.',
    accent: '#6CA13B',
    accentSoft: 'rgba(108, 161, 59, 0.15)',
    backBg: '#1E342A',
    backTopo: 'rgba(128, 194, 72, 0.36)',
    badgeText: '#9BD465',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);

/**
 * The 50-card Groove Career Cards deck (5 categories x 10 cards).
 * Words are intentionally kept free of printed definitions so each person
 * decides and articulates what the word means to them.
 */
export const CAREER_CARDS: CareerCard[] = [
  // 1. Interpersonal Values (Amber)
  { id: 'integrity', word: 'Integrity', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'respect', word: 'Respect', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'purpose', word: 'Purpose', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'appreciation', word: 'Appreciation', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'influence', word: 'Influence', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'mentorship', word: 'Mentorship', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'inclusion', word: 'Inclusion', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'community', word: 'Community', category: 'interpersonal', verifiedFromOriginal: true },
  { id: 'empathy', word: 'Empathy', category: 'interpersonal', verifiedFromOriginal: false },
  { id: 'service', word: 'Service', category: 'interpersonal', verifiedFromOriginal: false },

  // 2. Lifestyle Values (Coral Red)
  { id: 'taking-risks', word: 'Taking Risks', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'freedom', word: 'Freedom', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'fun', word: 'Fun', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'learning', word: 'Learning', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'adventure', word: 'Adventure', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'courage', word: 'Courage', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'balance', word: 'Balance', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'sustainability', word: 'Sustainability', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'exploration', word: 'Exploration', category: 'lifestyle', verifiedFromOriginal: true },
  { id: 'curiosity', word: 'Curiosity', category: 'lifestyle', verifiedFromOriginal: true },

  // 3. The Nature of the Job (Ocean Blue)
  { id: 'collaboration', word: 'Collaboration', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'autonomy', word: 'Autonomy', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'variety', word: 'Variety', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'excellence', word: 'Excellence', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'achievement', word: 'Achievement', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'impact', word: 'Impact', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'creativity', word: 'Creativity', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'innovation', word: 'Innovation', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'challenge', word: 'Challenge', category: 'job-nature', verifiedFromOriginal: true },
  { id: 'competition', word: 'Competition', category: 'job-nature', verifiedFromOriginal: true },

  // 4. Broader Work Culture (Royal Violet)
  { id: 'culture', word: 'Culture', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'feeling-empowered', word: 'Feeling Empowered', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'leadership', word: 'Leadership', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'trust', word: 'Trust', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'diversity', word: 'Diversity', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'reputation', word: 'Reputation', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'transparency', word: 'Transparency', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'accountability', word: 'Accountability', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'loyalty', word: 'Loyalty', category: 'work-culture', verifiedFromOriginal: true },
  { id: 'recognition', word: 'Recognition', category: 'work-culture', verifiedFromOriginal: false },

  // 5. Working Conditions (Leaf Green)
  { id: 'compensation', word: 'Compensation', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'flexibility', word: 'Flexibility', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'stability', word: 'Stability', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'company-mission', word: 'Company Mission', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'security', word: 'Security', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'structure', word: 'Structure', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'opportunity', word: 'Opportunity', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'location', word: 'Location', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'benefits', word: 'Benefits', category: 'working-conditions', verifiedFromOriginal: true },
  { id: 'responsibility', word: 'Responsibility', category: 'working-conditions', verifiedFromOriginal: true },
];

export const CARD_MAP: Record<string, CareerCard> = CAREER_CARDS.reduce(
  (acc, card) => {
    acc[card.id] = card;
    return acc;
  },
  {} as Record<string, CareerCard>,
);

export const CONVERSATION_FRAMEWORK = {
  goldenQuestion: 'Tell me more...',
  partnerReminders: [
    'Listen more than you talk.',
    'Reserve judgment. They may be at a different place in their career than you.',
    'You do not need all the answers. In fact, it is better if you do not.',
    'Ask open questions, then leave silence for them to think.',
  ],
  phases: [
    {
      id: 'past',
      label: 'Past',
      subtitle: 'Where this driver came from',
      questions: [
        'Tell me a story about why this driver matters in your career.',
        'What has (or has not) been fulfilling about that in past roles?',
      ],
    },
    {
      id: 'future',
      label: 'Future',
      subtitle: 'What you want to move toward',
      questions: [
        'What future opportunities would help you feel engaged, challenged, and energized?',
        'What details about those options appeal most to you (company size, team, scope, industry)?',
      ],
    },
    {
      id: 'present',
      label: 'Present',
      subtitle: 'What can shift right now',
      questions: [
        'What is one small action we could take soon to move this card up a little?',
        'How could you experience more of this in your current job this month?',
      ],
    },
  ],
} as const;

export const ROADMAP_WHY_PROMPTS = [
  'I want a job where...',
  'I am most fulfilled when...',
  'I do my best work when...',
];

export const ROADMAP_OUTCOME_EXAMPLES = [
  'Run point on a cross-functional project',
  'Build a new technical or leadership skill',
  'Transition into a different team or scope',
  'Find a mentor outside my immediate org',
  'Protect more family time without slowing impact',
  'Speak or write publicly about my craft',
  'Become the go-to person on a key product area',
  'Explore starting my own business',
];

export const VETTING_CHECKS = [
  {
    id: 'fulfillment',
    label: 'Fulfillment',
    question: 'Do I know I would actually enjoy this?',
    tip: 'If not, talk to 2–3 people doing it before committing.',
  },
  {
    id: 'feasible',
    label: 'Feasible',
    question: 'Can I realistically accomplish this?',
    tip: 'If not, reshape the goal into a smaller version that still serves your drivers.',
  },
  {
    id: 'validation',
    label: 'Validation',
    question: 'Will this lead to an outcome I want?',
    tip: 'Prototype a small slice first and test your assumptions.',
  },
  {
    id: 'enabled',
    label: 'Enabled',
    question: 'Do I know how to take the first step?',
    tip: 'Ask someone who has done it, read a short guide, or shadow a peer.',
  },
  {
    id: 'equipped',
    label: 'Equipped',
    question: 'Do I have the tools, skills, or support needed?',
    tip: 'List the exact gap and who could help unlock it.',
  },
] as const;

export const HERO_SAMPLE_CARDS = ['integrity', 'taking-risks', 'collaboration', 'feeling-empowered', 'compensation'];
