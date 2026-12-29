import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Compass,
  Layers,
  MessageSquare,
  SlidersHorizontal,
  Users,
  Wrench,
} from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import { INTERACTIVE_TOOLS_OVERVIEW } from '../data/guides';
import { TopoOverlay } from '../components/Brand';
import { HeroCardStage } from '../components/HeroCardStage';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

const STEPS_OVERVIEW = [
  {
    num: '01',
    icon: Compass,
    title: 'Pick 3 from each category',
    body: 'Work through 50 single-word cards across 5 color-coded categories. There are no definitions printed on the cards, so you decide what each word means to you.',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Narrow and stack to Top 5',
    body: 'Shuffle your 15 picks, lay out 5, and compare the rest one at a time. Swap, discard, or tuck similar words underneath the one that fits best.',
  },
  {
    num: '03',
    icon: SlidersHorizontal,
    title: 'Map Needs Met vs. Not Met',
    body: 'Slide your Top 5 vertically between Needs Met and Needs Not Met. In a couple of minutes, the gap between what matters and how work feels is sitting right in front of you.',
  },
  {
    num: '04',
    icon: MessageSquare,
    title: 'Have the 1:1 conversation',
    body: 'Spend 30 to 45 minutes with your manager, mentor, or partner using Partner View, the Live 2-Person Table, and Past, Future, and Present prompts.',
  },
  {
    num: '05',
    icon: CalendarCheck,
    title: 'Test one small change',
    body: 'Turn an unmet card into a 1-page Roadmap or a reversible 14-day experiment, then drop the check-in dates straight onto your calendar.',
  },
];

/** Archived notes from early 2020 beta sessions and discovery interviews */
const ARCHIVE_NOTES_2020 = [
  {
    quote:
      "I'm not having something else choose for me, I'm actually choosing. This isn't a test telling me who I am. Just sorting the cards created a moment of insight.",
    attribution: 'Product & tech participant, 2020 beta sort',
  },
  {
    quote:
      "There's something playful about lowering the stakes of these conversations. We need simpler, actionable tools that get out of PowerPoint and long books.",
    attribution: 'HR leader, enterprise tech (2020 interview)',
  },
  {
    quote:
      'If I give people one more place they need to login, they are going to punch me in the face.',
    attribution: 'People & L&D leader (2020 discovery note)',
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
    <div className="bg-[#F4EFE6] text-[#0D1F33]">
      {/* HERO BAND: MATTE DEEP NAVY TABLETOP */}
      <section className="table-surface relative overflow-hidden bg-[#081B2E] text-[#FAF7F0] border-b border-[#0D1F33]/20">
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

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.025em] text-[#FAF7F0] leading-[1.06]">
                AI can write your career plan.{' '}
                <span className="italic text-[#F08D27]">
                  It can&apos;t have the conversation for you.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#FAF7F0]/80 leading-relaxed max-w-xl">
                I help run an AI company. This is the part of work I wouldn&apos;t hand to one.
                Try a 10-card sample in about 2 minutes, or sort all 50 Career Cards in ~15
                minutes to name the five things you care about most right now and bring clear words
                to your next 1:1.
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
                  onClick={() => onNavigate('/teams')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F0]/25 px-6 py-3.5 text-sm sm:text-base font-medium text-[#FAF7F0] hover:bg-[#FAF7F0]/10 transition-colors cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#FAF7F0]/80" />
                  For managers &amp; teams
                </button>
              </div>

              <p className="text-xs font-mono text-[#FAF7F0]/60">
                Built by{' '}
                <a
                  href={COMMERCE_CONFIG.ryanseamonsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7F0]/90 underline underline-offset-4 hover:text-[#F08D27]"
                >
                  Ryan Seamons
                </a>{' '}
                (COO at Latitude, formerly Degreed &amp; LinkedIn Learning)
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

      {/* CHAPTER 01: WHY CARDS (WARM EDITORIAL PAPER) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
              01 / Why Cards
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.14]">
              &ldquo;Where do you see yourself in five years?&rdquo; is the wrong place to start.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 font-serif text-lg text-[#243649] leading-[1.75]">
            <p>
              Everyone on your team wanted to be there when they signed their offer. When someone
              loses energy or quietly starts looking around, the issue is rarely perks or another
              piece of HR software. Usually neither of you has had an honest conversation about
              what changed.
            </p>
            <p>
              Five-year job titles were hard enough to guess in 2020. With AI reshaping roles every
              few months, asking for a five-year title puts people on the spot to make something
              up. What stays steadier is what motivates someone right now:{' '}
              <strong className="font-semibold text-[#0D1F33]">
                autonomy or stability, learning or impact, collaboration or freedom.
              </strong>
            </p>
            <p>
              Groove gives you a tactile card sort and a plain conversation guide with no HR login.
              It puts the employee in charge of the words and gives even a busy, first-time manager
              a clear way to listen.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 02: HOW IT WORKS (WARM TINTED PAPER) */}
      <section className="border-y border-[#0D1F33]/12 bg-[#EDE7DC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
              02 / How It Works
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.14]">
              Sort in ~15 minutes. Have the 1:1 in 30 to 45.
            </h2>
            <p className="text-base text-[#4A5B6E] leading-relaxed">
              Start with a 2-minute 10-card sample to see how it feels, or work through all 50
              cards to map your Top 5.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {STEPS_OVERVIEW.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[#0D1F33]/10 pb-3">
                      <span className="font-mono text-xs tabular-nums text-[#B85E0B]">
                        {step.num}
                      </span>
                      <Icon className="w-4 h-4 text-[#4A5B6E]" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0D1F33] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#4A5B6E] leading-relaxed">{step.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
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
              onClick={() => onNavigate('/tools')}
              className="text-sm font-medium text-[#0D1F33] underline underline-offset-4 hover:text-[#B85E0B] transition-colors cursor-pointer"
            >
              Preview the interactive tools
            </button>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: PHYSICAL DECK + DIGITAL (WARM EDITORIAL PAPER) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-2 shadow-[0_18px_40px_rgba(13,31,51,0.10)]">
              <img
                src="/images/career-cards-deck.jpg"
                alt="The physical matte-navy Groove Career Cards box surrounded by topographic white and dark color-coded cards including Integrity, Taking Risks, Collaboration, and Compensation."
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
              03 / Physical + Digital
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.14]">
              Made for a table first. Rebuilt to work on screen too.
            </h2>
            <p className="text-base text-[#243649] leading-relaxed">
              We originally designed Groove as a matte-navy box you can set on a conference table
              or kitchen table: 50 clean words across 5 color-coded categories, plus two anchor
              cards (<em>Needs Met</em> and <em>Needs Not Met</em>).
            </p>
            <p className="text-base text-[#243649] leading-relaxed">
              The digital deck keeps the mechanics that made the physical cards work: forced
              trade-offs, tuck-under stacking, continuous placement, and blank definitions. Want a
              physical box in your hands? Decks are in stock for{' '}
              <strong className="font-semibold text-[#0D1F33]">$49</strong>, with US shipping and
              everything in Full Digital ($29) included.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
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
                className="text-sm font-medium text-[#0D1F33] underline underline-offset-4 hover:text-[#B85E0B] transition-colors cursor-pointer"
              >
                Try 10 cards online first
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 04: INTERACTIVE /tools WORKSPACE PREVIEW (WARM TINTED PAPER) */}
      <section className="border-y border-[#0D1F33]/12 bg-[#EDE7DC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
                04 / Interactive Tools Workspace
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.14]">
                What happens after you pick your Top 5
              </h2>
              <p className="text-base text-[#4A5B6E] leading-relaxed">
                Full Digital ($29) and Physical Deck + Full Digital ($49) include an interactive
                workspace that reads directly from your saved Top 5 and Needs Met map in your
                browser. No static PDFs sitting in a Downloads folder, and no account required.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#0D1F33]/25 bg-[#FAF7F0] px-5 py-2.5 text-sm font-display font-semibold text-[#0D1F33] hover:border-[#0D1F33] transition-colors cursor-pointer shrink-0"
            >
              <Wrench className="w-4 h-4 text-[#B85E0B]" />
              Open the Tools workspace
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {INTERACTIVE_TOOLS_OVERVIEW.map((tool) => (
              <div
                key={tool.num}
                className="rounded-xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-5 space-y-2.5"
              >
                <span className="font-mono text-xs tabular-nums text-[#B85E0B]">{tool.num}</span>
                <h3 className="font-display text-base font-bold text-[#0D1F33] leading-snug">
                  {tool.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5B6E] leading-relaxed">{tool.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 05: ARCHIVED 2020 NOTES (QUIET EDITORIAL BLOCK, NOT SAAS TESTIMONIALS) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
              05 / 2020 Field Notes
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.16]">
              Notes from people who tried the cards in 2020
            </h2>
            <p className="text-sm text-[#4A5B6E] leading-relaxed">
              Before printing the first boxes, I ran early card-sort sessions and discovery
              interviews with employees, managers, and HR leaders. A few remarks from those 2020
              beta notes stuck with me.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#0D1F33]/12 border-y border-[#0D1F33]/12">
            {ARCHIVE_NOTES_2020.map((item) => (
              <blockquote key={item.quote} className="py-6 space-y-2">
                <p className="font-serif text-lg sm:text-xl text-[#0D1F33] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="font-mono text-xs text-[#4A5B6E]">{item.attribution}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 06: SIMPLE PRICING (WARM TINTED PAPER) */}
      <section id="pricing" className="border-t border-[#0D1F33]/12 bg-[#EDE7DC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B85E0B]">
              06 / Pricing · One-Time, No Subscriptions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#0D1F33] leading-[1.14]">
              Try 10 cards free. Pay once if you want the full 50-card system or the box.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Tier 1: Free 10-Card Sample */}
            <div className="rounded-xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B6E]">
                    ~2-Minute Sample
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0D1F33]">
                    10-Card Sample
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0D1F33]">
                      $0
                    </span>
                    <span className="font-mono text-xs text-[#4A5B6E]">no sign-in</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#243649]">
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
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    See how blank-definition cards feel
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/cards')}
                className="w-full rounded-full border border-[#0D1F33]/25 bg-transparent py-2.5 text-sm font-display font-semibold text-[#0D1F33] hover:border-[#0D1F33] hover:bg-[#0D1F33]/5 transition-colors cursor-pointer"
              >
                Try 10 cards free
              </button>
            </div>

            {/* Tier 2: Full Digital ($29) */}
            <div className="rounded-xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B6E]">
                    Full Digital
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0D1F33]">
                    Full Digital
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0D1F33]">
                      $29
                    </span>
                    <span className="font-mono text-xs text-[#4A5B6E]">one-time</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#243649]">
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
                    Interactive /tools workspace &amp; 1-page Roadmap
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Written guides &amp; Bring-Your-Own-AI prompt pack
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('toolkit')}
                className="w-full rounded-full border border-[#0D1F33]/25 bg-transparent py-2.5 text-sm font-display font-semibold text-[#0D1F33] hover:border-[#0D1F33] hover:bg-[#0D1F33]/5 transition-colors cursor-pointer"
              >
                Get Full Digital ($29)
              </button>
            </div>

            {/* Tier 3: Physical Deck + Full Digital ($49) */}
            <div className="rounded-xl border-2 border-[#0D1F33] bg-[#FAF7F0] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B85E0B]">
                    In Stock · Ships in the US
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0D1F33]">
                    Physical Deck + Full Digital
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0D1F33]">
                      $49
                    </span>
                    <span className="font-mono text-xs text-[#4A5B6E]">US shipping included</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#243649]">
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Matte-navy 50-card Groove box shipped in the US
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Includes everything in Full Digital ($29)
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

            {/* Tier 4: Manager / Team Kit ($249) + Workshops ($2,500+) */}
            <div className="rounded-xl border border-[#0D1F33]/12 bg-[#FAF7F0] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B6E]">
                    Teams &amp; Offsites
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0D1F33]">
                    Manager / Team Kit
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-[#0D1F33]">
                      $249
                    </span>
                    <span className="font-mono text-xs text-[#4A5B6E]">up to 10 people</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-[#243649]">
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    10 Full Digital seats for your team
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Manager 1:1 scripts &amp; remote facilitation guide
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Optional bulk physical decks shipped to your team
                  </li>
                  <li className="flex gap-2">
                    <Check className="w-4 h-4 text-[#B85E0B] shrink-0 mt-0.5" />
                    Live 90-minute workshops from $2,500
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('manager-kit')}
                  className="w-full rounded-full border border-[#0D1F33]/25 bg-transparent py-2.5 text-sm font-display font-semibold text-[#0D1F33] hover:border-[#0D1F33] hover:bg-[#0D1F33]/5 transition-colors cursor-pointer"
                >
                  Get Manager Kit ($249)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('workshop')}
                  className="w-full text-center text-xs font-medium text-[#4A5B6E] hover:text-[#0D1F33] transition-colors cursor-pointer py-1"
                >
                  Or ask about a live workshop ($2,500+) →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIRST-PERSON BRIDGE TO RYANSEAMONS.COM */}
      <section className="border-t border-[#0D1F33]/12 bg-[#F4EFE6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4A5B6E]">
              Note from Ryan
            </p>
            <p className="text-sm sm:text-base text-[#243649] leading-relaxed">
              I also write and build small tools at{' '}
              <a
                href={COMMERCE_CONFIG.ryanseamonsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0D1F33] underline underline-offset-4 hover:text-[#B85E0B]"
              >
                ryanseamons.com
              </a>
              , mostly about management, product strategy, and building AI games at Latitude.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`${COMMERCE_CONFIG.ryanseamonsUrl}/writing`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0D1F33]/20 bg-[#FAF7F0] px-4 py-2 text-xs font-mono text-[#0D1F33] hover:border-[#0D1F33] transition-colors"
            >
              Read essays on ryanseamons.com <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
