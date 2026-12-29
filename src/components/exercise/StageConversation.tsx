import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  MessageSquareHeart,
  Share2,
  Users,
} from 'lucide-react';
import { CATEGORY_MAP, CONVERSATION_FRAMEWORK, type CareerCard } from '../../data/deck';
import { encodePartnerShare, resolveCard, type GrooveSessionState } from '../../lib/shareState';
import { sfx } from '../../lib/sfx';
import { StackedDriverCard } from '../CareerCardView';

interface StageConversationProps {
  session: GrooveSessionState;
  onUpdateNote: (cardId: string, field: 'meaning' | 'moveUp', value: string) => void;
  onSpotlightChange?: (slotIndex: number) => void;
  onBackToNeeds: () => void;
  onContinueToRoadmap: () => void;
}

export function StageConversation({
  session,
  onUpdateNote,
  onSpotlightChange,
  onBackToNeeds,
  onContinueToRoadmap,
}: StageConversationProps) {
  const [spotlightIdx, setSpotlightIdx] = useState<number>(0);
  const [roleView, setRoleView] = useState<'explorer' | 'partner'>('explorer');
  const [hidePrivateNotes, setHidePrivateNotes] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeStack = session.topFive[spotlightIdx] ?? session.topFive[0];
  const activeCard = activeStack ? resolveCard(activeStack.topId, session.customCards) : null;
  const activeSubCards = activeStack
    ? activeStack.stackedIds
        .map((id) => resolveCard(id, session.customCards))
        .filter((c): c is CareerCard => Boolean(c))
    : [];
  const activeCat = activeCard ? CATEGORY_MAP[activeCard.category] : null;
  const note = activeCard
    ? session.driverNotes[activeCard.id] ?? { meaning: '', moveUp: '' }
    : { meaning: '', moveUp: '' };

  const copyPartnerLink = async () => {
    const token = encodePartnerShare(session);
    const url = `${window.location.origin}/partner?d=${token}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      window.prompt('Copy Partner View link:', url);
    }
  };

  if (!activeCard || !activeCat || !activeStack) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16 pt-4">
      {/* Header */}
      <div className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f08d27]">
            Step 4 · Past • Future • Present Conversation
          </span>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Spotlight one driver at a time
          </h2>
          <p className="mt-1 text-sm text-slate-300 max-w-2xl">
            Click any of your Top 5 cards to lift it to center stage. Use this on your own to
            prepare, or share a live Partner View link alongside Zoom.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToNeeds}
            className="rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 cursor-pointer"
          >
            ← Back to map
          </button>
          <button
            type="button"
            onClick={() => setHidePrivateNotes((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              hidePrivateNotes
                ? 'border-[#64d9ff]/50 bg-[#64d9ff]/15 text-[#9ee8ff]'
                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            {hidePrivateNotes ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {hidePrivateNotes ? 'Notes hidden (Zoom safe)' : 'Hide notes for Zoom'}
          </button>
          <button
            type="button"
            onClick={copyPartnerLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/10 cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#85B82F]" />
                Partner link copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#f08d27]" />
                Send Partner View
              </>
            )}
          </button>
        </div>
      </div>

      {/* Spotlight Card Selector Row */}
      <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.03] px-4 py-6">
        <div className="flex flex-wrap items-start justify-center gap-4 sm:gap-6">
          {session.topFive.map((stack, idx) => {
            const card = resolveCard(stack.topId, session.customCards);
            if (!card) return null;
            const subs = stack.stackedIds
              .map((id) => resolveCard(id, session.customCards))
              .filter((c): c is CareerCard => Boolean(c));
            const active = idx === spotlightIdx;
            return (
              <div key={card.id} className="flex flex-col items-center gap-2">
                <StackedDriverCard
                  topCard={card}
                  stackedCards={subs}
                  size="xs"
                  highlighted={active}
                  dimmed={!active}
                  onClick={() => {
                    sfx.play('slide');
                    setSpotlightIdx(idx);
                    onSpotlightChange?.(idx);
                  }}
                />
                <span className="font-mono text-[10px] text-slate-400">
                  {stack.metScore >= 68
                    ? 'Mostly Met'
                    : stack.metScore >= 38
                      ? 'Partly Met'
                      : 'Needs Attention'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Role Switcher */}
      <div className="mb-6 flex items-center justify-center sm:justify-start">
        <div className="inline-flex rounded-full border border-white/15 bg-[#091b2d] p-1">
          <button
            type="button"
            onClick={() => setRoleView('explorer')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              roleView === 'explorer'
                ? 'bg-[#f08d27] text-[#081b2e]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <MessageSquareHeart className="w-3.5 h-3.5" />
            Exploring my drivers
          </button>
          <button
            type="button"
            onClick={() => setRoleView('partner')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              roleView === 'partner'
                ? 'bg-[#f08d27] text-[#081b2e]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Manager / Partner prompts
          </button>
        </div>
      </div>

      {/* Main Spotlight Panel */}
      <motion.div
        key={`${activeCard.id}-${roleView}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6 lg:grid-cols-12"
      >
        {/* Left: Spotlight Summary & Past/Future/Present Questions */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-white/12 bg-[#0d243b] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: activeCat.accent }}
                />
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-white">
                  {activeCard.word}
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {activeCat.name}
              </span>
            </div>
            {activeSubCards.length > 0 && (
              <p className="mt-2 text-xs text-slate-300">
                Stacked underneath:{' '}
                <strong className="text-white">
                  {activeSubCards.map((c) => c.word).join(' · ')}
                </strong>
              </p>
            )}
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {activeStack.metScore < 45
                ? `You placed ${activeCard.word} toward "Needs Not Met." Spend extra time on what would move this up even a little over the next 30 days.`
                : `You placed ${activeCard.word} in a healthy spot today. Talk about what keeps it working and how to protect it as your role evolves.`}
            </p>
          </div>

          {/* Past / Future / Present Cards */}
          <div className="grid gap-4">
            {CONVERSATION_FRAMEWORK.phases.map((phase) => (
              <div
                key={phase.id}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h4 className="font-[var(--font-display)] text-base font-bold text-[#f08d27]">
                    {phase.label}
                  </h4>
                  <span className="font-mono text-[11px] text-slate-400">{phase.subtitle}</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-200 leading-relaxed">
                  {phase.questions.map((q) => (
                    <li key={q} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f08d27]/80 shrink-0" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Private Notes (Explorer) OR Coaching Reminders (Partner) */}
        <div className="lg:col-span-5 space-y-5">
          {roleView === 'partner' ? (
            <div className="rounded-2xl border border-[#f08d27]/35 bg-[#12263c] p-6 space-y-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#f08d27]">
                  The Golden Question
                </span>
                <p className="mt-1 font-[var(--font-serif)] text-2xl italic text-white">
                  &ldquo;{CONVERSATION_FRAMEWORK.goldenQuestion}&rdquo;
                </p>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  People often think they are coaching when they are actually giving advice. Stay
                  curious and ask what <strong>{activeCard.word}</strong> means in their words before
                  suggesting solutions.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  4 Partner Reminders
                </p>
                <ul className="space-y-2 text-sm text-slate-200">
                  {CONVERSATION_FRAMEWORK.partnerReminders.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-white/10 pt-4 text-xs text-slate-400 leading-relaxed">
                This is a forward-looking career conversation, not a performance review. Dedicate at
                least 45 minutes and keep compensation talk separate.
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/12 bg-[#0d243b] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#f08d27]">
                  Your Notes for {activeCard.word}
                </span>
                <span className="font-mono text-[10px] text-slate-500">Saved on device</span>
              </div>

              {hidePrivateNotes ? (
                <div className="rounded-xl border border-dashed border-white/15 bg-black/20 p-6 text-center text-xs text-slate-400">
                  Private notes are hidden for screen-sharing. Click <strong>Notes hidden</strong> above to view or edit.
                </div>
              ) : (
                <>
                  <label className="block space-y-1.5 text-xs font-medium text-slate-300">
                    What does &ldquo;{activeCard.word}&rdquo; mean to you right now?
                    <textarea
                      rows={4}
                      value={note.meaning}
                      onChange={(e) => onUpdateNote(activeCard.id, 'meaning', e.target.value)}
                      placeholder={`Write what ${activeCard.word.toLowerCase()} actually looks like in a great week...`}
                      className="w-full rounded-xl border border-white/15 bg-[#08192b] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs font-medium text-slate-300">
                    What would move this card up a little in the next 30 days?
                    <textarea
                      rows={3}
                      value={note.moveUp}
                      onChange={(e) => onUpdateNote(activeCard.id, 'moveUp', e.target.value)}
                      placeholder="One small shift, conversation, or experiment..."
                      className="w-full rounded-xl border border-white/15 bg-[#08192b] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
                    />
                  </label>
                </>
              )}
            </div>
          )}

          {/* Next Step CTA */}
          <div className="rounded-2xl border border-[#f08d27]/35 bg-gradient-to-br from-[#f08d27]/12 to-transparent p-5 space-y-3">
            <h4 className="font-[var(--font-display)] text-base font-bold text-white">
              Turn these insights into experiments
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your Top 5 drivers carry directly into the 1-Page Career Roadmap (Why • What • How +
              Now / Next / Later) with print PDF and calendar reminders.
            </p>
            <button
              type="button"
              onClick={onContinueToRoadmap}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#f08d27] px-5 py-2.5 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
            >
              Build 1-Page Career Roadmap
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
