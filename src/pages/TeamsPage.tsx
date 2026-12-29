import { ArrowRight, Check, Clock, Compass, HeartHandshake, TrendingUp, Users } from 'lucide-react';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

const FOUR_TRUTHS = [
  {
    num: '01',
    title: 'A career conversation is not a performance review',
    body: 'Performance looks backward at how an employee helped the company. Career looks forward at the person’s desires, energy, and growth. Keep them on separate calendars. Set aside at least 45 minutes, every 6 months (quarterly is better).',
  },
  {
    num: '02',
    title: 'Skip "Where do you see yourself in 5 years?"',
    body: 'Most people answer with a slightly higher job title just to say something. Start with "What matters most in your career right now?" Future ideas get sharper once values are on the table.',
  },
  {
    num: '03',
    title: 'Talk about more than compensation',
    body: 'Pay matters, especially when it is wrong. Past a fair baseline, day-to-day fulfillment comes from autonomy, trust, learning, pace, and impact, things people rarely have shared words to discuss.',
  },
  {
    num: '04',
    title: 'Focus on career experiments, not a rigid plan',
    body: 'Instead of promising a promotion you cannot guarantee, agree on a small 30-day experiment inside their current role: a project slice, a shadow session, or a new skill stretch.',
  },
];

const FOUR_PILLARS = [
  {
    icon: Compass,
    title: 'Foundation',
    body: 'Know what actually drives each person on your team before problems show up.',
  },
  {
    icon: HeartHandshake,
    title: 'Connection',
    body: 'Care about them as a person, not only as a status update on your sprint board.',
  },
  {
    icon: Clock,
    title: 'Progress',
    body: 'Keep regular 1:1s with a shared agenda: current work and growth experiments.',
  },
  {
    icon: TrendingUp,
    title: 'Development',
    body: 'Revisit their Career Roadmap every quarter so promises do not gather dust.',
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
    <div className="table-surface pb-24">
      {/* Header */}
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-20 space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
            For Managers, People Leaders &amp; Offsites
          </span>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.08]">
            Equip every manager to lead a great career conversation in 45 minutes.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Most managers want to support their people; they just do not know where to start.
            Career Cards give both sides a shared vocabulary without months of training or another
            HR software rollout.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenModal('manager-kit')}
              className="rounded-full bg-[#f08d27] px-6 py-3 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
            >
              Get the Manager Kit ($249 · 10 seats)
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('workshop')}
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#64d9ff]" />
              Book a 90-min workshop ($2,500)
            </button>
          </div>
        </div>
      </section>

      {/* 4 Truths */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
            The Manager Playbook
          </span>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold text-white">
            4 truths for career conversations that actually work
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {FOUR_TRUTHS.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-white/10 bg-[#0d2238]/80 p-6 space-y-2.5"
            >
              <span className="font-mono text-xs text-[#f08d27]">{item.num}</span>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Manager Conversation Pillars */}
      <section className="border-y border-white/8 bg-[#061524]/70">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
          <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white mb-8">
            Where Career Cards fit in your operating rhythm
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-[#0d2238]/70 p-5 space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#f08d27]" />
                  <h3 className="font-[var(--font-display)] text-base font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How a 45-Minute Team or 1:1 Session Runs */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-16">
        <div className="rounded-3xl border border-white/12 bg-[#0d2339] p-6 sm:p-8 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
              Zero-Friction Rollout
            </span>
            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
              Run your first career conversation this week
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li className="flex gap-2.5">
                <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                <span>
                  <strong>Before the 1:1 (15 min):</strong> Send your direct report{' '}
                  <code className="font-mono text-xs text-[#64d9ff]">meetgroove.com/cards</code>.
                  They sort solo and send you their Partner View link.
                </span>
              </li>
              <li className="flex gap-2.5">
                <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                <span>
                  <strong>During the 1:1 (35 min):</strong> Open their Partner View alongside Zoom.
                  Start with the lowest card and ask <em>&ldquo;Tell me more...&rdquo;</em>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                <span>
                  <strong>Final 10 minutes:</strong> Pick one small 30-day experiment together and
                  put a 30-day check-in on the calendar.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/cards')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f08d27] px-6 py-3 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
            >
              Walk through the cards yourself
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('workshop')}
              className="rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Inquire about a team workshop
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
