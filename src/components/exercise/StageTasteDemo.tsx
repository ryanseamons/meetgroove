import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  Package,
} from 'lucide-react';
import { CARD_MAP, CATEGORY_MAP } from '../../data/deck';
import { COMMERCE_CONFIG } from '../../config/commerce';
import { sfx } from '../../lib/sfx';
import { AnchorCard } from '../Brand';
import { CareerCardView } from '../CareerCardView';
import type { ModalTopic } from '../InquiryModal';

/**
 * 10-card cross-category sample (2 from each of the 5 Groove categories)
 * for the free 2-minute 10-Card Sample experience.
 */
export const TASTE_CARD_IDS = [
  'integrity',
  'purpose',
  'freedom',
  'learning',
  'autonomy',
  'impact',
  'trust',
  'feeling-empowered',
  'flexibility',
  'stability',
];

interface StageTasteDemoProps {
  onOpenModal: (topic: ModalTopic) => void;
  onUnlockPreview: () => void;
}

export function StageTasteDemo({ onOpenModal, onUnlockPreview }: StageTasteDemoProps) {
  const [phase, setPhase] = useState<'pick' | 'map'>('pick');
  const [dealt, setDealt] = useState(false);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});

  const tasteCards = TASTE_CARD_IDS.map((id) => CARD_MAP[id]).filter(Boolean);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setDealt(true);
      sfx.play('fan');
    }, 180);
    return () => window.clearTimeout(t);
  }, []);

  const togglePick = (id: string) => {
    const exists = pickedIds.includes(id);
    if (!exists && pickedIds.length >= 3) {
      sfx.play('discard');
      return;
    }
    sfx.play(exists ? 'slide' : 'place');
    setPickedIds((prev) => (exists ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const enterMap = () => {
    sfx.play('place');
    const init: Record<string, number> = {};
    pickedIds.forEach((id, idx) => {
      init[id] = idx === 0 ? 74 : idx === 1 ? 52 : 28;
    });
    setScores(init);
    setPhase('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const lowestId =
    pickedIds.length > 0
      ? [...pickedIds].sort((a, b) => (scores[a] ?? 50) - (scores[b] ?? 50))[0]
      : null;
  const lowestWord = lowestId ? CARD_MAP[lowestId]?.word : '';

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 pt-6">
      {/* Top Mode Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
          <span className="rounded-full bg-[#f08d27]/20 border border-[#f08d27]/45 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#ffd09b]">
            Free 10-Card Sample
          </span>
          <span>
            2 cards from each of the 5 Groove categories. All 50 cards, stacking, the Live 2-Person
            Table, and the Tools workspace come with Full Digital ($29) or the Physical Deck ($49).
          </span>
        </div>

        <button
          type="button"
          onClick={onUnlockPreview}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-mono text-slate-300 hover:border-[#64d9ff]/60 hover:text-[#64d9ff] transition-colors cursor-pointer shrink-0"
          title="Preview the full 50-card deck"
        >
          Preview full 50-card deck
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {phase === 'pick' ? (
        <>
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f08d27]">
                10-Card Sample · About 2 Minutes · Free
              </span>
              <h1 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Pick the 3 words that pull at you most right now
              </h1>
              <p className="mt-1 text-sm text-slate-300 max-w-2xl">
                There are no definitions on the cards on purpose. You decide what each word means
                to you.
              </p>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-right self-start sm:self-end">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Selected
              </div>
              <div className="font-[var(--font-display)] text-lg font-bold text-white">
                <span className="text-[#f08d27]">{pickedIds.length}</span>
                <span className="text-slate-500"> / 3</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4 justify-items-center py-2">
            {tasteCards.map((card, i) => {
              const selected = pickedIds.includes(card.id);
              const full = pickedIds.length >= 3 && !selected;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 22, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22, delay: i * 0.035 }}
                >
                  <CareerCardView
                    card={card}
                    faceDown={!dealt}
                    selected={selected}
                    dimmed={full}
                    size="md"
                    showCategoryDot
                    onClick={() => togglePick(card.id)}
                  />
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-slate-400">Your 3 picks:</span>
              {[0, 1, 2].map((idx) => {
                const id = pickedIds[idx];
                const c = id ? CARD_MAP[id] : null;
                const cat = c ? CATEGORY_MAP[c.category] : null;
                return c && cat ? (
                  <span
                    key={c.id}
                    className="rounded-lg paper-texture px-2.5 py-1 text-xs font-bold"
                    style={{ color: cat.accent, border: `1px solid ${cat.accent}` }}
                  >
                    {c.word}
                  </span>
                ) : (
                  <span
                    key={idx}
                    className="rounded-lg border border-dashed border-white/20 px-3 py-1 text-xs font-mono text-slate-500"
                  >
                    Pick {idx + 1}
                  </span>
                );
              })}
            </div>

            <button
              type="button"
              disabled={pickedIds.length < 3}
              onClick={enterMap}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                pickedIds.length === 3
                  ? 'bg-[#f08d27] text-[#081b2e] hover:bg-[#ff9f3c] shadow-md cursor-pointer'
                  : 'bg-white/10 text-slate-500 cursor-not-allowed'
              }`}
            >
              See how these are going
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f08d27]">
                Your 3-Card Snapshot
              </span>
              <h2 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                How well are these 3 being met right now?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Nudge each card up toward Needs Met or down toward Needs Not Met.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPhase('pick')}
              className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 cursor-pointer self-start"
            >
              ← Pick different cards
            </button>
          </div>

          {/* Mini 3-lane Needs Map */}
          <div className="rounded-3xl border border-white/12 bg-gradient-to-b from-[#102b44]/85 via-[#0b1f35]/95 to-[#161e2e]/95 px-4 sm:px-8 py-6 space-y-5">
            <div className="flex justify-center">
              <AnchorCard label="Needs Met" tone="met" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {pickedIds.map((id) => {
                const card = CARD_MAP[id];
                if (!card) return null;
                const sc = scores[id] ?? 50;
                return (
                  <div
                    key={id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col items-center gap-3"
                  >
                    <div
                      className="transition-transform duration-200"
                      style={{ transform: `translateY(${((50 - sc) / 50) * 18}px)` }}
                    >
                      <CareerCardView card={card} size="sm" interactive={false} showCategoryDot />
                    </div>
                    <div className="flex items-center gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          sfx.play('slide');
                          setScores((p) => ({ ...p, [id]: Math.min(100, (p[id] ?? 50) + 18) }));
                        }}
                        className="rounded-full border border-white/15 bg-white/5 p-1.5 text-slate-200 hover:text-[#85B82F] cursor-pointer"
                        aria-label={`Move ${card.word} up`}
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>
                      <span className="font-mono text-xs text-slate-300 w-24 text-center">
                        {sc >= 68 ? 'Mostly Met' : sc >= 38 ? 'Partly Met' : 'Needs Attention'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          sfx.play('slide');
                          setScores((p) => ({ ...p, [id]: Math.max(0, (p[id] ?? 50) - 18) }));
                        }}
                        className="rounded-full border border-white/15 bg-white/5 p-1.5 text-slate-200 hover:text-[#C94A3D] cursor-pointer"
                        aria-label={`Move ${card.word} down`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center">
              <AnchorCard label="Needs Not Met" tone="unmet" />
            </div>
          </div>

          {/* Full Deck Upgrade Gate */}
          <div className="rounded-3xl border-2 border-[#f08d27]/55 bg-gradient-to-br from-[#122b45] via-[#0c2035] to-[#091829] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#f08d27]">
                <Lock className="w-3.5 h-3.5" />
                40 more cards and the full workspace
              </span>
              <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                {lowestWord
                  ? `Would ${lowestWord} still make your Top 5?`
                  : 'Would these 3 still make your Top 5?'}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {lowestWord
                  ? `You picked 3 out of 10 cards so far, and ${lowestWord} landed under Needs Not Met. The other 40 cards are where you find out what it's competing with.`
                  : 'You picked 3 out of 10 cards so far. The other 40 cards are where you find out what those priorities are competing with.'}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {/* $29 Digital */}
              <div className="rounded-2xl border border-white/15 bg-[#091a2c] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h4 className="font-[var(--font-display)] text-lg font-bold text-white">
                      {COMMERCE_CONFIG.offers.clarityToolkit.name}
                    </h4>
                    <span className="font-[var(--font-display)] text-2xl font-extrabold text-white">
                      {COMMERCE_CONFIG.offers.clarityToolkit.price}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                      All 50 Career Cards, write-in cards, and Top 5 stacking
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                      Needs Met map, PNG export, and Live 2-Person Table for Zoom 1:1s
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                      Tools workspace: Top-5 Field Guide, Redesign My Week, Offer Scorecard,
                      Two-Week Test, and AI Prompt Pack
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                      1-Page Career Roadmap (PDF, Markdown, .ics reminders) and all Groove guides
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('toolkit')}
                  className="w-full rounded-full border border-white/20 bg-white/10 py-2.5 text-sm font-semibold text-white hover:bg-white/18 transition-colors cursor-pointer"
                >
                  {COMMERCE_CONFIG.offers.clarityToolkit.cta}
                </button>
              </div>

              {/* $49 Physical + Digital */}
              <div className="rounded-2xl border-2 border-[#f08d27] bg-[#122a43] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#f08d27]">
                        In Stock · Ships in the US
                      </span>
                      <h4 className="font-[var(--font-display)] text-lg font-bold text-white flex items-center gap-1.5">
                        <Package className="w-4 h-4 text-[#f08d27]" />
                        {COMMERCE_CONFIG.offers.physicalDeck.name}
                      </h4>
                    </div>
                    <span className="font-[var(--font-display)] text-2xl font-extrabold text-white">
                      {COMMERCE_CONFIG.offers.physicalDeck.price}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                      Everything in Full Digital ($29) right away, including the Tools workspace
                      and AI Prompt Pack
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                      Physical matte-navy 50-card Groove deck shipped to your door
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                      US shipping included ($20 more than digital on its own)
                    </li>
                    <li className="flex gap-2">
                      <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                      Handy on your desk for 1:1s, mentoring, or kitchen-table talks
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('physical-deck')}
                  className="w-full rounded-full bg-[#f08d27] py-2.5 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
                >
                  {COMMERCE_CONFIG.offers.physicalDeck.cta}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-400">
              <span>One-time purchase. No account or subscription needed.</span>
              <button
                type="button"
                onClick={onUnlockPreview}
                className="inline-flex items-center gap-1 font-mono text-[#64d9ff] hover:underline cursor-pointer"
              >
                Preview full 50-card deck
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
