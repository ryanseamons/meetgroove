import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import type { RoutePath } from '../components/Navbar';

interface EssayItem {
  id: string;
  date: string;
  title: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
  canonicalUrl?: string;
}

/** Curated from Ryan's verified 2020–2021 Groove essays in ryanseamons-archive */
const GROOVE_ESSAYS: EssayItem[] = [
  {
    id: 'career-question',
    date: 'August 2020',
    title: 'The career question you need to be asking',
    readTime: '4 min read',
    summary:
      'Why "Where do you see yourself in 5 years?" fails both employees and managers and the single question that replaces it.',
    paragraphs: [
      '"Where do you see yourself in 5 years?" is simultaneously the most common and the worst way to begin a career conversation. Many people honestly have no idea. Even for those who think they have an answer, reality changes fast enough that rigid five-year plans break before year two.',
      'I often had a polished answer to that question early in my career. Looking back, I was magnificently wrong. Had I treated that answer as my only compass, I would have walked right past the roles and projects that built my career.',
      'A better way to figure out what to do next starts with a simpler question: What is most important to me in my career right now? Not what title or logo you want, but what attributes of work you actually care about. Autonomy or exploration? Fun or achievement? Inclusion or competition? Reputation or learning?',
      'None of those are right or wrong. Sorting them out loud with someone you trust gives you real words for what you want and a concrete place to start experimenting.',
    ],
  },
  {
    id: 'medieval-city-centers',
    date: 'January 2021',
    title: 'A lesson from medieval city centers about career fulfillment',
    readTime: '5 min read',
    summary:
      'We default to talking about salary because it is easy to compare. Real career fulfillment starts when you can name what you value beyond economics.',
    paragraphs: [
      'Simon Sarris wrote that "rarely today can people verbalize their values in any other terms than the economic." Nowhere is that truer than in career decisions. Base salary, bonus, and equity are simple to quantify and easy to compare.',
      'When I was deciding which MBA program to attend, one school’s average starting salary was over $50k higher than another. Digging deeper, the gap came mostly from investment banking jobs in New York (80-hour weeks when I had three young kids at home). Economic numbers matter, especially as a hygiene factor, but they are only one piece of the puzzle.',
      'Intangibles like flexibility, respect, trust, adventure, autonomy, and courage end up shaping your daily happiness far more than an extra bump in title. Once you have the words for what matters, you can run small career experiments instead of guessing in the dark.',
    ],
  },
  {
    id: 'four-truths',
    date: 'March 2021',
    title: '4 truths for having impactful career conversations',
    readTime: '5 min read',
    summary:
      'Separating performance from career, skipping the 5-year crystal ball, and using a 1-page roadmap of experiments inside your current role.',
    paragraphs: [
      'Your employees are going to grow with or without you. You can either be part of that growth or wave goodbye when they leave for better opportunities.',
      'When I managed a call center of around 80 people, I made a habit of asking managers about what energized them beyond their current role. One call manager told me he was drawn to organizational design and development. I wrote it down and started handing him small org-development projects inside our 80-person group. He solved real problems for the team while practicing the exact work he wanted to do next.',
      'Good career conversations do not require a massive corporate program. They require 45 dedicated minutes separate from performance reviews, genuine curiosity, and a willingness to test small experiments together.',
    ],
  },
];

export function EssaysPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [openId, setOpenId] = useState<string>(GROOVE_ESSAYS[0].id);

  return (
    <div className="table-surface pb-24">
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-18 space-y-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
            Groove Reading Room · Patterns Archive
          </span>
          <h1 className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-white">
            Ideas behind the cards
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Original essays Ryan wrote while building Groove. For all 42+ essays on leadership,
            product strategy, and career design, head to{' '}
            <a
              href={`${COMMERCE_CONFIG.ryanseamonsUrl}/writing`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#64d9ff] underline underline-offset-4"
            >
              ryanseamons.com/writing
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-10 space-y-5">
        {GROOVE_ESSAYS.map((essay) => {
          const isOpen = openId === essay.id;
          return (
            <article
              key={essay.id}
              className="rounded-2xl border border-white/12 bg-[#0d2238]/85 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : essay.id)}
                className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <span>{essay.date}</span>
                    <span>·</span>
                    <span>{essay.readTime}</span>
                  </div>
                  <h2 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white">
                    {essay.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{essay.summary}</p>
                </div>
                <BookOpen
                  className={`w-5 h-5 shrink-0 mt-1 transition-colors ${
                    isOpen ? 'text-[#f08d27]' : 'text-slate-500'
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-white/10 px-6 pb-7 pt-5 space-y-4">
                  {essay.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 24)}
                      className="font-[var(--font-serif)] text-base sm:text-lg text-slate-200 leading-[1.8]"
                    >
                      {p}
                    </p>
                  ))}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-slate-400">
                      Put this idea into practice right now:
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/cards')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f08d27] px-4 py-2 text-xs font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
                    >
                      Try the 15-minute Career Cards
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}

        <div className="pt-6 flex justify-center">
          <a
            href={`${COMMERCE_CONFIG.ryanseamonsUrl}/writing`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-[#64d9ff]/60 hover:text-[#64d9ff] transition-colors"
          >
            Browse all essays on ryanseamons.com
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
