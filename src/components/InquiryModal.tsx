import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Mail, X } from 'lucide-react';
import { COMMERCE_CONFIG, hasLiveStripeLink } from '../config/commerce';

export type ModalTopic =
  | 'toolkit'
  | 'physical-deck'
  | 'manager-kit'
  | 'team-pack'
  | 'workshop'
  | 'partner-invite'
  | null;

type TopicMeta = {
  title: string;
  price: string;
  subtitle: string;
  buttonLabel: string;
  showTeamFields?: boolean;
  stripeUrl?: string;
};

const MANAGER_KIT_META: TopicMeta = {
  title: 'Manager / Team Kit',
  price: COMMERCE_CONFIG.offers.managerKit.price,
  subtitle:
    'One-time purchase for up to 10 people. Includes Full Digital access for your group, manager 1:1 facilitation notes, remote call tips, and a simple team rollout guide.',
  buttonLabel: 'Request Manager / Team Kit',
  showTeamFields: true,
  stripeUrl: COMMERCE_CONFIG.offers.managerKit.stripePaymentLink,
};

const TOPIC_META: Record<Exclude<ModalTopic, null>, TopicMeta> = {
  toolkit: {
    title: 'Full Digital',
    price: COMMERCE_CONFIG.offers.clarityToolkit.price,
    subtitle:
      'One-time purchase. Includes all 50 cards + write-ins, Top 5 stacking, Needs Met map, Live 2-Person Table, interactive /tools workspace, field guides, and the AI prompt pack.',
    buttonLabel: 'Continue to checkout ($29)',
    stripeUrl: COMMERCE_CONFIG.offers.clarityToolkit.stripePaymentLink,
  },
  'physical-deck': {
    title: 'Physical Deck + Full Digital',
    price: COMMERCE_CONFIG.offers.physicalDeck.price,
    subtitle:
      'In stock and shipping now. Matte-navy printed box with 50 cards (US shipping included) plus everything in Full Digital.',
    buttonLabel: 'Order Physical Deck ($49)',
    stripeUrl: COMMERCE_CONFIG.offers.physicalDeck.stripePaymentLink,
  },
  'manager-kit': MANAGER_KIT_META,
  'team-pack': MANAGER_KIT_META,
  workshop: {
    title: 'Live Workshops',
    price: COMMERCE_CONFIG.offers.workshop.price,
    subtitle:
      '90-minute facilitated Career Clarity session for up to 20 people (remote or in-person). Tell Ryan a bit about your team and timeline.',
    buttonLabel: 'Send workshop inquiry',
    showTeamFields: true,
  },
  'partner-invite': {
    title: 'Invite a manager, partner, or coach',
    price: 'Direct note',
    subtitle:
      'Want help setting up a 2-person conversation or sharing Groove with someone on your team? Drop a note and Ryan can send a quick setup link.',
    buttonLabel: 'Send request',
  },
};

export function InquiryModal({
  topic,
  onClose,
}: {
  topic: ModalTopic;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!topic) return null;
  const meta = TOPIC_META[topic];
  const liveStripe = Boolean(meta.stripeUrl && hasLiveStripeLink(meta.stripeUrl));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (liveStripe && meta.stripeUrl) {
      window.open(meta.stripeUrl, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('groove_inquiries') || '[]');
      existing.push({ topic, name, email, company, notes, createdAt: new Date().toISOString() });
      localStorage.setItem('groove_inquiries', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    if (COMMERCE_CONFIG.formEndpoint) {
      try {
        await fetch(COMMERCE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, name, email, company, notes }),
        });
      } catch {
        // fallback handled below
      }
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${COMMERCE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[Groove] ${meta.title}${company ? ` (${company})` : ''}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTeam/Company: ${company || 'N/A'}\n\nNotes:\n${notes || '(none)'}`,
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081B2E]/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          className="relative w-full max-w-lg rounded-2xl border border-[#0D1F33]/15 bg-[#FAF7F0] p-6 sm:p-7 shadow-[0_24px_60px_rgba(5,14,24,0.42)] text-[#0D1F33]"
        >
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-[#4A5B6E] hover:bg-[#0D1F33]/8 hover:text-[#0D1F33] cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {submitted ? (
            <div className="py-4 space-y-4 text-center">
              <CheckCircle2 className="w-11 h-11 text-[#6CA13B] mx-auto" />
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#0D1F33]">
                {topic === 'physical-deck' ? 'Order request received' : 'Request saved'}
              </h3>
              <p className="text-sm text-[#4A5B6E] leading-relaxed max-w-sm mx-auto">
                {COMMERCE_CONFIG.formEndpoint
                  ? topic === 'physical-deck'
                    ? `Thanks${name ? `, ${name}` : ''}. Your physical deck request is in. Ryan will follow up at ${email} with shipping and checkout details.`
                    : `Thanks${name ? `, ${name}` : ''}. Sent to Ryan, and he'll follow up at ${email}.`
                  : `Saved your details locally. To email Ryan right now, use the link below.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {!COMMERCE_CONFIG.formEndpoint && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F08D27] px-5 py-2.5 text-sm font-semibold text-[#0D1F33] hover:bg-[#e5801b]"
                  >
                    <Mail className="w-4 h-4" />
                    Email Ryan directly
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="rounded-full border border-[#0D1F33]/15 px-5 py-2.5 text-sm font-medium text-[#0D1F33] hover:bg-[#0D1F33]/6 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#B85D0E]">
                    {meta.price}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-[#0D1F33]">
                  {meta.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A5B6E] leading-relaxed">{meta.subtitle}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1 text-xs font-medium text-[#0D1F33]">
                  Name
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[#0D1F33]/15 bg-[#F4EFE6] px-3 py-2 text-sm text-[#0D1F33] placeholder:text-[#4A5B6E]/65 focus:border-[#F08D27] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#0D1F33]">
                  Email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#0D1F33]/15 bg-[#F4EFE6] px-3 py-2 text-sm text-[#0D1F33] placeholder:text-[#4A5B6E]/65 focus:border-[#F08D27] focus:outline-none"
                  />
                </label>
              </div>

              {meta.showTeamFields && (
                <label className="block space-y-1 text-xs font-medium text-[#0D1F33]">
                  Company &amp; team size
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company or team"
                    className="w-full rounded-lg border border-[#0D1F33]/15 bg-[#F4EFE6] px-3 py-2 text-sm text-[#0D1F33] placeholder:text-[#4A5B6E]/65 focus:border-[#F08D27] focus:outline-none"
                  />
                </label>
              )}

              <label className="block space-y-1 text-xs font-medium text-[#0D1F33]">
                {topic === 'physical-deck'
                  ? 'Shipping address & quantity (optional)'
                  : 'Anything helpful to know? (optional)'}
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    topic === 'physical-deck'
                      ? '1 deck (or more for your team) and your US shipping address'
                      : 'Upcoming offsite date, team context, or questions'
                  }
                  className="w-full rounded-lg border border-[#0D1F33]/15 bg-[#F4EFE6] px-3 py-2 text-sm text-[#0D1F33] placeholder:text-[#4A5B6E]/65 focus:border-[#F08D27] focus:outline-none"
                />
              </label>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] font-mono text-[#4A5B6E]">
                  Direct to Ryan · no mailing list
                </span>
                <button
                  type="submit"
                  className="rounded-full bg-[#F08D27] px-5 py-2.5 text-sm font-semibold text-[#0D1F33] hover:bg-[#e5801b] transition-colors cursor-pointer"
                >
                  {meta.buttonLabel}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
