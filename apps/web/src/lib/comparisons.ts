export interface ComparisonRow {
  capability: string;
  cartspec: string;
  competitor: string;
}

export interface ComparisonFaq {
  q: string;
  a: string;
}

export interface ComparisonProfile {
  slug: string;
  competitorName: string;
  title: string;
  headline: string;
  summary: string;
  competitorPricingVerified: string;
  cartspecPricing: string;
  verifiedDate: string;
  whenCompetitorWins: string[];
  whenCartSpecWins: string[];
  tableRows: ComparisonRow[];
  faqs: ComparisonFaq[];
}

export const COMPARISONS: ComparisonProfile[] = [
  {
    slug: 'schema-app',
    competitorName: 'Schema App',
    title: 'CartSpec vs. Schema App (2026 Comparison)',
    headline: 'Self-Serve Shopify Protocol Auditor vs. Enterprise Managed Schema Platform',
    summary:
      'Compare CartSpec ($0 public auditor + $29/mo Founding Pro) against Schema App (custom enterprise quotes, typically 12-month contracts and managed onboarding) for Shopify JSON-LD, MerchantReturnPolicy, and AI shopping readiness.',
    competitorPricingVerified:
      'Custom enterprise quotes only (no public self-serve monthly plans; typically 12-month commitment plus one-time onboarding fee — verified Dec 2026).',
    cartspecPricing: '$0 Public Auditor & MIT CLI • $29/mo Founding Pro (14-day trial) • $79/mo Founding Scale',
    verifiedDate: '2026-12-05',
    whenCompetitorWins: [
      'You are an enterprise multi-region organization wanting dedicated semantic SEO strategists on a 12-month managed retainer.',
      'You need complex custom non-e-commerce entity knowledge graphs spanning hundreds of thousands of editorial and corporate pages.',
      'You want hands-off external customer-facing MCP/entity hub management backed by enterprise SLA contracts.',
    ],
    whenCartSpecWins: [
      'You run a Shopify or DTC store and need instant answers in 5 seconds without booking a sales discovery call.',
      'You want to catch Google Merchant Center variant availability/price JSON-LD mismatches, missing GTIN barcodes, and missing MerchantReturnPolicy/OfferShippingDetails Liquid blocks right away.',
      'You want 1-click reversible Shopify Admin GraphQL cartspec.* metafield enrichment and an MIT GitHub Action gating every theme deploy.',
    ],
    tableRows: [
      {
        capability: 'Pricing & Self-Serve Access',
        cartspec: '$0 free auditor & MIT CLI; $29/mo Founding Pro (14-day trial)',
        competitor: 'Custom quote only; 12-month contracts + onboarding fee typical',
      },
      {
        capability: 'Shopify /products.json Variant Parity',
        cartspec: 'Built-in (/products.json vs rendered Offer JSON-LD price & stock checks)',
        competitor: 'General semantic markup deployment (non-Shopify-feed parity native)',
      },
      {
        capability: 'AI Crawler & Discovery Inspection',
        cartspec: '7-bot robots.txt check + /llms.txt + /.well-known/ucp check',
        competitor: 'Entity linking / Enterprise MCP add-on',
      },
      {
        capability: '1-Click Shopify Admin Metafields + Rollback',
        cartspec: 'Native OAuth 2.0 isolated cartspec.* metafieldsSet & metafieldsDelete',
        competitor: 'Managed script/tag deployment',
      },
      {
        capability: 'CI/CD Theme Regression Gate',
        cartspec: 'Official GitHub Marketplace Action (devansh2396/cartspec@v0.1.0)',
        competitor: 'No native free OSS CI Action',
      },
    ],
    faqs: [
      {
        q: 'Does Schema App have a $29/mo self-serve Shopify plan?',
        a: 'Per Schema App’s published pricing structure as of December 2026, standalone low-cost self-serve plans are not actively offered to new customers; agreements use custom enterprise quotes with setup fees and typically 12-month terms.',
      },
      {
        q: 'Can CartSpec inspect my Shopify store before paying anything?',
        a: 'Yes. Paste any public domain at cartspec.vespori.com or run npx cartspec audit yourstore.com locally to inspect bots, JSON-LD return/shipping schema, variant parity, and download a Shopify Metafield CSV free.',
      },
      {
        q: 'Are CartSpec Shopify Admin metafield edits reversible?',
        a: 'Yes. CartSpec writes deterministic material, use-case, and summary attributes strictly into an isolated cartspec.* namespace and supports 1-click full rollback via metafieldsDelete.',
      },
    ],
  },
  {
    slug: 'datafeedwatch',
    competitorName: 'DataFeedWatch',
    title: 'CartSpec vs. DataFeedWatch (2026 Comparison)',
    headline: 'On-Storefront AI & HTML Schema Fixer vs. Multi-Channel Ad Feed Manager',
    summary:
      'DataFeedWatch ($64–$239/mo) excels at mapping outbound XML/CSV feeds to 2,000+ ad marketplaces. CartSpec fixes what ChatGPT Shopping, Perplexity, and Google crawlers actually fetch from your live storefront HTML, robots.txt, and Shopify metafields.',
    competitorPricingVerified:
      'Shop $64/mo (1,000 SKUs, 1 shop), Merchant $84/mo (5,000 SKUs, 2 shops), Agency $239/mo (30,000 SKUs) — verified Dec 2026.',
    cartspecPricing: '$0 Public Auditor & MIT CLI • $29/mo Founding Pro (500 SKUs) • $79/mo Founding Scale (5,000 SKUs)',
    verifiedDate: '2026-12-05',
    whenCompetitorWins: [
      'Your primary goal is distributing and transforming outbound product feeds across Google Shopping Ads, Meta, Amazon, TikTok Shop, and affiliate channels.',
      'You need automated PPC feed rules, channel-specific category taxonomy mapping, and Google Merchant Center campaign exclusions across 2,000+ destinations.',
    ],
    whenCartSpecWins: [
      'AI search crawlers (OAI-SearchBot, PerplexityBot) or Google’s structured-data verifier crawl your live storefront HTML and find missing MerchantReturnPolicy, OfferShippingDetails, or blocked robots.txt routes.',
      'Your outbound Merchant Center feed disagrees with your live product page Liquid JSON-LD (e.g. sold-out InStock or price mismatch causing account disapprovals).',
      'You want an MIT CLI / GitHub Action in CI plus reversible Shopify Admin metafields rather than an external feed middleware.',
    ],
    tableRows: [
      {
        capability: 'Primary Layer Protected',
        cartspec: 'Live storefront HTML JSON-LD, robots.txt, /llms.txt, UCP & Shopify metafields',
        competitor: 'Outbound XML/CSV feeds to external ad channels & marketplaces',
      },
      {
        capability: 'Entry Monthly Pricing',
        cartspec: '$0 free auditor & CLI • $29/mo Founding Pro • $79/mo (5,000 SKUs)',
        competitor: '$64/mo Shop (1k SKUs) • $84/mo Merchant (5k SKUs) • $239/mo Agency',
      },
      {
        capability: 'On-Site Liquid JSON-LD & Return Policy Patch',
        cartspec: 'Generates ready-to-paste Liquid + Theme App Embed for MerchantReturnPolicy & OfferShippingDetails',
        competitor: 'Does not edit theme Liquid JSON-LD markup',
      },
      {
        capability: 'AI Crawler Access Audit (robots.txt)',
        cartspec: 'Checks 7 AI shopping bots (OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended)',
        competitor: 'Not audited',
      },
      {
        capability: 'Outbound Paid Ad Channel Syndication',
        cartspec: 'Focused strictly on storefront/UCP/Shopify readiness (use a feed tool alongside for PPC)',
        competitor: '2,000+ ad & marketplace channels built-in',
      },
    ],
    faqs: [
      {
        q: 'Can merchants use CartSpec alongside DataFeedWatch?',
        a: 'Yes — they solve complementary layers. DataFeedWatch manages your outbound ad feeds, while CartSpec ensures your live storefront HTML JSON-LD, variant prices/availability, return/shipping schema, and robots.txt match what AI shopping agents and Google crawlers expect.',
      },
      {
        q: 'Why do Google Merchant Center disapprovals happen even when my feed tool looks fine?',
        a: 'Google cross-checks your feed against rendered Product JSON-LD on your live storefront. If a Shopify variant goes out of stock or changes price while theme JSON-LD stays cached as InStock, Google flags a mismatch.',
      },
      {
        q: 'Does CartSpec charge per ad channel?',
        a: 'No. CartSpec plans ($0 free auditor/CLI, $29/mo Founding Pro, $79/mo Founding Scale) cover storefront protocol auditing, CI monitoring, and Shopify Admin metafield enrichment without per-channel feed fees.',
      },
    ],
  },
  {
    slug: 'screaming-frog',
    competitorName: 'Screaming Frog SEO Spider',
    title: 'CartSpec vs. Screaming Frog SEO Spider (2026 Comparison)',
    headline: 'Shopify Protocol & CI/CD Auditor vs. Desktop Technical SEO Crawler',
    summary:
      'Screaming Frog ($279/yr per user desktop license) is the gold standard for general technical SEO crawls. CartSpec is purpose-built for Shopify/DTC stores: 5-second cloud audits, /products.json variant parity, AI shopping bot checks, CI/CD GitHub Actions, and 1-click Shopify metafield fixes.',
    competitorPricingVerified:
      '$279 / year (£199 / year) per individual user license (free version capped at 500 URLs without custom extraction or scheduling — verified Dec 2026).',
    cartspecPricing: '$0 Public Auditor & MIT CLI • $29/mo Founding Pro • $79/mo Founding Scale',
    verifiedDate: '2026-12-05',
    whenCompetitorWins: [
      'You are running deep multi-thousand-page desktop SEO audits across broken links, redirect chains, canonical loops, hreflang, or Google Analytics / GSC API merges.',
      'You need custom XPath/Regex scraping across non-Shopify enterprise websites or full-site XML sitemap diagnostics on your workstation.',
    ],
    whenCartSpecWins: [
      'You want a zero-install 5-second URL check or CLI (npx cartspec audit store.com) tailored specifically to Shopify /products.json, variant GTIN barcodes, and AI shopping readiness.',
      'You want automatic pull-request CI gates via GitHub Marketplace (devansh2396/cartspec@v0.1.0) so theme edits cannot ship with broken Product JSON-LD or blocked OAI-SearchBot.',
      'You want one-click Shopify Metafield CSV exports and reversible Admin GraphQL enrichment instead of manual spreadsheet exports.',
    ],
    tableRows: [
      {
        capability: 'Shopify /products.json + Variant GTIN Audit',
        cartspec: 'Native (inspects SKUs, barcodes, grams, materials, use-cases & variant price/stock parity)',
        competitor: 'Generic HTML crawl (requires custom API/extraction setup)',
      },
      {
        capability: 'CI/CD Pull Request Automation',
        cartspec: 'Native GitHub Marketplace Action + MIT CLI',
        competitor: 'Desktop GUI / workstation CLI license per user ($279/yr)',
      },
      {
        capability: 'Shopify Admin GraphQL Write-Back',
        cartspec: '1-click OAuth 2.0 write-back & rollback (cartspec.* metafields)',
        competitor: 'Read-only crawler',
      },
      {
        capability: '52-Brand DTC Readiness Benchmark & Reports',
        cartspec: 'Live benchmark scoring robots.txt AI bots, ReturnPolicy, OfferShippingDetails & UCP',
        competitor: 'Site-by-site desktop crawl exports',
      },
      {
        capability: 'Full-Site Redirect Chains & Broken Link Crawl',
        cartspec: 'Focused on storefront commerce/protocol endpoints rather than full-site 404 spiders',
        competitor: 'Best-in-class desktop crawler (500 URLs free, unlimited paid)',
      },
    ],
    faqs: [
      {
        q: 'Does CartSpec replace Screaming Frog for general technical SEO?',
        a: 'No. If you are auditing thousands of blog URLs, redirect chains, and hreflang matrices, Screaming Frog is unmatched. CartSpec specializes specifically in Shopify/DTC storefront agentic commerce protocols, Merchant Center Offer parity, CI checks, and Admin metafield remediation.',
      },
      {
        q: 'Can developers run CartSpec inside GitHub Actions for free?',
        a: 'Yes. The MIT-licensed CLI (npx cartspec) and GitHub Marketplace Action (devansh2396/cartspec@v0.1.0) are $0 to run on pull requests.',
      },
      {
        q: 'Can agencies share CartSpec audit reports with Shopify prospects?',
        a: 'Yes. Every public audit generates a clean shareable link (cartspec.vespori.com/?store=domain) plus downloadable Shopify Metafield CSV and Liquid JSON-LD patch.',
      },
    ],
  },
];
