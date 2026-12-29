import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, HelpCircle, Plus, X } from 'lucide-react';
import { CAREER_CARDS, CATEGORIES, type CareerCard, type CategoryId } from '../../data/deck';
import { resolveCard } from '../../lib/shareState';
import { sfx } from '../../lib/sfx';
import { CareerCardView } from '../CareerCardView';

interface StageSelectDriversProps {
  roundIndex: number;
  selectedByCategory: Record<string, string[]>;
  customCards: Record<string, CareerCard>;
  onAddCustomCard: (categoryId: CategoryId, word: string) => void;
  onToggleCard: (categoryId: string, cardId: string, maxAllowed: number) => void;
  onChangeRound: (nextRound: number) => void;
  onFinishSelection: () => void;
}

export function StageSelectDrivers({
  roundIndex,
  selectedByCategory,
  customCards,
  onAddCustomCard,
  onToggleCard,
  onChangeRound,
  onFinishSelection,
}: StageSelectDriversProps) {
  const category = CATEGORIES[roundIndex];
  const customInCat = Object.values(customCards).filter((c) => c.category === category.id);
  const cards = [...CAREER_CARDS.filter((c) => c.category === category.id), ...customInCat];
  const picked = selectedByCategory[category.id] ?? [];
  const [allowFour, setAllowFour] = useState(false);
  const [dealt, setDealt] = useState(false);
  const [showWhyNoDefs, setShowWhyNoDefs] = useState(false);
  const [addingCustom, setAddingCustom] = useState(false);
  const [customWord, setCustomWord] = useState('');

  const maxAllowed = allowFour ? 4 : 3;
  const totalSelected = Object.values(selectedByCategory).reduce((sum, arr) => sum + arr.length, 0);
  const allRoundsReady = CATEGORIES.every((cat) => (selectedByCategory[cat.id]?.length ?? 0) >= 3);

  // Cascade-flip cards from their topographic backs to fronts on each new category round
  useEffect(() => {
    setDealt(false);
    setAllowFour((selectedByCategory[category.id]?.length ?? 0) > 3);
    const t = window.setTimeout(() => {
      setDealt(true);
      sfx.play('fan');
    }, 160);
    return () => window.clearTimeout(t);
  }, [roundIndex, category.id]);

  const handleCardClick = (cardId: string) => {
    const already = picked.includes(cardId);
    if (!already && picked.length >= maxAllowed) {
      sfx.play('discard');
      return;
    }
    sfx.play(already ? 'slide' : 'place');
    onToggleCard(category.id, cardId, maxAllowed);
  };

  const canAdvanceRound = picked.length >= 3;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-28 sm:pb-12 pt-4">
      {/* Category Progress Stepper */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat, idx) => {
            const count = selectedByCategory[cat.id]?.length ?? 0;
            const active = idx === roundIndex;
            const done = count >= 3;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeRound(idx)}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer shrink-0 border ${
                  active
                    ? 'bg-white/12 text-white border-white/25 shadow-sm'
                    : done
                      ? 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                      : 'bg-transparent text-slate-400 border-white/8 hover:text-slate-200'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: cat.accent }}
                />
                <span className="hidden sm:inline">{cat.shortName}</span>
                <span className="sm:hidden">{idx + 1}</span>
                <span
                  className="font-mono text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: done ? `${cat.accent}33` : 'rgba(255,255,255,0.08)',
                    color: done ? cat.badgeText : '#94a3b8',
                  }}
                >
                  {count}/3
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowWhyNoDefs((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Why no definitions?
        </button>
      </div>

      {/* Optional "Why no definitions?" gentle note */}
      <AnimatePresence>
        {showWhyNoDefs && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <div className="relative rounded-xl border border-white/12 bg-white/5 p-4 text-sm text-slate-300 leading-relaxed flex items-start justify-between gap-4">
              <p>
                <strong className="text-white">There are no definitions on the cards on purpose.</strong>{' '}
                Figuring out what <em>Leadership</em>, <em>Freedom</em>, or <em>Impact</em> means
                to you right now is half the point. Pick the words that pull at you, and you&apos;ll
                put them in your own words when you talk them through.
              </p>
              <button
                type="button"
                onClick={() => setShowWhyNoDefs(false)}
                className="text-slate-400 hover:text-white shrink-0 cursor-pointer"
                aria-label="Close note"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Round Header */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: category.accent }}
            />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
              Step 1 · Category {roundIndex + 1} of 5
            </span>
          </div>
          <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {category.name}
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-300">
            {category.description} Pick the <strong className="text-white">3 cards</strong> that
            matter most in your career right now.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-end">
          <button
            type="button"
            onClick={() => setAddingCustom((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#f08d27]/60 hover:text-white transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#f08d27]" />
            Write-in card
          </button>
          {!allowFour && picked.length === 3 && (
            <button
              type="button"
              onClick={() => setAllowFour(true)}
              className="text-xs font-mono text-slate-400 hover:text-[#f08d27] underline underline-offset-4 cursor-pointer"
            >
              Torn? Take 4 and move on
            </button>
          )}
          <div className="rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-right">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Picked this round
            </div>
            <div className="font-[var(--font-display)] text-lg font-bold text-white">
              <span style={{ color: category.badgeText }}>{picked.length}</span>
              <span className="text-slate-500"> / {maxAllowed}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Write-In Custom Card Composer */}
      <AnimatePresence>
        {addingCustom && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              const clean = customWord.trim();
              if (!clean) return;
              sfx.play('place');
              onAddCustomCard(category.id, clean);
              setCustomWord('');
              setAddingCustom(false);
            }}
            className="mb-4 overflow-hidden"
          >
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5 flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-slate-300">
                Missing your word in <strong className="text-white">{category.shortName}</strong>?
              </span>
              <input
                type="text"
                maxLength={24}
                autoFocus
                value={customWord}
                onChange={(e) => setCustomWord(e.target.value)}
                placeholder="e.g. Mentorship, Faith, Remote, Family..."
                className="flex-1 min-w-[180px] rounded-lg border border-white/15 bg-[#08192b] px-3 py-1.5 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#f08d27] px-4 py-1.5 text-xs font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
              >
                Add card
              </button>
              <button
                type="button"
                onClick={() => setAddingCustom(false)}
                className="text-xs text-slate-400 hover:text-white px-2 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* 10-Card Table Spread */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4 justify-items-center py-1">
        {cards.map((card, i) => {
          const isSelected = picked.includes(card.id);
          const isFull = picked.length >= maxAllowed && !isSelected;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 26, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 22,
                delay: i * 0.035,
              }}
            >
              <CareerCardView
                card={card}
                faceDown={!dealt}
                selected={isSelected}
                dimmed={isFull}
                size="md"
                onClick={() => handleCardClick(card.id)}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Persistent Selection Tray & Navigation Bar */}
      <div className="fixed sm:static inset-x-0 bottom-0 z-40 border-t sm:border border-white/12 bg-[#091d32]/95 sm:bg-white/[0.04] backdrop-blur-md sm:rounded-2xl px-4 py-3 sm:mt-5 sm:px-5 sm:py-3.5 shadow-[0_-12px_32px_rgba(0,0,0,0.45)] sm:shadow-none">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Selected Chips */}
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mr-1">
              Drivers ({totalSelected}):
            </span>
            {Array.from({ length: maxAllowed }).map((_, slotIdx) => {
              const cardId = picked[slotIdx];
              const card = cardId ? resolveCard(cardId, customCards) : null;
              return card ? (
                <motion.button
                  key={card.id}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  type="button"
                  onClick={() => handleCardClick(card.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg paper-texture px-2.5 py-1 text-xs font-bold shadow-sm cursor-pointer hover:brightness-95"
                  style={{ color: category.accent, border: `1px solid ${category.accent}` }}
                  title="Click to remove"
                >
                  {card.word}
                  <X className="w-3 h-3 opacity-60" />
                </motion.button>
              ) : (
                <span
                  key={`empty-${slotIdx}`}
                  className="inline-flex items-center justify-center rounded-lg border border-dashed border-white/20 px-3 py-1 text-xs font-mono text-slate-500"
                >
                  Pick {slotIdx + 1}
                </span>
              );
            })}
          </div>

          {/* Round Controls */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
            {roundIndex > 0 && (
              <button
                type="button"
                onClick={() => onChangeRound(roundIndex - 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}

            {roundIndex < CATEGORIES.length - 1 ? (
              <button
                type="button"
                disabled={!canAdvanceRound}
                onClick={() => onChangeRound(roundIndex + 1)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  canAdvanceRound
                    ? 'bg-[#f08d27] text-[#081b2e] hover:bg-[#ff9f3c] shadow-md cursor-pointer'
                    : 'bg-white/10 text-slate-500 cursor-not-allowed'
                }`}
              >
                Next: {CATEGORIES[roundIndex + 1].shortName}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!allRoundsReady}
                onClick={onFinishSelection}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  allRoundsReady
                    ? 'bg-[#f08d27] text-[#081b2e] hover:bg-[#ff9f3c] shadow-md cursor-pointer'
                    : 'bg-white/10 text-slate-500 cursor-not-allowed'
                }`}
              >
                Shuffle {totalSelected} Drivers to Top 5
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
