/**
 * Launch-Tomorrow Commerce, Live Sync & Inquiry Configuration
 *
 * Pricing ladder (decoy/anchor optimized):
 * - $0   Career Cards Digital Sort (free, no login)
 * - $29  Career Clarity Digital Toolkit (one-time)
 * - $49  Physical Career Cards Deck + Digital Toolkit (in stock, US shipping included)
 * - $249 Manager & Team Kit (up to 10 people)
 * - $2,500+ Live Team Workshop (90-min facilitated, up to 20 people)
 *
 * To flip on live Stripe checkout:
 * 1. In Stripe Payment Links (https://dashboard.stripe.com/payment-links):
 *    - Career Clarity Digital Toolkit ($29)             -> redirect to https://meetgroove.com/cards?unlocked=toolkit
 *    - Physical Career Cards + Digital Toolkit ($49)    -> collect shipping address, redirect to https://meetgroove.com/cards?unlocked=toolkit
 *    - Manager & Team Kit ($249)                        -> redirect to https://meetgroove.com/cards?unlocked=team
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
      name: 'Career Clarity Digital',
      price: '$29',
      cadence: 'One-time · instant access',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... ($29 digital)
      cta: 'Get Digital Toolkit ($29)',
    },
    physicalDeck: {
      name: 'Physical Deck + Digital',
      price: '$49',
      cadence: 'In stock · includes shipping + digital toolkit',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... ($49 physical + digital, shipping collected)
      cta: 'Order Physical Deck ($49)',
    },
    managerKit: {
      name: 'Manager & Team Kit',
      price: '$249',
      cadence: 'One-time · up to 10 people',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... ($249 team kit)
      cta: 'Get Manager Kit ($249)',
    },
    workshop: {
      name: 'Live Team Workshop',
      price: 'From $2,500',
      cadence: '90-min facilitated session · up to 20 people',
      cta: 'Inquire about a workshop',
    },
  },
} as const;

export function hasLiveStripeLink(url: string): boolean {
  return url.startsWith('https://buy.stripe.com/') || url.startsWith('https://checkout.stripe.com/');
}
