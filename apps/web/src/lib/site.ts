export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://cartspec.vespori.com')
).replace(/\/+$/, '');

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'devansh@vespori.com';
export const INDEXNOW_KEY = '8f2a9c4e1b7d4039a5c6e2f8b1d4a7c9';
export const PADDLE_CLIENT_TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || '';
export const PADDLE_PRICE_IDS = {
  pro: process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID || '',
  scale: process.env.NEXT_PUBLIC_PADDLE_SCALE_PRICE_ID || '',
} as const;

export const PRICING_PLANS = [
  {
    id: 'free',
    name: 'Public Storefront Auditor',
    monthlyUsd: 0,
    regularUsd: 0,
    badge: 'Live Right Now',
    tagline: 'Instant 6-layer Agentic Readiness audit for any live store.',
    features: [
      'Real robots.txt AI shopping crawler check (7 bots)',
      'Schema.org JSON-LD Product, GTIN & Policy validation',
      'Live Shopify /products.json attribute scan (25 SKUs)',
      'Downloadable Shopify Metafield CSV + Liquid patch',
    ],
    ctaLabel: 'Run Free Store Audit',
  },
  {
    id: 'pro',
    name: 'Founding Pro (Catalog Sync)',
    monthlyUsd: 29,
    regularUsd: 59,
    badge: '50% Founding Rate Locked',
    recommended: true,
    tagline: 'Continuous Shopify Metafield & UCP enrichment up to 500 SKUs.',
    features: [
      'Auto-enrich material, use-case & care metafields',
      '1-click Shopify Admin GraphQL catalog diff & push',
      'Live MerchantReturnPolicy & shipping schema deployment',
      'Weekly AI shopping bot & protocol regression alerts',
    ],
    ctaLabel: 'Reserve Founding Pro ($29/mo)',
  },
  {
    id: 'scale',
    name: 'Founding Scale (Brand & Plus)',
    monthlyUsd: 79,
    regularUsd: 159,
    badge: 'Multi-Store + UCP',
    tagline: 'Full-catalog monitoring & AI visibility tracking up to 5,000 SKUs.',
    features: [
      'Everything in Pro for up to 5,000 SKUs & variants',
      'Weekly ChatGPT Shopping / Perplexity share-of-voice checks',
      'Custom /.well-known/ucp & /llms.txt catalog feed generation',
      'Priority onboarding & 30-day unconditional refund guarantee',
    ],
    ctaLabel: 'Reserve Founding Scale ($79/mo)',
  },
];
