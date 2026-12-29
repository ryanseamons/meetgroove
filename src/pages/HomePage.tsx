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
  Sparkles,
  Users,
} from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import { TopoOverlay } from '../components/Brand';
import { HeroCardStage } from '../components/HeroCardStage';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

const STEPS_OVERVIEW = [
  {
    num: '01',
    icon: Compass,
    title: 'Pick 3 from each category',
    body: 'Work through 50 single-word drivers across 5 color-coded categories. No definitions printed on the cards. You decide what each word means to you.',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Narrow & stack to Top 5',
    body: 'Shuffle your 15 picks, lay out 5, and compare the rest one at a time. Swap, discard, or tuck similar words underneath the one that fits best.',
  },
  {
    num: '03',
    icon: SlidersHorizontal,
    title: 'Map Needs Met vs. Not Met',
    body: 'Slide your Top 5 vertically between Needs Met and Needs Not Met. In seconds, the gap between what matters and how work feels is right in front of you.',
  },
  {
    num: '04',
    icon: MessageSquare,
    title: 'Have the real conversation',
    body: 'Share a clean Partner View link alongside Zoom or sit down with your manager using Past, Future, and Present prompts.',
  },
  {
    num: '05',
    icon: CalendarCheck,
    title: 'Leave with small experiments',
    body: 'Build a 1-page Career Roadmap (Why, What, Now / Next / Later), print or save to PDF, and drop the review dates straight onto your calendar.',
  },
];

/** Strictly verified quotes from Ryan's 2020–2021 Groove research & testing archive */
const VERIFIED_QUOTES = [
  {
    quote:
      "I'm not having something else choose for me, I'm actually choosing. This isn't a test telling me who I am—just sorting the cards created a moment of insight.",
    attribution: 'Early card-sort tester, product & tech',
  },
  {
    quote:
      "There's something playful about lowering the stakes of these conversations. We need simpler, actionable tools that get out of PowerPoint and long books.",
    attribution: 'HR leader, enterprise tech',
  },
  {
    quote:
      "If I give people one more place they need to login, they are going to punch me in the face.",
    attribution: 'People & L&D leader during Groove discovery',
  },
  {
    quote:
      "I've never thought this deeply about these things. And I've definitely never written it down.",
    attribution: 'Career Cards workshop participant',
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
    <div className="table-surface">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/8">
        <TopoOverlay stroke="rgba(148, 194, 232, 0.065)" seed={1} />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-slate-200">
                <span className="w-2 h-2 rounded-full bg-[#f08d27]" />
                No HR login · 15-minute interactive card sort
              </div>

              <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] text-white leading-[1.06]">
                AI can write your career plan.{' '}
                <span className="text-[#f08d27]">It can&apos;t have the conversation for you.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                I help run an AI company. This is the part of work I wouldn&apos;t hand to one.
                Sort 50 Career Cards, find the five things you care about most right now, and walk
                into your next 1:1 with clear words and concrete experiments.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/cards')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f08d27] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#081b2e] shadow-[0_12px_28px_rgba(240,141,39,0.28)] hover:bg-[#ff9f3c] transition-all cursor-pointer"
                >
                  Try 10 cards free
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/teams')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#64d9ff]" />
                  For managers &amp; teams
                </button>
              </div>

              <p className="text-xs font-mono text-slate-400">
                Created by{' '}
                <a
                  href={COMMERCE_CONFIG.ryanseamonsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 underline underline-offset-4 hover:text-[#64d9ff]"
                >
                  Ryan Seamons
                </a>{' '}
                (COO @ Latitude · formerly Degreed &amp; LinkedIn Learning)
              </p>
            </motion.div>

            {/* Interactive playable card fan right in the hero */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <HeroCardStage onStartFullDeck={() => onNavigate('/cards')} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* MANIFESTO: WHY NOT "WHERE DO YOU SEE YOURSELF IN 5 YEARS?" */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
              The Problem
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              &ldquo;Where do you see yourself in five years?&rdquo; is the wrong place to start.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base text-slate-300 leading-relaxed">
            <p>
              Everyone who works on your team chose to be there when they signed their offer. When
              people lose energy or quietly start looking around, the problem is rarely perks or
              software. It is that neither of you has had an honest conversation about what changed.
            </p>
            <p>
              Five-year job titles were already hard to predict in 2020. With AI reshaping roles
              every six months, asking for a five-year title puts people on the spot to make
              something up. What actually holds steady is what motivates someone:{' '}
              <strong className="text-white">
                autonomy or stability, learning or impact, collaboration or freedom.
              </strong>
            </p>
            <p>
              Groove is not another HR platform with another login. It is a simple, tactile card
              sort and conversation guide that puts the employee in the driver&apos;s seat and makes
              even a busy, first-time manager a better listener.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (5 STEPS) */}
      <section className="border-y border-white/8 bg-[#061524]/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
              How Career Clarity Works
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
              From vague frustration to a 1-page plan in under an hour
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {STEPS_OVERVIEW.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl border border-white/10 bg-[#0d2238]/80 p-5 flex flex-col justify-between gap-4 hover:border-white/20 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#f08d27]">{step.num}</span>
                      <Icon className="w-4 h-4 text-slate-400" />
                    </div>
                    <h3 className="font-[var(--font-display)] text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/cards')}
              className="inline-flex items-center gap-2 rounded-full bg-[#f08d27] px-6 py-3 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Try the interactive deck now
            </button>
          </div>
        </div>
      </section>

      {/* REAL PHYSICAL DECK SECTION (Original 2000x1600 Shoot) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
              <img
                src="/images/career-cards-deck.jpg"
                alt="The physical matte-navy Groove Career Cards box surrounded by topographic white and dark color-coded cards including Integrity, Taking Risks, Collaboration, and Compensation."
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
              Physical + Digital
            </span>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Born as a physical deck. Rebuilt to feel just as real on screen.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              We originally designed Groove as a matte-navy topographic card box you could set on a
              conference table with 50 clean words, 5 color-coded categories, and two anchor cards
              (<em>Needs Met</em> and <em>Needs Not Met</em>).
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              The digital version keeps every mechanic that made the physical cards work: forced
              trade-offs, tuck-under stacking, continuous spatial placement, and zero rigid test
              labels. Want a real deck in your hands for your desk, kitchen table, or next 1:1?
              Physical decks are in stock now for <strong>$49</strong> (shipping and the full $29
              digital toolkit included).
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal('physical-deck')}
                className="rounded-full bg-[#f08d27] px-5 py-2.5 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
              >
                Order the physical deck ($49)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/cards')}
                className="text-sm font-medium text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Or start sorting digitally right now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED FEEDBACK QUOTES */}
      <section className="border-y border-white/8 bg-[#061524]/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
              From Real Sessions
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
              Why people remember sorting the cards
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {VERIFIED_QUOTES.map((q) => (
              <blockquote
                key={q.quote}
                className="rounded-2xl border border-white/10 bg-[#0d2238]/75 p-6 flex flex-col justify-between gap-4"
              >
                <p className="font-[var(--font-serif)] text-lg text-slate-100 leading-relaxed">
                  &ldquo;{q.quote}&rdquo;
                </p>
                <footer className="font-mono text-xs text-slate-400">— {q.attribution}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* LAUNCH-TOMORROW PRICING / OFFER LADDER */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
            Simple Pricing · Zero Subscriptions
          </span>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Taste 10 cards free. Unlock the full 50-card system or get the physical box.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Tier 1: Free 10-Card Taste */}
          <div className="rounded-2xl border border-white/12 bg-[#0d2238]/80 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  2-Minute Taste
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
                  10-Card Demo
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-[var(--font-display)] text-3xl font-extrabold text-white">
                    $0
                  </span>
                  <span className="text-xs text-slate-400">no login</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  10 cards sampled across all 5 categories
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Pick your top 3 drivers right now
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Quick Needs Met / Not Met snapshot
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Feel the blank-card method in 2 minutes
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/cards')}
              className="w-full rounded-full border border-white/20 bg-white/8 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              Try 10 cards free
            </button>
          </div>

          {/* Tier 2: Digital Toolkit ($29) */}
          <div className="rounded-2xl border border-white/12 bg-[#0d2238]/80 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Full Digital System
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
                  {COMMERCE_CONFIG.offers.clarityToolkit.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-[var(--font-display)] text-3xl font-extrabold text-white">
                    {COMMERCE_CONFIG.offers.clarityToolkit.price}
                  </span>
                  <span className="text-xs text-slate-400">one-time</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Full 50-card deck, write-in cards &amp; stacking
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Live 2-person synced table + PNG export
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Interactive 1-Page Roadmap (PDF &amp; .ics)
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Complete Groove Field Guides library
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('toolkit')}
              className="w-full rounded-full border border-white/20 bg-white/8 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {COMMERCE_CONFIG.offers.clarityToolkit.cta}
            </button>
          </div>

          {/* Tier 3: Physical Deck + Digital Toolkit ($49 — Best Value / Most Popular!) */}
          <div className="rounded-2xl border-2 border-[#f08d27] bg-gradient-to-b from-[#132c46] to-[#0c1f33] p-6 flex flex-col justify-between gap-6 shadow-[0_18px_45px_rgba(0,0,0,0.4)]">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#f08d27]">
                  Best Value · In Stock
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
                  {COMMERCE_CONFIG.offers.physicalDeck.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-[var(--font-display)] text-3xl font-extrabold text-white">
                    {COMMERCE_CONFIG.offers.physicalDeck.price}
                  </span>
                  <span className="text-xs text-slate-400">shipping included</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                  Physical matte-navy 50-card Groove box
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                  Includes the full $29 Digital Toolkit instantly
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                  US shipping included (only $20 over digital)
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#f08d27] shrink-0 mt-0.5" />
                  Bring to 1:1s, offsites, or kitchen-table talks
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('physical-deck')}
              className="w-full rounded-full bg-[#f08d27] py-2.5 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
            >
              {COMMERCE_CONFIG.offers.physicalDeck.cta}
            </button>
          </div>

          {/* Tier 4: Teams & Workshops ($249 / $2,500) */}
          <div className="rounded-2xl border border-white/12 bg-[#0d2238]/80 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#64d9ff]">
                  Teams &amp; Offsites
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
                  {COMMERCE_CONFIG.offers.managerKit.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-[var(--font-display)] text-3xl font-extrabold text-white">
                    {COMMERCE_CONFIG.offers.managerKit.price}
                  </span>
                  <span className="text-xs text-slate-400">up to 10 people</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  10 Digital Clarity Toolkit seats
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Manager 1:1 scripts &amp; Zoom playbook
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Optional bulk physical decks shipped to team
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-[#85B82F] shrink-0 mt-0.5" />
                  Live 90-min facilitated workshops from $2,500
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onOpenModal('manager-kit')}
                className="w-full rounded-full border border-white/20 bg-white/8 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                {COMMERCE_CONFIG.offers.managerKit.cta}
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('workshop')}
                className="w-full text-center text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer py-1"
              >
                Or inquire about a live workshop →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* RYANSEAMONS.COM BRIDGE */}
      <section className="border-t border-white/8 bg-[#071523]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-xs text-[#64d9ff]">ryan@seamons:~$ cat /groove/note</p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Groove is one of Ryan Seamons&apos; independent projects alongside his writing on
              management, product strategy, and building AI products at Latitude.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`${COMMERCE_CONFIG.ryanseamonsUrl}/writing`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-mono text-slate-200 hover:border-[#64d9ff]/60 hover:text-[#64d9ff] transition-colors"
            >
              Read essays on ryanseamons.com <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
