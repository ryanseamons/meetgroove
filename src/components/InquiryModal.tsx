import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Mail, X } from 'lucide-react';
import { COMMERCE_CONFIG, hasLiveStripeLink } from '../config/commerce';

export type ModalTopic = 'toolkit' | 'manager-kit' | 'workshop' | 'physical-deck' | null;

const TOPIC_META: Record<
  Exclude<ModalTopic, null>,
  {
    title: string;
    price: string;
    subtitle: string;
    buttonLabel: string;
    showTeamFields?: boolean;
    stripeUrl?: string;
  }
> = {
  toolkit: {
    title: 'Career Clarity Toolkit',
    price: COMMERCE_CONFIG.offers.clarityToolkit.price,
    subtitle:
      'Includes the Past / Future / Present conversation guide, interactive 1-page Career Roadmap, print/PDF sheet, and calendar review reminders. No account required.',
    buttonLabel: 'Continue to checkout',
    stripeUrl: COMMERCE_CONFIG.offers.clarityToolkit.stripePaymentLink,
  },
  'manager-kit': {
    title: 'Manager & Team Kit',
    price: COMMERCE_CONFIG.offers.managerKit.price,
    subtitle:
      'Up to 10 individual toolkits, manager 1:1 facilitation scripts, remote Zoom tips, and team rollout checklist.',
    buttonLabel: 'Request Team Kit access',
    showTeamFields: true,
    stripeUrl: COMMERCE_CONFIG.offers.managerKit.stripePaymentLink,
  },
  workshop: {
    title: 'Live Team Workshop',
    price: COMMERCE_CONFIG.offers.workshop.price,
    subtitle:
      '90-minute facilitated Career Clarity session for up to 20 people (remote or in-person). Tell Ryan a bit about your team and timeline.',
    buttonLabel: 'Send workshop inquiry',
    showTeamFields: true,
  },
  'physical-deck': {
    title: 'Physical Career Cards — Next Print Run',
    price: COMMERCE_CONFIG.offers.physicalDeck.price,
    subtitle:
      'Matte navy topographic box, 50 tactile cards, 2 anchor cards, plus the full digital toolkit. We print the next batch once 100 people reserve a spot.',
    buttonLabel: 'Reserve my spot on the waitlist',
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
  const [waitlistSpot, setWaitlistSpot] = useState<number | null>(null);

  if (!topic) return null;
  const meta = TOPIC_META[topic];
  const liveStripe = meta.stripeUrl && hasLiveStripeLink(meta.stripeUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (liveStripe && meta.stripeUrl) {
      window.open(meta.stripeUrl, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      return;
    }

    // Save locally so nothing is ever lost during preview
    try {
      const existing = JSON.parse(localStorage.getItem('groove_inquiries') || '[]');
      existing.push({ topic, name, email, company, notes, createdAt: new Date().toISOString() });
      localStorage.setItem('groove_inquiries', JSON.stringify(existing));
    } catch {
      // ignore
    }

    if (COMMERCE_CONFIG.formEndpoint) {
      try {
        const res = await fetch(COMMERCE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, name, email, company, notes }),
        });
        if (res.ok) {
          const data = (await res.json()) as { waitlistCount?: number };
          if (typeof data.waitlistCount === 'number') setWaitlistSpot(data.waitlistCount);
        }
      } catch {
        // fallback handled below
      }
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${COMMERCE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[Groove] ${meta.title}${company ? ` — ${company}` : ''}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTeam/Company: ${company || 'N/A'}\n\nNotes:\n${notes || '(none)'}`,
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0e2338] p-6 sm:p-7 shadow-2xl text-slate-100"
        >
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {submitted ? (
            <div className="py-4 space-y-4 text-center">
              <CheckCircle2 className="w-11 h-11 text-[#85B82F] mx-auto" />
              <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                {topic === 'physical-deck' ? 'You are on the print-run list' : 'Request saved'}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                {COMMERCE_CONFIG.formEndpoint
                  ? waitlistSpot && topic === 'physical-deck'
                    ? `Spot #${waitlistSpot} of 100 reserved. Ryan will reach out at ${email} when the print batch opens.`
                    : `Thanks ${name || 'there'}. Saved and sent to Ryan; he will follow up at ${email}.`
                  : `Saved your details locally. To send directly to Ryan's inbox right now, click the email link below.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {!COMMERCE_CONFIG.formEndpoint && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#f08d27] px-5 py-2.5 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c]"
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
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#f08d27]">
                    {meta.price}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                  {meta.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{meta.subtitle}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1 text-xs font-medium text-slate-300">
                  Your name
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-lg border border-white/15 bg-[#081828] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-slate-300">
                  Email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-white/15 bg-[#081828] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
                  />
                </label>
              </div>

              {meta.showTeamFields && (
                <label className="block space-y-1 text-xs font-medium text-slate-300">
                  Company &amp; team size
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp · ~12 people"
                    className="w-full rounded-lg border border-white/15 bg-[#081828] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
                  />
                </label>
              )}

              <label className="block space-y-1 text-xs font-medium text-slate-300">
                {topic === 'physical-deck'
                  ? 'How many decks are you interested in? (Optional)'
                  : 'Anything helpful to know? (Optional)'}
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    topic === 'physical-deck'
                      ? '1 deck for myself, or 10 for my team...'
                      : 'Upcoming offsite date, team context, or goals...'
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#081828] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#f08d27] focus:outline-none"
                />
              </label>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] font-mono text-slate-500">
                  No spam · direct to Ryan
                </span>
                <button
                  type="submit"
                  className="rounded-full bg-[#f08d27] px-5 py-2.5 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] transition-colors cursor-pointer"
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
