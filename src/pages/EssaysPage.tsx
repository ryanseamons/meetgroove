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
}

/** Selected from Ryan's 2020-2021 Groove essays */
const GROOVE_ESSAYS: EssayItem[] = [
  {
    id: 'career-question',
    date: 'August 2020',
    title: 'The career question you need to be asking',
    readTime: '4 min read',
    summary:
      'Why "Where do you see yourself in 5 years?" fails both employees and managers, and the simpler question that replaces it.',
    paragraphs: [
      '"Where do you see yourself in 5 years?" is simultaneously the most common and the worst way to begin a career conversation. Many people honestly have no idea. Even when someone thinks they have an answer, work changes fast enough that rigid five-year plans break before year two.',
      'I often had a polished answer to that question early in my career. Looking back, I was magnificently wrong. If I had treated that answer as my only compass, I would have walked right past the roles and projects that built my career.',
      'A better way to figure out what to do next starts with a simpler question: What is most important to me in my career right now? Forget the job title or company logo for a minute and look at the attributes of work you care about most. Autonomy or exploration? Fun or achievement? Inclusion or competition? Reputation or learning?',
      'None of those are right or wrong. Sorting them out loud with someone you trust gives you clear words for what you want and a concrete place to start experimenting.',
    ],
  },
  {
    id: 'medieval-city-centers',
    date: 'January 2021',
    title: 'A lesson from medieval city centers about career fulfillment',
    readTime: '5 min read',
    summary:
      'We default to talking about salary because it is easy to compare. Deeper career fulfillment starts when you can name what you value beyond economics.',
    paragraphs: [
      'Simon Sarris wrote that "rarely today can people verbalize their values in any other terms than the economic." Nowhere is that truer than in career decisions. Base salary, bonus, and equity are simple to quantify and easy to compare.',
      'When I was deciding which MBA program to attend, one school\'s average starting salary was over $50k higher than another. Digging deeper, the gap came mostly from investment banking jobs in New York (80-hour weeks when I had three young kids at home). Economic numbers matter, especially as a hygiene factor, though they are only one piece of the puzzle.',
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
      'Your employees are going to grow with or without you. You can be part of that growth, or you can wave goodbye when they leave for better opportunities.',
      'When I managed a call center of around 80 people, I made a habit of asking managers about what energized them beyond their current role. One call manager told me he was drawn to organizational design and development. I wrote it down and started handing him small org-development projects inside our 80-person group. He solved tough problems for the team while practicing the exact work he wanted to do next.',
      'Good career conversations don\'t require a massive corporate program. They take 30 to 45 dedicated minutes separate from performance reviews, genuine curiosity, and a willingness to test small experiments together.',
    ],
  },
];

export function EssaysPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [openId, setOpenId] = useState<string>(GROOVE_ESSAYS[0].id);

  return (
    <div className="bg-[#F4EFE6] text-[#0D1F33] pb-24">
      <section className="border-b border-[#0D1F33]/12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-20 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
            Groove Reading Room · 2020 to 2021 Archive
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#0D1F33]">
            Ideas behind the cards
          </h1>
          <p className="text-base sm:text-lg text-[#4A5B6E] max-w-2xl leading-relaxed">
            Essays I wrote while building Groove. For all 42+ essays on leadership, product
            strategy, and career design, head to{' '}
            <a
              href={`${COMMERCE_CONFIG.ryanseamonsUrl}/writing`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0D1F33] font-medium underline underline-offset-4 hover:text-[#B85E0B]"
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
              className="rounded-xl border border-[#0D1F33]/12 bg-[#FAF7F0] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : essay.id)}
                className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-[#EDE7DC]/40 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#4A5B6E]">
                    <span>{essay.date}</span>
                    <span>·</span>
                    <span className="tabular-nums">{essay.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-[26px] font-medium text-[#0D1F33] leading-snug">
                    {essay.title}
                  </h2>
                  <p className="text-sm text-[#4A5B6E] leading-relaxed">{essay.summary}</p>
                </div>
                <BookOpen
                  className={`w-5 h-5 shrink-0 mt-1 transition-colors ${
                    isOpen ? 'text-[#B85E0B]' : 'text-[#4A5B6E]/60'
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#0D1F33]/12 px-6 pb-7 pt-6 space-y-4">
                  {essay.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 28)}
                      className="font-serif text-base sm:text-[17.5px] text-[#243649] leading-[1.82]"
                    >
                      {p}
                    </p>
                  ))}
                  <div className="pt-5 border-t border-[#0D1F33]/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#4A5B6E]">
                      Try the exercise yourself (10-card sample takes ~2 min):
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/cards')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F08D27] px-4 py-2 text-xs font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
                    >
                      Try 10 cards free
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
            className="inline-flex items-center gap-2 rounded-full border border-[#0D1F33]/20 bg-[#FAF7F0] px-5 py-2.5 text-sm font-medium text-[#0D1F33] hover:border-[#0D1F33] transition-colors"
          >
            Browse all essays on ryanseamons.com
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
