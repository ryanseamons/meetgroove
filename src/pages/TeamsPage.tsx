import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  HeartHandshake,
  TrendingUp,
  Users,
} from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

const FOUR_TRUTHS = [
  {
    num: '01',
    title: 'Keep career talks separate from performance reviews',
    body: 'Performance looks backward at how someone helped the company. Career looks forward at their energy, interests, and growth. Keep them on separate calendar invites: 30 to 45 minutes dedicated only to career, every six months or every quarter.',
  },
  {
    num: '02',
    title: 'Skip "Where do you see yourself in five years?"',
    body: 'People usually answer that question with a slightly higher job title just to have something to say. Start with "What matters most in your work right now?" Future roles get much clearer once someone\'s top drivers are on the table.',
  },
  {
    num: '03',
    title: 'Talk about more than compensation',
    body: "Pay matters, especially when it's wrong. Past a fair baseline, day-to-day energy comes from autonomy, trust, learning, pace, and impact: things managers and teammates rarely have shared words to discuss.",
  },
  {
    num: '04',
    title: 'Run small experiments instead of making rigid promises',
    body: "Rather than promising a promotion you can't guarantee, agree on a small two-week or 30-day test inside their current role: a slice of a new project, a shadow session, or a stretch skill.",
  },
];

const FOUR_PILLARS = [
  {
    icon: Compass,
    title: 'Foundation',
    body: 'Know what drives each person on your team before frustration shows up.',
  },
  {
    icon: HeartHandshake,
    title: 'Connection',
    body: 'Make space to check in on the person behind the sprint board.',
  },
  {
    icon: Clock,
    title: 'Progress',
    body: 'Keep regular 1:1s with room for both current work and small growth tests.',
  },
  {
    icon: TrendingUp,
    title: 'Development',
    body: "Revisit their Career Roadmap every quarter so agreements don't gather dust.",
  },
];

export function TeamsPage({
  onNavigate,
  onOpenModal,
}: {
  onNavigate: (path: RoutePath) => void;
  onOpenModal: (topic: ModalTopic) => void;
}) {
  return (
    <div className="bg-[#FAF9F7] text-[#0A1D31] pb-24">
      {/* Header */}
      <section className="border-b border-[#0A1D31]/10 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-20 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
            For Managers, People Leaders &amp; Offsites
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0A1D31] max-w-3xl leading-[1.06]">
            Help every manager lead a better career conversation in 30 to 45 minutes.
          </h1>
          <p className="text-base sm:text-lg text-[#4E6073] max-w-2xl leading-relaxed">
            A lot of managers want to support their people; they just aren&apos;t sure how to start
            the conversation. Career Cards give both sides a shared vocabulary without months of
            training or another HR login to maintain.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenModal('manager-kit')}
              className="rounded-full bg-[#F08D27] px-6 py-3 text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
            >
              Get Manager / Team Kit ($249 · up to 10 people)
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('workshop')}
              className="inline-flex items-center gap-2 rounded-full border border-[#0A1D31]/20 bg-white px-6 py-3 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#B85E0B]" />
              Ask about a 90-min workshop ($2,500+)
            </button>
          </div>
        </div>
      </section>

      {/* 4 Truths */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
            For Managers
          </p>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A1D31]">
            Four things that make career conversations work
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {FOUR_TRUTHS.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 space-y-2.5"
            >
              <span className="font-mono text-xs tabular-nums text-[#B85E0B]">{item.num}</span>
              <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0A1D31]">
                {item.title}
              </h3>
              <p className="text-sm text-[#4E6073] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Manager Conversation Pillars */}
      <section className="border-y border-[#0A1D31]/10 bg-[#F3F1EC]/75">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
          <div className="mb-8 space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              Across the Year
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1D31]">
              Where Career Cards fit in your regular 1:1s
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[#0A1D31]/10 bg-white p-5 space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#B85E0B]" />
                  <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#0A1D31]">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E6073] leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How a 1:1 Session Runs */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-16 space-y-6">
        <div className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              Simple Rollout
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1D31]">
              Run your first career conversation this week
            </h2>
            <ul className="space-y-3 text-sm text-[#26384B]">
              <li className="flex gap-2.5">
                <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0A1D31]">Before the 1:1 (~15 min):</strong> Send your
                  direct report the Career Cards link (
                  <code className="font-mono text-xs text-[#B85E0B]">meetgroove.com/cards</code>).
                  They sort all 50 cards solo and send you their Partner View link (or you can open
                  a Live 2-Person Table together).
                </span>
              </li>
              <li className="flex gap-2.5">
                <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0A1D31]">During the 1:1 (30 to 45 min):</strong> Pull
                  up their Top 5 and Needs Met map alongside your call, or set the physical box on
                  the table. Start with the lowest card and ask{' '}
                  <em>&ldquo;Tell me more...&rdquo;</em>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0A1D31]">Last 10 minutes:</strong> Agree on one small
                  two-week or 30-day experiment together and put a check-in on the calendar.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/cards')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F08D27] px-6 py-3 text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
            >
              Try the cards yourself
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="rounded-full border border-[#0A1D31]/20 bg-white px-6 py-3 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
            >
              Preview the Tools workspace
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('workshop')}
              className="text-center text-xs font-medium text-[#4E6073] hover:text-[#0A1D31] transition-colors cursor-pointer py-1"
            >
              Or ask about a live team workshop ($2,500+) →
            </button>
          </div>
        </div>

        {/* Facilitator & Maker Credibility Card */}
        <div className="rounded-2xl border border-[#0A1D31]/10 bg-[#F3F1EC] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              Led by Ryan Seamons
            </p>
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
              Two decades leading product, learning, and operations teams
            </h3>
            <p className="text-sm text-[#26384B] leading-relaxed">
              I&apos;ve led teams at LinkedIn (on the founding L&amp;D team building what became
              LinkedIn Learning), Degreed, and now Latitude, where I&apos;m COO building AI Dungeon
              and Voyage. Starting in learning and now working in gaming means I spend my career
              thinking about what keeps people engaged. Live 90-minute workshops ($2,500+) give your
              team a fast, practical reset without corporate slide decks.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('workshop')}
              className="rounded-full bg-[#0A1D31] px-5 py-2.5 text-sm font-display font-semibold text-white hover:bg-[#173857] transition-colors cursor-pointer"
            >
              Book a workshop ($2,500+)
            </button>
            <a
              href={COMMERCE_CONFIG.ryanseamonsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 text-xs font-mono text-[#4E6073] hover:text-[#0A1D31] transition-colors"
            >
              ryanseamons.com <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
