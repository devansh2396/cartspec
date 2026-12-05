export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  readTime: string;
  updatedAt: string;
  category: string;
  sections: Array<{
    heading: string;
    body: string[];
    codeTitle?: string;
    code?: string;
  }>;
  faqs: Array<{ q: string; a: string }>;
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'chatgpt-shopping-shopify-readiness-checklist',
    title: 'ChatGPT Shopping & Perplexity Readiness Checklist for Shopify Stores',
    summary:
      'What AI shopping agents actually check before recommending your SKUs — and the 5 machine-readability layers most Shopify themes miss.',
    readTime: '6 min read',
    updatedAt: '2026-12-05',
    category: 'Agentic Readiness',
    sections: [
      {
        heading: 'Why Beautiful Storefronts Still Get Skipped by Shopping Agents',
        body: [
          'Modern AI shopping workflows (ChatGPT Shopping via OAI-SearchBot, Perplexity Shopping, and Google AI Mode / Universal Commerce Protocol) do not browse visual carousels or hover menus. They parse structured responses first: robots.txt crawler allowances, Schema.org JSON-LD blocks, Shopify variant GTINs/barcodes, and explicit shipping + return SLA declarations.',
          'When a user asks an agent for a concrete constraint — for example, breathable merino sneakers under $140 with a 30-day free return policy — stores without structured MerchantReturnPolicy and material attributes are filtered out at the retrieval step.',
        ],
      },
      {
        heading: '1. Audit Your robots.txt for OAI-SearchBot vs. Training Bots',
        body: [
          'Many merchants installed generic anti-AI apps that blocked OAI-SearchBot, PerplexityBot, and ClaudeBot globally. Blocking search-and-shopping user-agents prevents live product discovery while leaving competitors visible.',
          'Keep checkout and cart paths private (/cart, /checkout, /account) while explicitly allowing commercial shopping crawlers on /products/ and /collections/.',
        ],
        codeTitle: 'robots.txt.liquid (Shopify Safe AI Shopping Rules)',
        code: `User-agent: OAI-SearchBot
Allow: /products/
Allow: /collections/
Disallow: /cart
Disallow: /checkout

User-agent: PerplexityBot
Allow: /products/
Allow: /collections/
Disallow: /cart
Disallow: /checkout`,
      },
      {
        heading: '2. Fix Variant GTINs, SKUs & Return Policy Schema',
        body: [
          'Human shoppers look at a footer link that says "Returns". AI agents need machine-readable MerchantReturnPolicy and OfferShippingDetails JSON-LD attached directly inside your Product Offer graph, plus clean barcodes (UPC/EAN/GTIN) on every variant.',
          'Run your store through the CartSpec live auditor to see your exact score and download the targeted Shopify Metafield CSV in 5 seconds.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does enabling OAI-SearchBot expose customer checkout data?',
        a: 'No. Allowing OAI-SearchBot on public /products/ and /collections/ paths while keeping /cart, /checkout, and /account disallowed exposes only public catalog merchandising.',
      },
      {
        q: 'How long does it take to add structured product attributes on Shopify?',
        a: 'Using CartSpec’s deterministic OAuth metafield diff + 1-click write-back (or bulk Metafield CSV export), merchants typically enrich hundreds of active SKUs in under 5 minutes.',
      },
    ],
  },
  {
    slug: 'shopify-merchant-return-policy-shipping-json-ld-liquid',
    title: 'How to Add MerchantReturnPolicy & OfferShippingDetails JSON-LD in Shopify Liquid',
    summary:
      'Copy-paste Liquid schema snippet eliminating Google Shopping and AI agent policy warnings across every Shopify product page.',
    readTime: '5 min read',
    updatedAt: '2026-12-05',
    category: 'Liquid & Schema',
    sections: [
      {
        heading: 'The Missing Offer Policy Block in Default Shopify Themes',
        body: [
          'Even high-performing Shopify Plus themes typically output basic Product name, image, price, and availability inside JSON-LD — while omitting returnPolicyCountry, merchantReturnDays, returnFees, and shippingRate inside Offer.',
          'Adding a dedicated Liquid snippet right inside templates/product.liquid or snippets/meta-tags.liquid resolves policy ambiguity deterministically across your entire catalog.',
        ],
        codeTitle: 'snippets/cartspec-agentic-policy.liquid',
        code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": {{ product.title | json }},
  "sku": {{ product.selected_or_first_available_variant.sku | json }},
  "offers": {
    "@type": "Offer",
    "url": {{ shop.url | append: product.url | json }},
    "priceCurrency": {{ cart.currency.iso_code | json }},
    "price": {{ product.selected_or_first_available_variant.price | divided_by: 100.0 | json }},
    "availability": "https://schema.org/{% if product.available %}InStock{% else %}OutOfStock{% endif %}",
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "US",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 30,
      "returnMethod": "https://schema.org/ReturnByMail",
      "returnFees": "https://schema.org/FreeReturn"
    },
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": {
        "@type": "MonetaryAmount",
        "value": "0.00",
        "currency": {{ cart.currency.iso_code | json }}
      },
      "shippingDestination": {
        "@type": "DefinedRegion",
        "addressCountry": "US"
      },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
        "transitTime": { "@type": "QuantitativeValue", "minValue": 2, "maxValue": 5, "unitCode": "DAY" }
      }
    }
  }
}
</script>`,
      },
      {
        heading: 'Verify Live Rendering Instead of Assuming Theme App Blocks Work',
        body: [
          'Theme upgrades and third-party SEO apps frequently overwrite custom snippets silently. After pasting any Liquid JSON-LD block, verify the rendered HTML directly with CartSpec so hasReturnPolicy and hasShippingDetails both evaluate green in production.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I paste the exact Liquid snippet CartSpec generates for my domain?',
        a: 'Yes. Running your store URL through cartspec.vespori.com generates a custom JSON-LD snippet pre-filled with your real storefront origin and Organization name.',
      },
      {
        q: 'Does MerchantReturnPolicy conflict with Google & YouTube app structured data?',
        a: 'No — using a clean top-level @id reference works cleanly alongside existing theme Product JSON-LD blocks.',
      },
    ],
  },
  {
    slug: 'shopify-metafields-ucp-agentic-storefronts',
    title: 'Shopify Metafields Required for Agentic Storefronts, Shop MCP & UCP',
    summary:
      'Why fluffy marketing copy fails structured agent queries, and how deterministic metafield schemas turn product titles and tags into clean catalog attributes.',
    readTime: '7 min read',
    updatedAt: '2026-12-05',
    category: 'Catalog Engineering',
    sections: [
      {
        heading: 'Turn Unstructured Descriptions Into Structured Merchandising Facts',
        body: [
          'Shopify merchants often bury critical facts — fabric weight, waterproof ratings, allergen notes, compatible hardware sizes, or intended use-case — inside prose paragraphs that public /products.json feeds flatten or truncate.',
          'Extracting verified facts from your existing descriptions, tags, and variants into explicit metafields ensures both storefront filters and AI shopping protocols read identical product specifications.',
        ],
      },
      {
        heading: 'Reversible Enrichment Without Inventing Marketing Fluff',
        body: [
          'A major risk with naive AI catalog tools is hallucinating warranties, materials, or certifications you never approved. CartSpec parses only verifiable facts already present in your Shopify Admin catalog, writes strictly inside the isolated cartspec namespace, and provides 1-click rollback if anything looks off.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does CartSpec overwrite my existing theme or Shopify Plus metafields?',
        a: 'Never. CartSpec writes strictly to the isolated cartspec namespace (cartspec.agent_summary, cartspec.detected_materials, cartspec.use_cases, cartspec.readiness_flags) and supports 1-click undo.',
      },
      {
        q: 'Do draft products get audited inside the Admin GraphQL sync?',
        a: 'Yes. Unlike public storefront scrapers, connecting Shopify OAuth inspects DRAFT and private-metafield SKUs before you publish a new drop.',
      },
    ],
  },
];
