import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  GripVertical,
  Layers,
  RotateCcw,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORY_MAP, type CareerCard } from '../../data/deck';
import { resolveCard, type DriverStack } from '../../lib/shareState';
import { sfx } from '../../lib/sfx';
import { GrooveMark, TopoOverlay } from '../Brand';
import { CareerCardView } from '../CareerCardView';

const HAND_DEALT_ANGLES = [-1.8, 1.4, -1.1, 1.7];
const HAND_DEALT_X = [-3, 3, -2, 2.5];

function HandDealtStack({
  topCard,
  stackedCards,
  onClick,
  onInspectStack,
}: {
  topCard: CareerCard;
  stackedCards: CareerCard[];
  onClick: () => void;
  onInspectStack: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const visibleSubs = stackedCards.slice(0, 4);
  const peekStep = 19;
  const peekHeight = visibleSubs.length * peekStep;

  return (
    <div
      className="relative inline-flex flex-col items-center"
      style={{ paddingBottom: peekHeight }}
    >
      {visibleSubs.map((sub, idx) => {
        const subCat = CATEGORY_MAP[sub.category];
        const offset = (idx + 1) * peekStep;
        const rot = prefersReducedMotion ? 0 : HAND_DEALT_ANGLES[idx % HAND_DEALT_ANGLES.length];
        const shiftX = prefersReducedMotion ? 0 : HAND_DEALT_X[idx % HAND_DEALT_X.length];
        return (
          <motion.button
            key={sub.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectStack();
            }}
            initial={prefersReducedMotion ? false : { y: -8, opacity: 0 }}
            animate={{ y: 0, x: shiftX, opacity: 0.97, rotate: rot }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 320, damping: 24 }
            }
            className="absolute left-1 right-1 bottom-0 rounded-[11px] paper-texture border shadow-[0_7px_18px_rgba(0,0,0,0.32)] flex items-end justify-center pb-1 px-2 cursor-pointer hover:brightness-105"
            style={{
              height: 48,
              bottom: peekHeight - offset,
              zIndex: 6 - idx,
              borderColor: subCat.accent,
              borderBottomWidth: 3,
            }}
            title={`Stacked under ${topCard.word}: ${sub.word} (click to inspect)`}
          >
            <span
              className="text-[11px] font-semibold truncate max-w-full"
              style={{ color: subCat.accent }}
            >
              {sub.word}
            </span>
          </motion.button>
        );
      })}

      <div className="relative z-10">
        <CareerCardView
          card={topCard}
          size="sm"
          tilt={prefersReducedMotion ? 0 : undefined}
          onClick={onClick}
          showCategoryDot
        />
        {stackedCards.length > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectStack();
            }}
            className="absolute -top-2 -right-2 z-30 inline-flex items-center gap-1 rounded-full bg-[#0d253d] border border-[#f08d27]/70 px-2 py-0.5 text-[10px] font-mono font-medium text-[#ffd09b] shadow-md hover:bg-[#173a5e] transition-colors cursor-pointer"
            title="Inspect or promote stacked cards"
          >
            <Layers className="w-3 h-3 text-[#f08d27]" />
            +{stackedCards.length}
          </button>
        )}
      </div>
    </div>
  );
}

interface StageNarrowTopFiveProps {
  topFive: DriverStack[];
  customCards: Record<string, CareerCard>;
  drawPile: string[];
  currentDrawId: string | null;
  discardedIds: string[];
  onDrawNext: () => void;
  onSwap: (slotIndex: number) => void;
  onStackUnder: (slotIndex: number) => void;
  onDiscardCurrent: () => void;
  onPromoteFromStack: (slotIndex: number, stackedId: string) => void;
  onUnstackCard: (slotIndex: number, stackedId: string) => void;
  onRescueDiscard: (cardId: string) => void;
  onUndoNarrow?: () => void;
  canUndoNarrow?: boolean;
  onBackToSelect: () => void;
  onContinueToNeeds: () => void;
}

type HoverTarget = { slotIdx: number; action: 'swap' | 'stack' } | null;

export function StageNarrowTopFive({
  topFive,
  customCards,
  drawPile,
  currentDrawId,
  discardedIds,
  onDrawNext,
  onSwap,
  onStackUnder,
  onDiscardCurrent,
  onPromoteFromStack,
  onUnstackCard,
  onRescueDiscard,
  onUndoNarrow,
  canUndoNarrow = false,
  onBackToSelect,
  onContinueToNeeds,
}: StageNarrowTopFiveProps) {
  const [shuffling, setShuffling] = useState(true);
  const [inspectSlot, setInspectSlot] = useState<number | null>(null);
  const [showDiscards, setShowDiscards] = useState(false);
  const [hoverTarget, setHoverTarget] = useState<HoverTarget>(null);
  const [isDragging, setIsDragging] = useState(false);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const currentCard = currentDrawId ? resolveCard(currentDrawId, customCards) : null;
  const remainingCount = drawPile.length + (currentCard ? 1 : 0);
  const isComplete = !currentCard && drawPile.length === 0;

  useEffect(() => {
    sfx.play('shuffle');
    const t = window.setTimeout(() => setShuffling(false), 780);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' && !currentCard && drawPile.length > 0) {
        e.preventDefault();
        sfx.play('slide');
        onDrawNext();
      } else if ((e.key === 'd' || e.key === 'D') && currentCard) {
        sfx.play('discard');
        onDiscardCurrent();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && canUndoNarrow && onUndoNarrow) {
        e.preventDefault();
        sfx.play('slide');
        onUndoNarrow();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentCard, drawPile.length, onDrawNext, onDiscardCurrent, canUndoNarrow, onUndoNarrow]);

  const detectDropTarget = (point: { x: number; y: number }): HoverTarget => {
    for (let i = 0; i < slotRefs.current.length; i++) {
      const el = slotRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        point.x >= rect.left - 14 &&
        point.x <= rect.right + 14 &&
        point.y >= rect.top - 14 &&
        point.y <= rect.bottom + 24
      ) {
        const splitY = rect.top + rect.height * 0.56;
        return { slotIdx: i, action: point.y > splitY ? 'stack' : 'swap' };
      }
    }
    return null;
  };

  const handleDrag = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setHoverTarget(detectDropTarget(info.point));
  };

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const target = detectDropTarget(info.point);
    setHoverTarget(null);
    if (!target) return;
    sfx.play('place');
    if (target.action === 'swap') {
      onSwap(target.slotIdx);
    } else {
      onStackUnder(target.slotIdx);
    }
  };

  const handleDraw = () => {
    sfx.play('slide');
    onDrawNext();
  };

  const handleSwap = (slotIdx: number) => {
    sfx.play('place');
    onSwap(slotIdx);
  };

  const handleStack = (slotIdx: number) => {
    sfx.play('place');
    onStackUnder(slotIdx);
  };

  const handleDiscard = () => {
    sfx.play('discard');
    onDiscardCurrent();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16 pt-4">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f08d27]">
            Step 2 · Narrow to your Top 5
          </span>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Compare, swap, or stack similar drivers
          </h2>
          <p className="mt-1 text-sm text-slate-300 max-w-2xl">
            Drag the active card onto any Top 5 slot (upper half to{' '}
            <strong className="text-white">swap</strong>, lower edge to{' '}
            <strong className="text-white">stack underneath</strong>), or use the buttons below
            each card.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {canUndoNarrow && onUndoNarrow && (
            <button
              type="button"
              onClick={() => {
                sfx.play('slide');
                onUndoNarrow();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f08d27]/40 bg-[#f08d27]/10 px-3.5 py-2 text-xs font-medium text-[#ffd09b] hover:bg-[#f08d27]/20 transition-colors cursor-pointer"
              title="Undo last move (Cmd/Ctrl+Z)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={onBackToSelect}
            className="rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
          >
            ← Edit 15 picks
          </button>
          <button
            type="button"
            onClick={() => setShowDiscards((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            Discarded ({discardedIds.length})
          </button>
        </div>
      </div>

      {/* Shuffle Intro Overlay */}
      <AnimatePresence>
        {shuffling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="my-14 flex flex-col items-center justify-center gap-4 text-center"
          >
            <div className="relative w-32 h-44 flex items-center justify-center">
              {[0, 1, 2, 3].map((idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    x: [0, idx % 2 === 0 ? -36 : 36, 0],
                    rotate: [0, idx % 2 === 0 ? -12 : 12, 0],
                  }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-xl bg-[#16304a] border border-white/15 shadow-xl overflow-hidden flex items-center justify-center"
                >
                  <TopoOverlay stroke="rgba(240,141,39,0.28)" seed={idx} />
                  <GrooveMark className="w-7 h-7" />
                </motion.div>
              ))}
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27] flex items-center gap-2">
              <Shuffle className="w-3.5 h-3.5" />
              Shuffling your Drivers Pile...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!shuffling && (
        <>
          {/* TOP 5 FACE-UP TABLE */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Your Top 5 Drivers (click a stacked pile to fan it open)
              </span>
              <span className="font-mono text-xs text-slate-400">
                {remainingCount === 0
                  ? 'All cards sorted'
                  : `${remainingCount} card${remainingCount === 1 ? '' : 's'} left to decide`}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 justify-items-center items-start">
              {topFive.map((stack, slotIdx) => {
                const topCard = resolveCard(stack.topId, customCards);
                if (!topCard) return null;
                const subCards = stack.stackedIds
                  .map((id) => resolveCard(id, customCards))
                  .filter((c): c is CareerCard => Boolean(c));
                const cat = CATEGORY_MAP[topCard.category];
                const isTargeted = hoverTarget?.slotIdx === slotIdx;

                return (
                  <div
                    key={`${slotIdx}-${stack.topId}`}
                    ref={(el) => {
                      slotRefs.current[slotIdx] = el;
                    }}
                    className={`relative flex flex-col items-center gap-3 w-full max-w-[172px] rounded-2xl p-2 transition-all ${
                      isTargeted
                        ? 'bg-[#f08d27]/15 ring-2 ring-[#f08d27] scale-[1.03]'
                        : isDragging
                          ? 'ring-1 ring-dashed ring-white/15 bg-white/[0.02]'
                          : ''
                    }`}
                  >
                    {/* Live Drop Zone Hint Badge while dragging */}
                    {isTargeted && (
                      <div className="absolute -top-3 z-40 rounded-full bg-[#f08d27] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#081b2e] shadow-md">
                        {hoverTarget.action === 'swap' ? 'Release to swap' : 'Release to tuck under'}
                      </div>
                    )}

                    <HandDealtStack
                      topCard={topCard}
                      stackedCards={subCards}
                      onClick={() => {
                        if (subCards.length > 0) setInspectSlot(slotIdx);
                      }}
                      onInspectStack={() => setInspectSlot(slotIdx)}
                    />

                    {currentCard ? (
                      <div className="flex flex-col gap-1.5 w-full">
                        <button
                          type="button"
                          onClick={() => handleSwap(slotIdx)}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#f08d27] hover:text-[#081b2e] hover:border-[#f08d27] transition-colors cursor-pointer"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5" />
                          Swap in
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStack(slotIdx)}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
                          title={`Tuck "${currentCard.word}" underneath "${topCard.word}"`}
                        >
                          <Layers className="w-3.5 h-3.5" style={{ color: cat.badgeText }} />
                          Stack under
                        </button>
                      </div>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Driver #{slotIdx + 1}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CHALLENGER DRAW ZONE OR COMPLETION BAR */}
          <div className="mt-7">
            {isComplete ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[#f08d27]/40 bg-gradient-to-r from-[#f08d27]/15 via-[#0e2842] to-[#0e2842] p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#f08d27]">
                    Top 5 Ready
                  </p>
                  <h3 className="mt-0.5 font-[var(--font-display)] text-xl font-bold text-white">
                    Next: map how well each driver is being met today
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Click any stacked pile above to promote a tucked word, or bring any card back from Discarded.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onContinueToNeeds}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#f08d27] px-6 py-3 text-sm font-semibold text-[#081b2e] shadow-lg hover:bg-[#ff9f3c] transition-colors cursor-pointer"
                >
                  Map Needs Met / Not Met
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <div className="rounded-3xl border border-white/12 bg-[#0c2238]/90 p-6 flex flex-col md:flex-row items-center justify-center gap-8">
                {/* Face-down Draw Pile */}
                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    disabled={Boolean(currentCard) || drawPile.length === 0}
                    onClick={handleDraw}
                    className={`relative w-[132px] h-[182px] rounded-[13px] transition-transform ${
                      !currentCard && drawPile.length > 0
                        ? 'cursor-pointer hover:-translate-y-1.5'
                        : 'opacity-55 cursor-default'
                    }`}
                  >
                    {drawPile.length > 2 && (
                      <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-[13px] bg-[#0b1b2b] border border-white/10" />
                    )}
                    {drawPile.length > 1 && (
                      <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-[13px] bg-[#10253a] border border-white/12" />
                    )}
                    <div className="relative w-full h-full rounded-[13px] bg-[#16304a] border border-white/20 shadow-xl overflow-hidden flex flex-col items-center justify-center gap-2 p-3 text-center">
                      <TopoOverlay stroke="rgba(240,141,39,0.28)" seed={4} />
                      <GrooveMark className="relative z-10 w-8 h-8" />
                      <span className="relative z-10 font-mono text-xs font-semibold text-white">
                        {drawPile.length} left
                      </span>
                      {!currentCard && drawPile.length > 0 && (
                        <span className="relative z-10 rounded-full bg-[#f08d27] px-3 py-1 text-[11px] font-semibold text-[#081b2e]">
                          Draw card
                        </span>
                      )}
                    </div>
                  </button>
                  <span className="font-mono text-[11px] text-slate-400">
                    {!currentCard ? 'Click or press Space' : 'Decide active card first'}
                  </span>
                </div>

                {/* Active Draggable Challenger Card */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <AnimatePresence mode="wait">
                    {currentCard ? (
                      <motion.div
                        key={currentCard.id}
                        drag
                        dragSnapToOrigin
                        dragElastic={0.18}
                        onDragStart={() => {
                          setIsDragging(true);
                          sfx.play('slide');
                        }}
                        onDrag={handleDrag}
                        onDragEnd={handleDragEnd}
                        whileDrag={{ scale: 1.07, rotate: 3, zIndex: 60 }}
                        initial={{ opacity: 0, x: -40, rotateY: 160, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        className="relative cursor-grab active:cursor-grabbing touch-none z-40"
                      >
                        <CareerCardView
                          card={currentCard}
                          size="md"
                          highlighted
                          interactive={false}
                          showCategoryDot
                        />
                        <span className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-[#081b2e] border border-white/20 px-2.5 py-0.5 text-[10px] font-mono text-slate-300 shadow">
                          <GripVertical className="w-3 h-3 text-[#f08d27]" />
                          Drag onto Top 5
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty-challenger"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-[156px] sm:w-[172px] h-[214px] sm:h-[236px] rounded-[15px] border-2 border-dashed border-white/15 flex flex-col items-center justify-center p-4 text-center text-xs text-slate-400 gap-2"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          Next Challenger
                        </span>
                        <button
                          type="button"
                          onClick={handleDraw}
                          className="rounded-full bg-[#f08d27] px-4 py-2 text-xs font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
                        >
                          Flip next card
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Decision Guidance & Discard Action */}
                  {currentCard && (
                    <div className="max-w-xs space-y-3 text-center sm:text-left">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#f08d27]">
                          {CATEGORY_MAP[currentCard.category].name}
                        </span>
                        <h3 className="mt-0.5 font-[var(--font-display)] text-lg font-bold text-white">
                          Does <span className="text-[#ffd09b]">{currentCard.word}</span> belong in your Top 5?
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          Drag it onto a card above (upper half swaps, lower edge tucks under), or
                          click <strong>Swap in</strong> / <strong>Stack under</strong>.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleDiscard}
                        className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-rose-500/20 hover:border-rose-400/40 hover:text-rose-200 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Discard {currentCard.word} (D)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Inspect / Fan-Out Stack Modal */}
      <AnimatePresence>
        {inspectSlot !== null && topFive[inspectSlot] && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0e2338] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setInspectSlot(null)}
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#f08d27]">
                Driver Stack #{inspectSlot + 1}
              </span>
              <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
                {resolveCard(topFive[inspectSlot].topId, customCards)?.word}
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Keep the word that fits best on top. You can promote any tucked word or unstack it below.
              </p>

              <div className="mt-4 space-y-2.5">
                {topFive[inspectSlot].stackedIds.length === 0 ? (
                  <p className="text-xs text-slate-400 py-3">No cards stacked underneath yet.</p>
                ) : (
                  topFive[inspectSlot].stackedIds.map((subId) => {
                    const c = resolveCard(subId, customCards);
                    if (!c) return null;
                    const cat = CATEGORY_MAP[c.category];
                    return (
                      <div
                        key={subId}
                        className="flex items-center justify-between rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: cat.accent }}
                          />
                          <span className="font-semibold text-sm text-white">{c.word}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              sfx.play('place');
                              onPromoteFromStack(inspectSlot, subId);
                            }}
                            className="inline-flex items-center gap-1 rounded-full bg-[#f08d27]/20 border border-[#f08d27]/50 px-2.5 py-1 text-[11px] font-semibold text-[#ffd09b] hover:bg-[#f08d27] hover:text-[#081b2e] transition-colors cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                            Make top
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              sfx.play('slide');
                              onUnstackCard(inspectSlot, subId);
                            }}
                            className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-white/10 cursor-pointer"
                          >
                            Unstack
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reversible Discard Drawer */}
      <AnimatePresence>
        {showDiscards && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0e2338] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowDiscards(false)}
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-white">
                Discarded Cards ({discardedIds.length})
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Changed your mind? Send any card back to the front of your Draw Pile.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {discardedIds.length === 0 ? (
                  <p className="text-xs text-slate-400">No discarded cards yet.</p>
                ) : (
                  discardedIds.map((id) => {
                    const c = resolveCard(id, customCards);
                    if (!c) return null;
                    const cat = CATEGORY_MAP[c.category];
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          sfx.play('slide');
                          onRescueDiscard(id);
                          setShowDiscards(false);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg paper-texture px-3 py-1.5 text-xs font-bold shadow-sm hover:brightness-95 cursor-pointer"
                        style={{ color: cat.accent, border: `1px solid ${cat.accent}` }}
                      >
                        <RotateCcw className="w-3 h-3" />
                        {c.word}
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
