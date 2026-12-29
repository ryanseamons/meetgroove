import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarPlus,
  Check,
  Copy,
  Download,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Star,
  Trash2,
  Wrench,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  ROADMAP_OUTCOME_EXAMPLES,
  ROADMAP_WHY_PROMPTS,
  VETTING_CHECKS,
} from '../../data/deck';
import { buildRoadmapCalendarIcs, buildRoadmapMarkdown } from '../../lib/ics';
import { resolveCard, type GrooveSessionState, type RoadmapExperiment } from '../../lib/shareState';
import { GrooveMark } from '../Brand';

interface StageRoadmapProps {
  session: GrooveSessionState;
  onUpdateWhy: (value: string) => void;
  onAddBrainstorm: (text: string) => void;
  onToggleCircle: (id: string) => void;
  onDeleteBrainstorm: (id: string) => void;
  onUpdateExperiment: (id: string, patch: Partial<RoadmapExperiment>) => void;
  onToggleVetting: (id: string, key: keyof RoadmapExperiment['checks']) => void;
  onBackToConversation: () => void;
  onOpenTools?: () => void;
}

export function StageRoadmap({
  session,
  onUpdateWhy,
  onAddBrainstorm,
  onToggleCircle,
  onDeleteBrainstorm,
  onUpdateExperiment,
  onToggleVetting,
  onBackToConversation,
  onOpenTools,
}: StageRoadmapProps) {
  const [draftIdea, setDraftIdea] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(7 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const circledCount = session.brainstormItems.filter((b) => b.circled).length;

  const submitIdea = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftIdea.trim();
    if (!trimmed) return;
    onAddBrainstorm(trimmed);
    setDraftIdea('');
  };

  const downloadIcs = () => {
    const ics = buildRoadmapCalendarIcs(session);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'groove-career-roadmap-checkins.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadMarkdown = () => {
    const md = buildRoadmapMarkdown(session);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'career-roadmap.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyMarkdown = async () => {
    const md = buildRoadmapMarkdown(session);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2400);
    } catch {
      downloadMarkdown();
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 pt-4">
      {/* Screen Header & Export Actions */}
      <div className="no-print mb-7 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f08d27]">
            Step 5 · Your 1-Page Career Roadmap
          </span>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Create hypotheses and test them
          </h2>
          <p className="mt-1 text-sm text-slate-300 max-w-2xl">
            Skip rigid five-year plans. Use <strong>Why, What, and How</strong> alongside{' '}
            <strong>Now, Next, and Later</strong> to turn your Top 5 drivers into small, low-risk
            career experiments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackToConversation}
            className="rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 cursor-pointer"
          >
            ← Conversation
          </button>
          <button
            type="button"
            onClick={copyMarkdown}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/10 cursor-pointer"
          >
            {copiedMd ? <Check className="w-3.5 h-3.5 text-[#85B82F]" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedMd ? 'Copied Markdown' : 'Copy Markdown'}
          </button>
          <button
            type="button"
            onClick={downloadIcs}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/10 cursor-pointer"
            title="Downloads 3-day, 1-week, 1-month, and 3-month calendar check-ins"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#f08d27]" />
            Calendar (.ics)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f08d27] px-4 py-2 text-xs font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save 1-Page PDF
          </button>
        </div>
      </div>

      {/* PRINTABLE 1-PAGE ROADMAP SHEET */}
      <div className="print-sheet rounded-3xl border border-white/12 bg-[#0d2339] p-5 sm:p-8 space-y-8 shadow-2xl">
        {/* Print-only header */}
        <div className="hidden print-only border-b border-slate-300 pb-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GrooveMark className="w-5 h-5" />
              <span className="font-bold text-lg text-[#112233]">My 1-Page Career Roadmap</span>
            </div>
            <span className="font-mono text-xs text-slate-500">
              meetgroove.com · {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* SECTION 1: WHY (TOP 5 + SINGLE SENTENCE) */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-white print:text-[#112233]">
              1. Why · My Top 5 Drivers
            </h3>
            <span className="font-mono text-[11px] text-slate-400">
              Carried from your card sort
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {session.topFive.map((stack) => {
              const card = resolveCard(stack.topId, session.customCards);
              if (!card) return null;
              const cat = CATEGORY_MAP[card.category];
              const subs = stack.stackedIds
                .map((id) => resolveCard(id, session.customCards)?.word)
                .filter(Boolean);
              return (
                <div
                  key={card.id}
                  className="rounded-xl paper-texture p-3.5 border shadow-sm text-[#112233]"
                  style={{ borderColor: `${cat.accent}88` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-[var(--font-display)] font-bold text-base"
                      style={{ color: cat.accent }}
                    >
                      {card.word}
                    </span>
                  </div>
                  {subs.length > 0 && (
                    <p className="mt-1 text-[11px] text-slate-600">+ {subs.join(', ')}</p>
                  )}
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${stack.metScore}%`,
                        backgroundColor: stack.metScore >= 65 ? '#6CA13B' : stack.metScore >= 38 ? '#D8833B' : '#C94A3D',
                      }}
                    />
                  </div>
                  <span className="mt-1 block font-mono text-[10px] text-slate-500">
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

          {/* Single Sentence Context */}
          <div className="space-y-2 pt-1">
            <div className="no-print flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-300">
                Write one sentence that captures why these words matter:
              </span>
              {ROADMAP_WHY_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() =>
                    onUpdateWhy(session.whySentence.trim() ? session.whySentence : `${prompt} `)
                  }
                  className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300 hover:border-[#f08d27]/60 hover:text-white cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={session.whySentence}
              onChange={(e) => onUpdateWhy(e.target.value)}
              placeholder="I am most fulfilled when..."
              className="w-full rounded-xl border border-white/15 bg-[#08192b] px-4 py-3 font-[var(--font-serif)] text-base text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none print:bg-white print:text-[#112233] print:border-slate-300"
            />
          </div>
        </section>

        {/* SECTION 2: WHAT (7-MINUTE IDEAL STATE BRAINSTORM) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-2">
            <div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-white print:text-[#112233]">
                2. What · Ideal State Possibilities
              </h3>
              <p className="no-print text-xs text-slate-400">
                Brainstorm freely for 7 minutes, then star up to 5 possibilities to turn into experiments below.
              </p>
            </div>

            {/* Quiet 7-minute timer */}
            <div className="no-print inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#08192b] px-3 py-1.5">
              <span className="font-mono text-sm font-semibold text-[#f08d27] tabular-nums">
                {mins}:{secs}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((v) => !v)}
                className="rounded-full p-1 text-slate-200 hover:bg-white/10 cursor-pointer"
                aria-label={timerRunning ? 'Pause 7-minute timer' : 'Start 7-minute timer'}
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(7 * 60);
                }}
                className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Reset timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <form onSubmit={submitIdea} className="no-print flex gap-2">
            <input
              type="text"
              value={draftIdea}
              onChange={(e) => setDraftIdea(e.target.value)}
              placeholder="A skill to build, a role to explore, a project to lead, a rhythm to protect..."
              className="flex-1 rounded-xl border border-white/15 bg-[#08192b] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/12 px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#f08d27] hover:text-[#081b2e] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </form>

          {/* Example chips when list is small */}
          {session.brainstormItems.length < 3 && (
            <div className="no-print flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono text-slate-500 mr-1">Examples:</span>
              {ROADMAP_OUTCOME_EXAMPLES.slice(0, 5).map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => onAddBrainstorm(ex)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300 hover:border-[#f08d27]/50 hover:text-white cursor-pointer"
                >
                  + {ex}
                </button>
              ))}
            </div>
          )}

          {/* Brainstorm list with Circle/Star top 5 */}
          <div className="flex flex-wrap gap-2">
            {session.brainstormItems.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                Add a few possibilities above. Don&apos;t filter yourself yet.
              </p>
            ) : (
              session.brainstormItems.map((item) => (
                <div
                  key={item.id}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm transition-all ${
                    item.circled
                      ? 'border-[#f08d27] bg-[#f08d27]/15 text-white print:bg-amber-50 print:text-[#112233]'
                      : 'border-white/12 bg-white/[0.03] text-slate-300 print:hidden'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleCircle(item.id)}
                    className="inline-flex items-center gap-1.5 text-left cursor-pointer"
                    title={item.circled ? 'Remove from Top 5' : 'Circle into Top 5 experiments'}
                  >
                    <Star
                      className={`w-3.5 h-3.5 shrink-0 ${
                        item.circled ? 'fill-[#f08d27] text-[#f08d27]' : 'text-slate-500'
                      }`}
                    />
                    <span>{item.text}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteBrainstorm(item.id)}
                    className="no-print text-slate-500 hover:text-rose-300 cursor-pointer"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
          {session.brainstormItems.length > 0 && (
            <p className="no-print font-mono text-[11px] text-slate-400">
              {circledCount} of 5 circled into your experiments table below.
            </p>
          )}
        </section>

        {/* SECTION 3: HOW (VETTED CAREER EXPERIMENTS: NOW / NEXT / LATER) */}
        <section className="space-y-4">
          <div className="border-b border-white/10 pb-2">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-white print:text-[#112233]">
              3. How · Career Experiments (Now • Next • Later)
            </h3>
            <p className="no-print text-xs text-slate-400">
              Pick a small <strong>Now</strong> experiment for the next 30 days instead of making a
              huge bet right away. Toggle the 5 checks to see where you need more information first.
            </p>
          </div>

          {session.experiments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center text-sm text-slate-400">
              Star at least one Ideal State possibility above to build your Now / Next / Later
              experiment rows here.
            </div>
          ) : (
            <div className="space-y-4">
              {session.experiments.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-white/12 bg-[#08192b]/80 p-4 sm:p-5 space-y-4 print:bg-white print:border-slate-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className="font-[var(--font-display)] font-bold text-base text-white print:text-[#112233]">
                      {exp.outcome}
                    </h4>

                    {/* 5 Vetting Checks */}
                    <div className="no-print flex flex-wrap gap-1.5">
                      {VETTING_CHECKS.map((chk) => {
                        const ok = exp.checks[chk.id];
                        return (
                          <button
                            key={chk.id}
                            type="button"
                            onClick={() => onToggleVetting(exp.id, chk.id)}
                            title={`${chk.question} ${chk.tip}`}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono border transition-colors cursor-pointer ${
                              ok
                                ? 'border-[#85B82F]/60 bg-[#85B82F]/18 text-[#b7e272]'
                                : 'border-white/12 bg-white/5 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {ok ? '✓ ' : '? '}
                            {chk.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Now / Next / Later Table */}
                  <div className="grid gap-3 md:grid-cols-3">
                    {(
                      [
                        ['now', 'Now (This Month)', 'One low-risk experiment, conversation, or shadow...'],
                        ['next', 'Next (This Quarter)', 'Next milestone if the Now experiment works...'],
                        ['later', 'Later (This Year)', 'Longer-term direction (stays flexible)...'],
                      ] as const
                    ).map(([field, label, placeholder]) => (
                      <label key={field} className="block space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#f08d27] print:text-slate-600">
                          {label}
                        </span>
                        <textarea
                          rows={3}
                          value={exp[field]}
                          onChange={(e) => onUpdateExperiment(exp.id, { [field]: e.target.value })}
                          placeholder={placeholder}
                          className="w-full rounded-xl border border-white/12 bg-[#0d2238] px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none print:bg-white print:text-[#112233] print:border-slate-300"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Make It Stick Footer */}
        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            <strong className="text-slate-200 print:text-[#112233]">Make it stick:</strong>{' '}
            Calendars beat to-do lists. Check back on this sheet in <strong>3 days</strong>,{' '}
            <strong>1 week</strong>, <strong>1 month</strong>, and <strong>every quarter</strong>.
          </p>
          <button
            type="button"
            onClick={downloadMarkdown}
            className="no-print inline-flex items-center gap-1.5 text-[#f08d27] hover:text-[#ffab52] font-medium cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Download .md
          </button>
        </div>
      </div>

      {/* Next-Step Banner: Interactive /tools Workspace */}
      {onOpenTools && (
        <div className="no-print mt-7 rounded-2xl border border-[#f08d27]/40 bg-gradient-to-r from-[#f08d27]/14 via-[#0e243a] to-[#0e243a] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#f08d27]">
              <Wrench className="w-3.5 h-3.5" />
              Next Step · Interactive Workspace
            </span>
            <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-white">
              Take your Top 5 into the Tools workspace
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Your Top 5 cards are already loaded. Open your Top-5 Field Guide, try Redesign My
              Week, run an Offer Scorecard, set up a Two-Week Test, or grab the AI Prompt Pack.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenTools}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#f08d27] px-5 py-3 text-sm font-semibold text-[#081b2e] shadow-lg hover:bg-[#ff9f3c] transition-colors cursor-pointer"
          >
            Open Tools workspace
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
