import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  analyzeShopifyCatalog,
  buildLiquidSchemaPatch,
  classifyEvidenceTaxonomy,
  computeAgenticScore,
  extractJsonLdSummary,
  inspectVariantParity,
  isPrivateOrReservedIp,
  normalizeStoreUrl,
  parseRobotsTxt,
} from '../src/index.mjs';

test('normalizeStoreUrl rejects private hostnames, metadata IPs, and non-HTTP schemes', () => {
  assert.throws(() => normalizeStoreUrl('http://127.0.0.1:8080'));
  assert.throws(() => normalizeStoreUrl('http://localhost/admin'));
  assert.throws(() => normalizeStoreUrl('http://169.254.169.254/latest/meta-data'));
  assert.throws(() => normalizeStoreUrl('file:///etc/passwd'));
  assert.equal(normalizeStoreUrl('allbirds.com').origin, 'https://allbirds.com');
});

test('isPrivateOrReservedIp classifies IPv4 and IPv6 ranges accurately', () => {
  assert.equal(isPrivateOrReservedIp('10.0.0.1'), true);
  assert.equal(isPrivateOrReservedIp('192.168.1.10'), true);
  assert.equal(isPrivateOrReservedIp('172.16.5.4'), true);
  assert.equal(isPrivateOrReservedIp('::1'), true);
  assert.equal(isPrivateOrReservedIp('fe80::1'), true);
  assert.equal(isPrivateOrReservedIp('23.227.38.65'), false);
});

test('parseRobotsTxt catches specific AI shopping crawler Disallow rules', () => {
  const robots = parseRobotsTxt(`
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Disallow: /

User-agent: PerplexityBot
Disallow: /products/
`);
  assert.equal(robots.present, true);
  const oai = robots.bots.find((b) => b.agent === 'OAI-SearchBot');
  const gpt = robots.bots.find((b) => b.agent === 'GPTBot');
  assert.equal(oai?.status, 'blocked');
  assert.equal(gpt?.status, 'allowed');
  assert.equal(robots.blockedCount, 1);
});

test('extractJsonLdSummary extracts @graph Product, Offer, GTIN, Return & Shipping policy', () => {
  const html = `
    <html><head>
      <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "name": "Peak Gear" },
          {
            "@type": "Product",
            "name": "Merino Tee",
            "gtin13": "0123456789012",
            "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9" },
            "offers": {
              "@type": "Offer",
              "price": "68.00",
              "priceCurrency": "USD",
              "hasMerchantReturnPolicy": { "@type": "MerchantReturnPolicy", "merchantReturnDays": 30 },
              "shippingDetails": { "@type": "OfferShippingDetails" }
            }
          }
        ]
      }
      </script>
    </head></html>
  `;
  const summary = extractJsonLdSummary(html);
  assert.equal(summary.productCount, 1);
  assert.equal(summary.organizationCount, 1);
  assert.equal(summary.hasOfferPrice, true);
  assert.equal(summary.hasGtinOrSku, true);
  assert.equal(summary.hasReturnPolicy, true);
  assert.equal(summary.hasShippingDetails, true);
  assert.equal(summary.hasAggregateRating, true);
});

test('analyzeShopifyCatalog detects missing barcodes, weight, and escapes CSV cleanly', () => {
  const catalog = analyzeShopifyCatalog(
    {
      products: [
        {
          handle: 'merino-runner',
          title: 'Breathable "Merino" Runner',
          vendor: 'Peak Footwear',
          product_type: '',
          body_html: '<p>Soft merino wool shoe built for daily walking.</p>',
          tags: ['walking', 'breathable'],
          variants: [{ sku: 'MR-01', barcode: '', grams: 0, price: '98.00' }],
        },
      ],
    },
    'peakfootwear.com',
  );
  assert.equal(catalog.isShopifyProductsJson, true);
  assert.equal(catalog.sampledProducts, 1);
  assert.equal(catalog.summary.missingBarcode, 1);
  assert.equal(catalog.summary.missingWeight, 1);
  assert.equal(catalog.summary.missingType, 1);
  assert.ok(catalog.items[0].detectedMaterials.includes('merino'));
  assert.ok(catalog.csv.includes('"Breathable ""Merino"" Runner"'));
});

test('computeAgenticScore totals deterministically between 0 and 100', () => {
  const result = computeAgenticScore({
    robots: {
      bots: [
        { agent: 'OAI-SearchBot', status: 'allowed' },
        { agent: 'ChatGPT-User', status: 'allowed' },
        { agent: 'PerplexityBot', status: 'allowed' },
        { agent: 'Google-Extended', status: 'allowed' },
      ],
    },
    jsonLd: {
      organizationCount: 1,
      productCount: 1,
      hasOfferPrice: true,
      hasGtinOrSku: true,
      hasReturnPolicy: true,
      hasShippingDetails: true,
      hasAggregateRating: true,
    },
    catalog: { isShopifyProductsJson: true, sampledProducts: 5, summary: { averageAttributeScore: 80 } },
    discovery: { sitemapPresent: true, llmsTxtPresent: true, ucpPresent: true, mcpPresent: false },
    htmlSignals: { hasPolicyLinks: true, hasCanonical: true, hasMetaDescription: true },
  });
  assert.equal(result.totalScore, 95);
  assert.equal(result.grade, 'A');
});

test('inspectVariantParity detects sold-out InStock & price mismatches and Liquid patch includes OfferShippingDetails', () => {
  const parity = inspectVariantParity(
    [
      {
        ok: true,
        url: 'https://demo-store.com/products/merino-tee',
        text: `<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Merino Tee',
          offers: {
            '@type': 'Offer',
            price: '48.00',
            availability: 'https://schema.org/InStock',
          },
        })}</script>`,
      },
    ],
    [
      {
        handle: 'merino-tee',
        title: 'Merino Tee',
        variants: [{ price: '64.00', available: false }],
      },
    ],
  );
  assert.equal(parity.checkedProducts, 1);
  assert.equal(parity.soldOutInStockMismatches, 1);
  assert.equal(parity.priceMismatches, 1);
  assert.equal(parity.notes.length, 2);

  const liquidPatch = buildLiquidSchemaPatch();
  assert.ok(liquidPatch.includes('MerchantReturnPolicy'));
  assert.ok(liquidPatch.includes('OfferShippingDetails'));
});

const CLI_PATH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'cartspec.mjs');

test('cartspec CLI --help displays --min-score usage', () => {
  const res = spawnSync('node', [CLI_PATH, '--help'], { encoding: 'utf8' });
  assert.equal(res.status, 0);
  assert.ok(res.stdout.includes('Usage: cartspec audit <store-domain> [--json] [--min-score <0-100>]'));
});

test('cartspec CLI validates --min-score range cleanly with exit code 2', () => {
  for (const badVal of ['abc', '-5', '150']) {
    const res = spawnSync('node', [CLI_PATH, 'audit', 'allbirds.com', `--min-score=${badVal}`], { encoding: 'utf8' });
    assert.equal(res.status, 2);
    assert.ok(res.stderr.includes('invalid --min-score'));
  }
});

test('classifyEvidenceTaxonomy & computeAgenticScore distinguish contradictions, human-policy fallbacks, and missing fields', () => {
  const baseInput = {
    robots: {
      bots: [
        { agent: 'OAI-SearchBot', status: 'allowed' },
        { agent: 'ChatGPT-User', status: 'allowed' },
        { agent: 'PerplexityBot', status: 'allowed' },
        { agent: 'Google-Extended', status: 'allowed' },
      ],
    },
    jsonLd: {
      organizationCount: 1,
      productCount: 1,
      hasOfferPrice: true,
      hasGtinOrSku: true,
      hasReturnPolicy: false,
      hasShippingDetails: false,
      hasAggregateRating: true,
    },
    catalog: { isShopifyProductsJson: true, sampledProducts: 1, summary: { averageAttributeScore: 80, missingBarcode: 0 } },
    discovery: { sitemapPresent: true, llmsTxtPresent: true, ucpPresent: true, mcpPresent: false },
  };

  // Fixture 1: Machine-readable details disagree with /products.json (Contradiction + penalty)
  const contradictionParity = { checkedProducts: 1, soldOutInStockMismatches: 1, priceMismatches: 1, notes: ['Drift'] };
  const cleanParity = { checkedProducts: 1, soldOutInStockMismatches: 0, priceMismatches: 0, notes: [] };
  const penalized = computeAgenticScore({
    ...baseInput,
    htmlSignals: { hasPolicyLinks: true, hasCanonical: true, hasMetaDescription: true },
    parity: contradictionParity,
  });
  const unpenalized = computeAgenticScore({
    ...baseInput,
    htmlSignals: { hasPolicyLinks: true, hasCanonical: true, hasMetaDescription: true },
    parity: cleanParity,
  });
  assert.equal(penalized.contradictionPenalty, 15);
  assert.equal(unpenalized.contradictionPenalty, 0);
  assert.equal(penalized.totalScore, unpenalized.totalScore - 15);

  const taxContradiction = classifyEvidenceTaxonomy({
    jsonLd: baseInput.jsonLd,
    htmlSignals: { hasPolicyLinks: true },
    parity: contradictionParity,
    catalog: baseInput.catalog,
  });
  assert.equal(taxContradiction.contradictions.length, 2);

  // Fixture 2: Machine-readable policy absent, human-readable policy present -> fallback bucket (NOT missing)
  const taxFallback = classifyEvidenceTaxonomy({
    jsonLd: baseInput.jsonLd,
    htmlSignals: { hasPolicyLinks: true },
    parity: cleanParity,
    catalog: baseInput.catalog,
  });
  assert.equal(taxFallback.humanPolicyFallbacks.length, 2);
  assert.equal(taxFallback.missingFields.length, 0);

  // Fixture 3: Both machine-readable and human-readable policy absent -> missingFields bucket
  const taxMissing = classifyEvidenceTaxonomy({
    jsonLd: baseInput.jsonLd,
    htmlSignals: { hasPolicyLinks: false },
    parity: cleanParity,
    catalog: baseInput.catalog,
  });
  assert.equal(taxMissing.humanPolicyFallbacks.length, 0);
  assert.equal(taxMissing.missingFields.length, 2);
});
