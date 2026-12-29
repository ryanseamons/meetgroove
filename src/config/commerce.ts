/**
 * Commerce, Live Sync, and Inquiry Configuration
 *
 * Pricing ladder:
 * - $0       Free 10-Card Sample (about 2 minutes, pick 3 and map Needs Met, no sign-in)
 * - $29      Full Digital (one-time: all 50 cards + write-ins, Top 5 stacking, Needs Met map,
 *            Live 2-Person Table, interactive /tools workspace, guides, AI prompt pack)
 * - $49      Physical Deck + Full Digital (in stock, matte-navy box shipped in the US + everything in Full Digital)
 * - $249     Manager / Team Kit (up to 10 people)
 * - $2,500+  Live Workshops (90-minute facilitated session for up to 20 people)
 *
 * To enable live Stripe checkout:
 * 1. Create Stripe Payment Links at https://dashboard.stripe.com/payment-links
 * 2. Paste the https://buy.stripe.com/... URLs below and switch `checkoutMode` to `'stripe'`.
 */
export const COMMERCE_CONFIG = {
  /** 'preview' keeps the full interactive flow open for testing; 'stripe' shows Stripe checkout links */
  checkoutMode: 'preview' as 'preview' | 'stripe',
  contactEmail: 'ryan@meetgroove.com',
  ryanseamonsUrl: 'https://ryanseamons.com',
  patternsNewsletterUrl: 'https://ryanseamons.com/writing',
  /** Live Cloudflare Worker backing Durable Object table rooms & KV lead capture */
  syncWorkerUrl: 'https://groove-sync.ryan-seamons.workers.dev',
  formEndpoint: 'https://groove-sync.ryan-seamons.workers.dev/api/inquiry',
  offers: {
    freeSort: {
      name: 'Free 10-Card Sample',
      price: '$0',
      terms: 'About 2 minutes, no sign-in',
      summary: 'Try picking 3 cards and mapping Needs Met right in your browser.',
      cta: 'Try 10 cards free',
    },
    clarityToolkit: {
      name: 'Full Digital',
      price: '$29',
      terms: 'One-time purchase',
      summary:
        'All 50 cards + write-ins, Top 5 stacking, Needs Met map, Live 2-Person Table, interactive /tools workspace, guides, and AI prompt pack.',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... ($29 Full Digital)
      cta: 'Get Full Digital ($29)',
    },
    physicalDeck: {
      name: 'Physical Deck + Full Digital',
      price: '$49',
      terms: 'In stock, US shipping included',
      summary:
        'Matte-navy printed box with 50 cards shipped in the US, plus everything in Full Digital.',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... ($49 Physical Deck + Full Digital)
      cta: 'Order Physical Deck ($49)',
    },
    managerKit: {
      name: 'Manager / Team Kit',
      price: '$249',
      terms: 'One-time, up to 10 people',
      summary:
        'Full Digital access for up to 10 people, manager 1:1 facilitation notes, and remote session tips.',
      stripePaymentLink: '', // Paste https://buy.stripe.com/... ($249 Manager / Team Kit)
      cta: 'Get Manager / Team Kit ($249)',
    },
    workshop: {
      name: 'Live Workshops',
      price: 'From $2,500',
      terms: '90-minute session, up to 20 people',
      summary: 'Facilitated team workshop (remote or in-person) led by Ryan Seamons.',
      cta: 'Ask about a workshop',
    },
  },
} as const;

export function hasLiveStripeLink(url: string): boolean {
  return url.startsWith('https://buy.stripe.com/') || url.startsWith('https://checkout.stripe.com/');
}
