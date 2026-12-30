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
      'All 50 cards + write-ins, Top 5 stacking, Needs Met map, Live 2-Person Table, interactive Tools workspace, written guides, and the Bring-Your-Own-AI prompt pack.',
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
    <div className="bg-[#FAF9F7] text-[#0A1D31] pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="space-y-3 border-b border-[#0A1D31]/10 pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
            2020 to 2026
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0A1D31] leading-[1.08]">
            The story behind Groove
          </h1>
        </div>

        <div className="space-y-5 text-base sm:text-[17px] text-[#26384B] leading-[1.78]">
          <p>
            I&apos;ve spent two decades leading product, learning, and operations teams at LinkedIn
            (on the founding L&amp;D team building what became LinkedIn Learning), Degreed, and now{' '}
            <a
              href="https://latitude.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0A1D31] font-medium underline underline-offset-4 hover:text-[#B85E0B]"
            >
              Latitude
            </a>
            , where I&apos;m COO and Executive Producer building AI Dungeon and Voyage. I started my
            career in learning and now work in gaming, so I spend all day thinking about what
            engages people.
          </p>
          <p>
            I built Groove in 2020 out of a frustration I kept seeing on every team: too many sharp,
            capable people were losing steam at work, most career tools put people to sleep, and
            almost nobody was having plain, honest conversations about what mattered right now.
          </p>
          <p>
            Drawing from established card-sort traditions (including Knowdell Career Values,
            Stanford Values, and Instructure Drivers), we tested 50 single-word career drivers with
            over a hundred employees, managers, and HR leaders. Then we printed physical matte-navy
            decks and paired them with what other card sorts left out: a Past / Future / Present
            conversation guide and a 1-page Career Roadmap built around short experiments.
          </p>
          <blockquote className="my-7 rounded-r-xl border-l-2 border-[#B85E0B] bg-[#F3F1EC] py-5 pl-6 pr-5 italic text-[#0A1D31]">
            &ldquo;Our money is on human intelligence, not artificial intelligence, as the solution
            for creating better places to work.&rdquo;
            <span className="mt-2 block not-italic font-mono text-xs text-[#4E6073]">
              Original meetgroove.com homepage, September 2020
            </span>
          </blockquote>
          <p>
            I use AI every day building games at Latitude, and I stand by that 2020 line even more
            now. AI can rewrite your resume, brainstorm twenty career tracks, and draft a five-year
            plan in ten seconds. What it can&apos;t do is feel which parts of your week drain you,
            decide whether you&apos;d trade stability for autonomy this year, or look a manager in
            the eye and ask for a change.
          </p>
          <p>
            That&apos;s why there is zero AI inside the Career Cards sort itself. The cards stay
            blank of definitions so you do the thinking first. Once your sort is done, the paid{' '}
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="text-[#0A1D31] font-medium underline underline-offset-4 hover:text-[#B85E0B] cursor-pointer"
            >
              Tools workspace
            </button>{' '}
            includes optional prompts you can copy into your own AI if you want to rehearse a 1:1
            or pressure-test a job offer.
          </p>
          <p>
            In 2026, I rebuilt Groove so you can try a 10-card sample free in about 2 minutes with
            no sign-in, and pay once if you want the full 50-card system (~15 minutes to sort, 30
            to 45 minutes for a 1:1) or a physical deck mailed to your door.
          </p>
        </div>

        {/* Clear Pricing & What Is Included */}
        <section className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              What&apos;s Available
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0A1D31]">
              Simple one-time pricing, no subscriptions
            </h2>
          </div>
          <dl className="divide-y divide-[#0A1D31]/10">
            {PRICING_SUMMARY.map((item) => (
              <div
                key={item.name}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
              >
                <dt className="font-display font-semibold text-sm text-[#0A1D31] shrink-0">
                  {item.name}{' '}
                  <span className="font-mono text-xs font-normal tabular-nums text-[#B85E0B] ml-1.5">
                    {item.price}
                  </span>
                </dt>
                <dd className="text-sm text-[#4E6073] sm:text-right leading-relaxed">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="rounded-2xl border border-[#0A1D31]/10 bg-[#F3F1EC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display font-bold text-[#0A1D31]">Built by Ryan Seamons</p>
            <p className="text-sm text-[#4E6073]">
              COO at Latitude (AI Dungeon &amp; Voyage); previously led teams at Degreed and on the
              founding L&amp;D team at LinkedIn building what became LinkedIn Learning. More
              writing &amp; projects at ryanseamons.com.
            </p>
          </div>
          <a
            href={COMMERCE_CONFIG.ryanseamonsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1D31]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#0A1D31] hover:border-[#0A1D31] transition-colors shrink-0"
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
            className="rounded-full border border-[#0A1D31]/20 bg-white px-6 py-3 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
          >
            Order physical deck ($49)
          </button>
        </div>
      </div>
    </div>
  );
}
