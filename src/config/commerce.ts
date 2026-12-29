/**
 * Launch-Tomorrow Commerce & Inquiry Configuration
 *
 * To start taking live payments tomorrow:
 * 1. Create Stripe Payment Links for Career Clarity Toolkit ($39) and Manager Kit ($249).
 * 2. Paste the Payment Link URLs below and set `checkoutMode: 'stripe'`.
 * 3. Add a Formspree / Cloudflare Worker endpoint for workshop inquiries & deck waitlist,
 *    or keep `mailto` fallback active.
 */
export const COMMERCE_CONFIG = {
  /** 'preview' keeps Steps 4–5 unlocked for full testing; 'stripe' shows Stripe unlock gates on Steps 4–5 */
  checkoutMode: 'preview' as 'preview' | 'stripe',
  contactEmail: 'ryan@meetgroove.com',
  ryanseamonsUrl: 'https://ryanseamons.com',
  patternsNewsletterUrl: 'https://ryanseamons.com/writing',
  /** Optional webhook/Formspree endpoint for waitlist & workshop forms; falls back to mailto + local confirmation */
  formEndpoint: '',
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
      stripePaymentLink: '', // Paste Stripe Payment Link URL here
      cta: 'Get the Clarity Toolkit',
    },
    managerKit: {
      name: 'Manager & Team Kit',
      price: '$249',
      cadence: 'One-time · up to 10 people',
      stripePaymentLink: '', // Paste Stripe Payment Link URL here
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
