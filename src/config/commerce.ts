/**
 * Launch-Tomorrow Commerce, Live Sync & Inquiry Configuration
 *
 * Live now:
 * - Cloudflare Worker + Durable Object for real-time 2-person table sync
 * - Cloudflare KV inquiry & physical deck waitlist capture
 *
 * To flip on live Stripe checkout:
 * 1. Create Stripe Payment Links in Chrome at https://dashboard.stripe.com/payment-links
 *    - Career Clarity Toolkit ($39) -> redirect after payment to: https://meetgroove.com/cards?unlocked=toolkit
 *    - Manager & Team Kit ($249)    -> redirect after payment to: https://meetgroove.com/cards?unlocked=team
 * 2. Paste the https://buy.stripe.com/... URLs below and set `checkoutMode: 'stripe'`.
 */
export const COMMERCE_CONFIG = {
  /** 'preview' keeps Steps 4–5 unlocked for full testing; 'stripe' shows Stripe unlock gates on Steps 4–5 */
  checkoutMode: 'preview' as 'preview' | 'stripe',
  contactEmail: 'ryan@meetgroove.com',
  ryanseamonsUrl: 'https://ryanseamons.com',
  patternsNewsletterUrl: 'https://ryanseamons.com/writing',
  /** Live Cloudflare Worker backing Durable Object table rooms & KV lead capture */
  syncWorkerUrl: 'https://groove-sync.ryan-seamons.workers.dev',
  formEndpoint: 'https://groove-sync.ryan-seamons.workers.dev/api/inquiry',
  offers: {
    freeSort: {
      name: 'Career Cards (Digital)',
      price: '$0',
      cadence: 'Free, no login',
      cta: 'Start sorting free',
    },
    clarityToolkit: {
      name: 'Career Clarity Toolkit',
      price: '$39',
      cadence: 'One-time',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... here
      cta: 'Get the Clarity Toolkit',
    },
    managerKit: {
      name: 'Manager & Team Kit',
      price: '$249',
      cadence: 'One-time · up to 10 people',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... here
      cta: 'Get the Manager Kit',
    },
    workshop: {
      name: 'Live Team Workshop',
      price: 'From $2,500',
      cadence: '90-min facilitated session · up to 20 people',
      cta: 'Inquire about a workshop',
    },
    physicalDeck: {
      name: 'Physical Career Cards Deck',
      price: '$49',
      cadence: 'Next print run waitlist · digital toolkit included',
      targetBatchSize: 100,
      cta: 'Join the next print run',
    },
  },
} as const;

export function hasLiveStripeLink(url: string): boolean {
  return url.startsWith('https://buy.stripe.com/') || url.startsWith('https://checkout.stripe.com/');
}
