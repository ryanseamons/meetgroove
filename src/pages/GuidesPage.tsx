import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Lock, Sparkles } from 'lucide-react';
import { GROOVE_GUIDES, UPCOMING_PREMIUM_RESOURCES } from '../data/guides';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

export function GuidesPage({
  onNavigate,
  onOpenModal,
}: {
  onNavigate: (path: RoutePath) => void;
  onOpenModal: (topic: ModalTopic) => void;
}) {
  const [activeId, setActiveId] = useState(GROOVE_GUIDES[0].id);
  const activeGuide = GROOVE_GUIDES.find((g) => g.id === activeId) ?? GROOVE_GUIDES[0];

  return (
    <div className="table-surface pb-24">
      {/* Header */}
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-18 space-y-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
            Groove Field Guides · Updated 2026
          </span>
          <h1 className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-white max-w-3xl">
            Plain-English guides for the conversations that matter at work
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            No corporate fluff, no personality labels telling you who you are. Practical step-by-step
            playbooks written by Ryan Seamons and refreshed from the original Groove library.
          </p>
        </div>
      </section>

      {/* Main Split Reader */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-10">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Guide Selector Sidebar */}
          <aside className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 px-1">
              4 Core Playbooks
            </p>
            {GROOVE_GUIDES.map((g) => {
              const active = g.id === activeGuide.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setActiveId(g.id);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    active
                      ? 'border-[#f08d27] bg-[#122a43] shadow-lg'
                      : 'border-white/10 bg-[#0d2238]/70 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <span className={active ? 'text-[#f08d27]' : ''}>{g.tag}</span>
                    <span>{g.readTime}</span>
                  </div>
                  <h2 className="mt-1 font-[var(--font-display)] text-base font-bold text-white leading-snug">
                    {g.title}
                  </h2>
                </button>
              );
            })}

            <div className="rounded-2xl border border-white/12 bg-[#0b1f33] p-5 space-y-3 mt-4">
              <p className="font-[var(--font-display)] text-sm font-bold text-white">
                Ready to put this on the table?
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Try the free 10-card taste, or unlock all 50 cards and the interactive Roadmap.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/cards')}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#f08d27] px-4 py-2 text-xs font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
              >
                Open Career Cards <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>

          {/* Active Guide Reader */}
          <article className="lg:col-span-8 rounded-3xl border border-white/12 bg-[#0c2136] p-6 sm:p-10 space-y-8 shadow-2xl">
            <header className="border-b border-white/10 pb-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                <BookOpen className="w-3.5 h-3.5 text-[#f08d27]" />
                <span className="text-[#f08d27]">{activeGuide.tag}</span>
                <span>·</span>
                <span>{activeGuide.readTime}</span>
              </div>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeGuide.title}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">{activeGuide.subtitle}</p>
              <p className="font-mono text-[11px] text-slate-500">{activeGuide.updatedNote}</p>
            </header>

            <div className="space-y-8">
              {activeGuide.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3.5">
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 28)}
                      className="font-[var(--font-serif)] text-base sm:text-[17px] text-slate-200 leading-[1.8]"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {sec.bullets.map((b) => (
                        <li
                          key={b.slice(0, 24)}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.callout && (
                    <div className="rounded-xl border-l-2 border-[#f08d27] bg-white/[0.04] px-5 py-4 text-sm text-slate-200 leading-relaxed">
                      {sec.callout}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Paid Deep-Dive Library Preview ("16Personalities-Style" Depth) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20">
        <div className="rounded-3xl border border-white/12 bg-[#0b1e32] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#f08d27]">
                <Lock className="w-3.5 h-3.5" />
                Included &amp; Expanding in the Career Clarity Toolkit
              </span>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                Deep playbooks built for real career moments
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Sorting your Top 5 is the starting line. These deeper resources turn your drivers
                into scripts, scorecards, and 30-day experiments when the stakes are real.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenModal('toolkit')}
                className="rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 cursor-pointer"
              >
                Digital Toolkit ($29)
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('physical-deck')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f08d27] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Physical Deck + Digital ($49)
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_PREMIUM_RESOURCES.map((res) => (
              <div
                key={res.num}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2"
              >
                <span className="font-mono text-xs text-[#f08d27]">{res.num}</span>
                <h3 className="font-[var(--font-display)] text-base font-bold text-white">
                  {res.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{res.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
