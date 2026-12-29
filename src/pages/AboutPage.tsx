import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

const PRICING_SUMMARY = [
  {
    name: '10-Card Sample',
    price: '$0',
    detail: '~2 minutes, no sign-in. Pick 3 cards and map Needs Met vs. Needs Not Met.',
  },
  {
    name: 'Full Digital',
    price: '$29 one-time',
    detail:
      'All 50 cards + write-ins, Top 5 stacking, Needs Met map, Live 2-Person Table, interactive /tools workspace, written guides, and the Bring-Your-Own-AI prompt pack.',
  },
  {
    name: 'Physical Deck + Full Digital',
    price: '$49',
    detail: 'Matte-navy box in stock (US shipping included) plus everything in Full Digital.',
  },
  {
    name: 'Manager / Team Kit',
    price: '$249',
    detail: 'One-time for up to 10 people (10 Full Digital seats + manager 1:1 scripts).',
  },
  {
    name: 'Live Team Workshops',
    price: '$2,500+',
    detail: '90-minute facilitated sessions for teams and offsites.',
  },
];

export function AboutPage({
  onNavigate,
  onOpenModal,
}: {
  onNavigate: (path: RoutePath) => void;
  onOpenModal: (topic: ModalTopic) => void;
}) {
  return (
    <div className="bg-[#F4EFE6] text-[#0D1F33] pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="space-y-3 border-b border-[#0D1F33]/12 pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
            2020 to 2026
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.1]">
            The story behind Groove
          </h1>
        </div>

        <div className="space-y-5 font-serif text-lg text-[#243649] leading-[1.82]">
          <p>
            I started Groove in 2020 with a pretty straightforward frustration: too many smart,
            capable people were unhappy at work, and almost nobody was having honest conversations
            about why.
          </p>
          <p>
            Drawing from established card-sort traditions (including Knowdell Career Values,
            Stanford Values, and Instructure Drivers), we tested 50 single-word career drivers with
            over a hundred employees, managers, and HR leaders. Then we printed physical matte-navy
            decks and paired them with what other card sorts left out: a Past / Future / Present
            conversation guide and a 1-page Career Roadmap built around small experiments.
          </p>
          <blockquote className="my-7 rounded-r-xl border-l-2 border-[#B85E0B] bg-[#EDE7DC] py-5 pl-6 pr-5 italic text-[#0D1F33]">
            &ldquo;Our money is on human intelligence, not artificial intelligence, as the solution
            for creating better places to work.&rdquo;
            <span className="mt-2 block not-italic font-mono text-xs text-[#4A5B6E]">
              Original meetgroove.com homepage, September 2020
            </span>
          </blockquote>
          <p>
            That 2020 line still makes me smile. Since then, I became COO and Executive Producer at{' '}
            <a
              href="https://latitude.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0D1F33] font-medium underline underline-offset-4 hover:text-[#B85E0B]"
            >
              Latitude
            </a>
            , where we make AI-native games like AI Dungeon and Voyage. I use AI every day, and I
            believe in that 2020 line even more now.
          </p>
          <p>
            AI can rewrite your resume, brainstorm twenty career tracks, and draft a five-year plan
            in ten seconds. What it can&apos;t do is feel which parts of your week drain you, decide
            whether you&apos;d trade stability for autonomy this year, or look a manager in the eye
            and ask for a change. That&apos;s why there is zero AI inside the Career Cards sort
            itself. The cards stay blank of definitions so you do the thinking first. (Once your
            sort is done, the paid{' '}
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="text-[#0D1F33] font-medium underline underline-offset-4 hover:text-[#B85E0B] cursor-pointer"
            >
              /tools workspace
            </button>{' '}
            includes optional prompts you can copy into your own AI if you want to rehearse a 1:1
            or pressure-test a job offer.)
          </p>
          <p>
            In 2026, I rebuilt Groove so you can try a 10-card sample free in about 2 minutes with
            no sign-in, and pay once if you want the full 50-card system (~15 minutes to sort, 30
            to 45 minutes for a 1:1) or a physical deck mailed to your door.
          </p>
        </div>

        {/* Clear Pricing & What Is Included */}
        <section className="rounded-2xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              What&apos;s Available
            </p>
            <h2 className="font-display text-xl font-bold text-[#0D1F33]">
              Simple one-time pricing, no subscriptions
            </h2>
          </div>
          <dl className="divide-y divide-[#0D1F33]/10">
            {PRICING_SUMMARY.map((item) => (
              <div
                key={item.name}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
              >
                <dt className="font-display font-semibold text-sm text-[#0D1F33] shrink-0">
                  {item.name}{' '}
                  <span className="font-mono text-xs font-normal tabular-nums text-[#B85E0B] ml-1.5">
                    {item.price}
                  </span>
                </dt>
                <dd className="text-sm text-[#4A5B6E] sm:text-right leading-relaxed">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="rounded-xl border border-[#0D1F33]/12 bg-[#EDE7DC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display font-bold text-[#0D1F33]">
              Want to see what else I&apos;m writing or building?
            </p>
            <p className="text-sm text-[#4A5B6E]">
              I also write and build small tools at ryanseamons.com.
            </p>
          </div>
          <a
            href={COMMERCE_CONFIG.ryanseamonsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0D1F33]/20 bg-[#FAF7F0] px-5 py-2.5 text-sm font-medium text-[#0D1F33] hover:border-[#0D1F33] transition-colors shrink-0"
          >
            ryanseamons.com <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/cards')}
            className="inline-flex items-center gap-2 rounded-full bg-[#F08D27] px-6 py-3 text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
          >
            Try 10 cards free
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('physical-deck')}
            className="rounded-full border border-[#0D1F33]/25 bg-[#FAF7F0] px-6 py-3 text-sm font-display font-semibold text-[#0D1F33] hover:border-[#0D1F33] transition-colors cursor-pointer"
          >
            Order physical deck ($49)
          </button>
        </div>
      </div>
    </div>
  );
}
