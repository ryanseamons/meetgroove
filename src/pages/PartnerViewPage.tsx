import { useMemo, useState } from 'react';
import { Check, ChevronRight, Users } from 'lucide-react';
import { CARD_MAP, CONVERSATION_FRAMEWORK } from '../data/deck';
import { createDemoSession, decodePartnerShare, type GrooveSessionState } from '../lib/shareState';
import { StageNeedsMap } from '../components/exercise/StageNeedsMap';
import type { RoutePath } from '../components/Navbar';

/**
 * Zero-login Partner View opened from a shared `/partner?d=...` URL.
 * Displays the employee's Top 5 stacks + Needs Met/Not Met map cleanly
 * alongside a manager/partner Past • Future • Present coaching drawer.
 */
export function PartnerViewPage({ onNavigate }: { onNavigate: (p: RoutePath) => void }) {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(0);
  const [drawerOpen, setDrawerOpen] = useState(true);

  const decoded = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('d');
    return token ? decodePartnerShare(token) : null;
  }, []);

  const readOnlySession: GrooveSessionState = useMemo(() => {
    if (!decoded) return createDemoSession();
    const base = createDemoSession();
    return {
      ...base,
      stage: 'needs',
      topFive: decoded.stacks.map((s) => ({
        topId: s.t,
        stackedIds: s.s,
        metScore: s.m,
      })),
      whySentence: decoded.why ?? '',
    };
  }, [decoded]);

  const activeStack =
    selectedSlot !== null ? readOnlySession.topFive[selectedSlot] : readOnlySession.topFive[0];
  const activeCard = activeStack ? CARD_MAP[activeStack.topId] : null;

  return (
    <div className="min-h-[calc(100vh-4rem)] table-surface pb-20">
      <div className="border-b border-white/10 bg-[#071626]/85">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f08d27]/20 border border-[#f08d27]/50 px-3 py-1 text-xs font-semibold text-[#ffd09b]">
              <Users className="w-3.5 h-3.5" />
              Partner View (Read-Only)
            </span>
            <p className="text-xs sm:text-sm text-slate-300">
              {decoded
                ? 'Tap any driver card to focus your coaching prompts.'
                : 'Showing a sample Partner View. Sort your own cards to generate a share link.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              {drawerOpen ? 'Hide coaching prompts' : 'Show coaching prompts'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/cards')}
              className="inline-flex items-center gap-1 rounded-full bg-[#f08d27] px-3.5 py-1.5 text-xs font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
            >
              Sort your own <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6">
        <div className={`grid gap-6 ${drawerOpen ? 'lg:grid-cols-12' : ''}`}>
          <div className={drawerOpen ? 'lg:col-span-8' : ''}>
            <StageNeedsMap
              session={readOnlySession}
              readOnly
              selectedSlot={selectedSlot}
              onSelectCard={(idx) => setSelectedSlot(idx)}
              onUpdateScore={() => {}}
              onBackToNarrow={() => {}}
              onContinueToConversation={() => {}}
            />
          </div>

          {drawerOpen && (
            <aside className="lg:col-span-4 space-y-4 pt-4">
              <div className="rounded-2xl border border-[#f08d27]/35 bg-[#0f243a] p-5 space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#f08d27]">
                    Golden Question
                  </span>
                  <p className="mt-1 font-[var(--font-serif)] text-2xl italic text-white">
                    &ldquo;{CONVERSATION_FRAMEWORK.goldenQuestion}&rdquo;
                  </p>
                  {activeCard && (
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      Spotlighted driver: <strong className="text-white">{activeCard.word}</strong>.
                      Ask what <em>{activeCard.word}</em> means in their words before offering ideas.
                    </p>
                  )}
                </div>

                <div className="border-t border-white/10 pt-3 space-y-3">
                  {CONVERSATION_FRAMEWORK.phases.map((p) => (
                    <div key={p.id}>
                      <h4 className="font-[var(--font-display)] text-xs font-bold uppercase tracking-wider text-[#f08d27]">
                        {p.label}
                      </h4>
                      <ul className="mt-1 space-y-1 text-xs text-slate-200 leading-relaxed">
                        {p.questions.map((q) => (
                          <li key={q}>• {q}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-3 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Remember
                  </p>
                  {CONVERSATION_FRAMEWORK.partnerReminders.map((r) => (
                    <p key={r} className="text-xs text-slate-300 flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#85B82F] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </p>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
