import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Wrench } from 'lucide-react';
import { GROOVE_GUIDES, INTERACTIVE_TOOLS_OVERVIEW } from '../data/guides';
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
    <div className="bg-[#FAF9F7] text-[#0A1D31] pb-24">
      {/* Header */}
      <section className="border-b border-[#0A1D31]/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
            Groove Field Guides · Updated 2026
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0A1D31] max-w-3xl leading-[1.08]">
            Plain guides for the conversations that matter at work
          </h1>
          <p className="text-base sm:text-lg text-[#4E6073] max-w-2xl leading-relaxed">
            No corporate fluff and no personality labels telling you who you are. These are the
            step-by-step guides I wrote for Groove, updated for how work looks in 2026.
          </p>
        </div>
      </section>

      {/* Main Split Reader */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-10">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Guide Selector Sidebar */}
          <aside className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4E6073] px-1">
              5 Written Guides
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
                  className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0A1D31] bg-white shadow-[0_6px_18px_rgba(10,29,49,0.06)]'
                      : 'border-[#0A1D31]/10 bg-[#F3F1EC]/70 hover:border-[#0A1D31]/30 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4E6073]">
                    <span className={active ? 'text-[#B85E0B] font-medium' : ''}>{g.tag}</span>
                    <span className="tabular-nums">{g.readTime}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-base font-bold tracking-[-0.02em] text-[#0A1D31] leading-snug">
                    {g.title}
                  </h2>
                </button>
              );
            })}

            <div className="rounded-2xl border border-[#0A1D31]/10 bg-white p-5 space-y-3 mt-4">
              <p className="font-display text-sm font-bold text-[#0A1D31]">
                Ready to put this on the table?
              </p>
              <p className="text-xs text-[#4E6073] leading-relaxed">
                Try the 10-card sample free (~2 minutes, no sign-in), or open the interactive tools
                built around your saved Top 5.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/cards')}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F08D27] px-4 py-2 text-xs font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
                >
                  Try 10 cards free <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/tools')}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0A1D31]/20 bg-white px-4 py-2 text-xs font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
                >
                  Open Tools workspace
                </button>
              </div>
            </div>
          </aside>

          {/* Active Guide Reader */}
          <article className="lg:col-span-8 rounded-2xl border border-[#0A1D31]/10 bg-white p-6 sm:p-10 space-y-8 shadow-[0_8px_24px_rgba(10,29,49,0.04)]">
            <header className="border-b border-[#0A1D31]/10 pb-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4E6073]">
                <BookOpen className="w-3.5 h-3.5 text-[#B85E0B]" />
                <span className="uppercase tracking-[0.12em] text-[#B85E0B]">
                  {activeGuide.tag}
                </span>
                <span>·</span>
                <span className="tabular-nums">{activeGuide.readTime}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A1D31] tracking-[-0.03em] leading-[1.12]">
                {activeGuide.title}
              </h2>
              <p className="text-base text-[#4E6073] leading-relaxed">{activeGuide.subtitle}</p>
              <p className="font-mono text-[11px] text-[#4E6073]/80">{activeGuide.updatedNote}</p>
            </header>

            <div className="space-y-8">
              {activeGuide.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3.5">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 32)}
                      className="font-serif text-base sm:text-[17.5px] text-[#26384B] leading-[1.82]"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {sec.bullets.map((b) => (
                        <li
                          key={b.slice(0, 28)}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-[#26384B] leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.callout && (
                    <div className="rounded-xl border-l-2 border-[#B85E0B] bg-[#F3F1EC] px-5 py-4 text-sm sm:text-[15px] text-[#0A1D31] leading-relaxed">
                      {sec.callout}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Practical Next Step Footer */}
            <footer className="border-t border-[#0A1D31]/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#4E6073] leading-relaxed max-w-lg">
                {activeGuide.nextStep.prompt}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(activeGuide.nextStep.target)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F08D27] px-5 py-2.5 text-xs sm:text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer shrink-0"
              >
                {activeGuide.nextStep.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </footer>
          </article>
        </div>
      </section>

      {/* Interactive Tools Workspace Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="rounded-2xl border border-[#0A1D31]/10 bg-[#F3F1EC] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
                <Wrench className="w-3.5 h-3.5" />
                Inside the Tools Workspace
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1D31] leading-tight">
                Interactive tools built around your Top 5
              </h2>
              <p className="text-sm sm:text-base text-[#4E6073] leading-relaxed">
                Included in Full Digital ($29) and Physical Deck + Full Digital ($49). Everything
                reads directly from your saved Top 5 and Needs Met map in your browser, with no
                static worksheets to print unless you want to.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/tools')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F08D27] px-5 py-2.5 text-xs sm:text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
              >
                Open Tools workspace
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('toolkit')}
                className="rounded-full border border-[#0A1D31]/20 bg-white px-4 py-2.5 text-xs sm:text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
              >
                Full Digital ($29)
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('physical-deck')}
                className="rounded-full border border-[#0A1D31]/20 bg-white px-4 py-2.5 text-xs sm:text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
              >
                Physical + Digital ($49)
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {INTERACTIVE_TOOLS_OVERVIEW.map((tool) => (
              <div
                key={tool.num}
                className="rounded-2xl border border-[#0A1D31]/10 bg-white p-5 space-y-2"
              >
                <span className="font-mono text-xs tabular-nums text-[#B85E0B]">{tool.num}</span>
                <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#0A1D31] leading-snug">
                  {tool.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4E6073] leading-relaxed">{tool.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
