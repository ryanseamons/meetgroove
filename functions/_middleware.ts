/**
 * Cloudflare Pages Edge Middleware for meetgroove.com
 *
 * 1. Enforces canonical apex domain: 301 redirects https://www.meetgroove.com/*
 *    -> https://meetgroove.com/* preserving path and query string.
 * 2. Injects route-specific <title>, <meta name="description">, <link rel="canonical">,
 *    and OpenGraph tags via HTMLRewriter so search engines and social crawlers
 *    index every Groove page cleanly without requiring SSR.
 */

interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
}

const ROUTE_SEO: Record<string, RouteSeo> = {
  '/': {
    title: 'Groove: Career Cards & Career Clarity Tools',
    description:
      'Try a free 10-card career values sample in about 2 minutes, or sort all 50 Career Cards in 15 minutes to bring clear words to your next 1:1. Physical decks in stock ($49) and digital toolkit ($29).',
    canonicalPath: '/',
  },
  '/cards': {
    title: 'Career Cards Exercise | Groove',
    description:
      'Sort single-word career cards with no definitions printed on them, narrow to your Top 5, map Needs Met vs. Needs Not Met, and build a 1-page Career Roadmap.',
    canonicalPath: '/cards',
  },
  '/tools': {
    title: 'Career Clarity Toolkit: Interactive Tools | Groove',
    description:
      'Five interactive browser tools built from your Top 5 cards: Personalized Field Guide, Redesign My Week, Offer & Role Scorecard, Two-Week Test, and Bring-Your-Own-AI Prompt Pack.',
    canonicalPath: '/tools',
  },
  '/guides': {
    title: 'Career Conversation & Job Crafting Field Guides | Groove',
    description:
      'Plain, practical field guides for career conversations: Before You Quit, How to Run Career Cards, 4 Truths for Managers, 1-Page Career Roadmap, and Upskilling & Role Clarity.',
    canonicalPath: '/guides',
  },
  '/teams': {
    title: 'Career Cards for Managers, Teams & Workshops | Groove',
    description:
      'Give managers a practical 1:1 career conversation framework with no HR login. Manager Kit ($249 for up to 10 people) and 90-minute live team workshops led by Ryan Seamons.',
    canonicalPath: '/teams',
  },
  '/essays': {
    title: 'Career Essays & Notes | Groove',
    description:
      'Writing by Ryan Seamons on career fulfillment, personal prototyping, honest 1:1 conversations, and building engaging work.',
    canonicalPath: '/essays',
  },
  '/about': {
    title: 'About Groove & Ryan Seamons | Groove',
    description:
      'Built by Ryan Seamons (COO at Latitude; previously Degreed and LinkedIn founding L&D team). Why Groove started in 2020 and why human conversations still matter most.',
    canonicalPath: '/about',
  },
  '/partner': {
    title: 'Partner Table View | Groove Career Cards',
    description:
      'View a shared Groove Career Cards Needs Met map or join a live 2-person table for a 1:1 career conversation.',
    canonicalPath: '/partner',
  },
};

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const url = new URL(context.request.url);

  // 1. Canonical host redirect: www.meetgroove.com -> meetgroove.com (301)
  if (url.hostname === 'www.meetgroove.com') {
    url.hostname = 'meetgroove.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const cleanPath = url.pathname.replace(/\/+$/, '') || '/';
  const seo = ROUTE_SEO[cleanPath];
  if (!seo) {
    return response;
  }

  const canonicalUrl = `https://meetgroove.com${seo.canonicalPath}`;

  // Use Cloudflare's built-in HTMLRewriter at the edge
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Rewriter = (globalThis as any).HTMLRewriter;
  if (!Rewriter) {
    return response;
  }

  return new Rewriter()
    .on('title', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      element(el: any) {
        el.setInnerContent(seo.title);
      },
    })
    .on('meta[name="description"]', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      element(el: any) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[property="og:title"]', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      element(el: any) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[property="og:description"]', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      element(el: any) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[property="og:url"]', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      element(el: any) {
        el.setAttribute('content', canonicalUrl);
      },
    })
    .on('link[rel="canonical"]', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      element(el: any) {
        el.setAttribute('href', canonicalUrl);
      },
    })
    .transform(response);
};
