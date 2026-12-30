import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  MessageSquare,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import { TopoOverlay } from '../components/Brand';
import { HeroCardStage } from '../components/HeroCardStage';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

const HOW_IT_WORKS = [
  {
    num: '01',
    icon: Layers,
    title: 'Pick your Top 5',
    body: 'Sort single-word cards with no definitions printed on them. You decide what each word means.',
  },
  {
    num: '02',
    icon: SlidersHorizontal,
    title: "Map what's met vs. unmet",
    body: "Slide your Top 5 vertically to see where work fits and where it's wearing you down.",
  },
  {
    num: '03',
    icon: MessageSquare,
    title: 'Turn it into an honest 1:1',
    body: 'Bring a one-page map to your manager, or sort together live over Zoom.',
  },
];

const HOME_TOOLS = [
  {
    num: '01',
    title: 'Top-5 Field Guide',
    summary: 'Fed vs. starved notes, tensions, and 1:1 asks for your cards.',
  },
  {
    num: '02',
    title: 'Redesign My Week',
    summary: 'Map weekly hours to your cards and trim low-value blocks.',
  },
  {
    num: '03',
    title: 'Offer & Role Scorecard',
    summary: 'Compare your current job against an offer without guessing unknowns.',
  },
  {
    num: '04',
    title: 'Two-Week Test',
    summary: 'Turn an unmet card into a 14-day test with a reminder.',
  },
  {
    num: '05',
    title: 'AI Prompt Pack',
    summary: 'Copy your sort into prompts for Claude, ChatGPT, or Gemini.',
  },
];

/** Verbatim notes from early 2020 beta sessions */
const ARCHIVE_QUOTES_2020 = [
  {
    quote:
      "I'm not having something else choose for me, I'm actually choosing. This isn't a test telling me who I am. Just sorting the cards created a moment of insight.",
    attribution: 'Product & tech participant, 2020 beta sort',
  },
  {
    quote:
      "I've never thought this deeply about these things. And I've definitely never written it down.",
    attribution: 'Career Cards workshop participant, 2020',
  },
];

export function HomePage({
  onNavigate,
  onOpenModal,
}: {
  onNavigate: (path: RoutePath) => void;
  onOpenModal: (topic: ModalTopic) => void;
}) {
  return (
    <div className="bg-[#FAF9F7] text-[#0A1D31]">
      {/* HERO BAND: MATTE DEEP NAVY TABLETOP */}
      <section className="table-surface relative overflow-hidden bg-[#081B2E] text-[#FAF7F0] border-b border-[#0A1D31]/20">
        <TopoOverlay stroke="rgba(250, 247, 240, 0.055)" seed={1} />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FAF7F0]/70">
                10-card sample free · No sign-in · ~2 min
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] text-[#FAF7F0] leading-[1.05]">
                AI can write a career plan.
                <span className="block text-[#F08D27]">
                  It can&apos;t have the conversation.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#FAF7F0]/80 leading-relaxed max-w-lg">
                Sort 10 cards free in 2 minutes, or all 50 in 15 minutes, so you walk into your
                next 1:1 with clear words.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/cards')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F08D27] px-7 py-3.5 text-sm sm:text-base font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
                >
                  Try 10 cards free
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/tools')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F0]/25 px-6 py-3.5 text-sm sm:text-base font-medium text-[#FAF7F0] hover:bg-[#FAF7F0]/10 transition-colors cursor-pointer"
                >
                  <Wrench className="w-4 h-4 text-[#FAF7F0]/80" />
                  Explore Tools
                </button>
              </div>

              <p className="text-xs font-mono text-[#FAF7F0]/65 leading-relaxed">
                Built by{' '}
                <a
                  href={COMMERCE_CONFIG.ryanseamonsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7F0]/90 underline underline-offset-4 hover:text-[#F08D27]"
                >
                  Ryan Seamons
                </a>{' '}
                · 20 years leading teams at LinkedIn, Degreed, and Latitude.
              </p>
            </motion.div>

            {/* Interactive playable card fan on the matte-navy table */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <HeroCardStage onStartFullDeck={() => onNavigate('/cards')} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 1: HOW CAREER CARDS WORK */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              15-minute sort · 30 to 45 minute 1:1
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0A1D31] leading-[1.1]">
              How Career Cards work
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/cards')}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-sm font-display font-semibold text-[#0A1D31] hover:text-[#B85E0B] transition-colors cursor-pointer"
          >
            Try 10 cards free
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 sm:p-7 shadow-[0_2px_10px_rgba(10,29,49,0.03)] space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#B85E0B] bg-[#F3F1EC] px-2.5 py-1 rounded-full">
                    {step.num}
                  </span>
                  <Icon className="w-4 h-4 text-[#4E6073]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0A1D31]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4E6073] leading-relaxed">{step.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: PHYSICAL DECK + DIGITAL TOOLS */}
      <section className="border-y border-[#0A1D31]/10 bg-[#F3F1EC]/75">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0A1D31]/10 bg-white p-2 shadow-[0_14px_36px_rgba(10,29,49,0.08)]">
                <img
                  src="/images/career-cards-deck.jpg"
                  alt="The physical matte-navy Groove Career Cards box surrounded by topographic white and dark color-coded cards including Integrity, Taking Risks, Collaboration, and Compensation."
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
                  Physical Deck + Full Digital
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0A1D31] leading-[1.1]">
                  Real cards for the table. Digital tools for what comes next.
                </h2>
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-[#26384B]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-1" />
                  <span>
                    50 single-word cards across 5 categories plus Needs Met and Needs Not Met
                    anchors in a matte-navy box.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-1" />
                  <span>
                    In stock and shipped in the US for{' '}
                    <strong className="font-semibold text-[#0A1D31]">$49</strong>, with Full
                    Digital ($29) included.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-1" />
                  <span>
                    Works solo in ~15 minutes, across a conference table, or live with your manager
                    online.
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenModal('physical-deck')}
                  className="rounded-full bg-[#F08D27] px-6 py-3 text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
                >
                  Order physical deck ($49)
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/cards')}
                  className="rounded-full border border-[#0A1D31]/20 bg-white px-5 py-3 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer"
                >
                  Try 10 cards free
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 5 INTERACTIVE TOOLS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              Tools Workspace
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0A1D31] leading-[1.1]">
              5 tools built from your Top 5
            </h2>
            <p className="text-sm sm:text-base text-[#4E6073]">
              Included with Full Digital ($29) and Physical + Digital ($49). Saves locally in your
              browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/tools')}
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#0A1D31]/20 bg-white px-5 py-2.5 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] transition-colors cursor-pointer shrink-0"
          >
            Open Tools
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOME_TOOLS.map((tool) => (
            <button
              key={tool.num}
              type="button"
              onClick={() => onNavigate('/tools')}
              className="group text-left rounded-2xl border border-[#0A1D31]/10 bg-white p-5 space-y-2.5 shadow-[0_2px_10px_rgba(10,29,49,0.03)] hover:border-[#0A1D31]/30 transition-colors cursor-pointer"
            >
              <span className="font-mono text-xs tabular-nums text-[#B85E0B]">{tool.num}</span>
              <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#0A1D31] group-hover:text-[#B85E0B] transition-colors leading-snug">
                {tool.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4E6073] leading-relaxed">{tool.summary}</p>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 4: SIMPLE PRICING */}
      <section id="pricing" className="border-y border-[#0A1D31]/10 bg-[#F3F1EC]/75">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
              No subscriptions · Pay once
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0A1D31] leading-[1.1]">
              Simple one-time pricing
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* Tier 1: Free 10-Card Sample */}
            <div className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                    ~2 minutes · No sign-in
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    10-Card Sample
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0A1D31]">
                      $0
                    </span>
                    <span className="font-mono text-xs text-[#4E6073]">free to try</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#26384B]">
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    10 cards sampled across all 5 categories
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Pick your top 3 drivers
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Map Needs Met vs. Needs Not Met
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/cards')}
                className="w-full rounded-full border border-[#0A1D31]/20 bg-white py-2.5 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] hover:bg-[#FAF9F7] transition-colors cursor-pointer"
              >
                Try 10 cards free
              </button>
            </div>

            {/* Tier 2: Full Digital ($29) */}
            <div className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E6073]">
                    Complete Online Deck
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    Full Digital
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0A1D31]">
                      $29
                    </span>
                    <span className="font-mono text-xs text-[#4E6073]">one-time</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#26384B]">
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    All 50 cards, write-ins &amp; Top 5 stacking
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Needs Met map &amp; Live 2-Person Table
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    All 5 tools in the Tools workspace
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Written guides &amp; AI prompt pack
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('toolkit')}
                className="w-full rounded-full border border-[#0A1D31]/20 bg-white py-2.5 text-sm font-display font-semibold text-[#0A1D31] hover:border-[#0A1D31] hover:bg-[#FAF9F7] transition-colors cursor-pointer"
              >
                Get Full Digital ($29)
              </button>
            </div>

            {/* Tier 3: Physical Deck + Digital ($49) */}
            <div className="rounded-2xl border-2 border-[#0A1D31] bg-white p-6 flex flex-col justify-between gap-6 shadow-[0_8px_24px_rgba(10,29,49,0.06)]">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B85E0B]">
                    In Stock · US Shipping Included
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0A1D31]">
                    Physical Deck + Digital
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0A1D31]">
                      $49
                    </span>
                    <span className="font-mono text-xs text-[#4E6073]">one-time</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#26384B]">
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Matte-navy 50-card box shipped in the US
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Everything in Full Digital ($29) included
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Needs Met &amp; Needs Not Met anchor cards
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Ready for 1:1s, offsites, or kitchen-table talks
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('physical-deck')}
                className="w-full rounded-full bg-[#F08D27] py-2.5 text-sm font-display font-semibold text-[#081B2E] hover:bg-[#E07E1A] transition-colors cursor-pointer"
              >
                Order Physical Deck ($49)
              </button>
            </div>
          </div>

          {/* Compact Teams Strip */}
          <div className="mt-5 rounded-2xl border border-[#0A1D31]/10 bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#26384B]">
              <strong className="font-display font-bold text-[#0A1D31]">
                Buying for a team?
              </strong>{' '}
              Manager Kit ($249 for up to 10 people) or Live Workshops ($2,500+).
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/teams')}
              className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0A1D31] hover:text-[#B85E0B] transition-colors cursor-pointer shrink-0"
            >
              See Teams &amp; Workshops
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHAT PEOPLE SAID IN 2020 */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20 space-y-8">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
            2020 Beta Notes
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1D31]">
            What people said in 2020
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ARCHIVE_QUOTES_2020.map((item) => (
            <blockquote
              key={item.quote}
              className="rounded-2xl border border-[#0A1D31]/10 bg-white p-6 sm:p-7 flex flex-col justify-between gap-4"
            >
              <p className="text-base sm:text-lg text-[#0A1D31] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="font-mono text-xs text-[#4E6073]">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* SECTION 6: BUILT BY RYAN SEAMONS */}
      <section className="border-t border-[#0A1D31]/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B85E0B]">
                About the maker
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0A1D31]">
                Built by Ryan Seamons
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-base sm:text-lg text-[#26384B] leading-relaxed">
                I&apos;ve spent two decades leading product, learning, and operations teams at
                LinkedIn (on the founding L&amp;D team building what became LinkedIn Learning),
                Degreed, and now Latitude, where I&apos;m COO building AI Dungeon and Voyage. I
                started my career in learning and now work in gaming, so I spend all day thinking
                about what engages people. I built Groove because most career tools put people to
                sleep, and the best conversations start with something simple you can put on the
                table.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={COMMERCE_CONFIG.ryanseamonsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0A1D31] underline underline-offset-4 hover:text-[#B85E0B] transition-colors"
                >
                  More writing &amp; projects at ryanseamons.com
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="text-sm font-medium text-[#4E6073] hover:text-[#0A1D31] transition-colors cursor-pointer"
                >
                  Read the full Groove story
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
