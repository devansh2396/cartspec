#!/usr/bin/env node
/**
 * Runs deterministic CartSpec live audits across a curated list of real DTC storefronts
 * and stores only verified HTTP 200 results into apps/web/src/data/benchmark_2026_12.json.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { auditStorefront } from '../packages/auditor/src/audit.mjs';

const TARGETS = [
  // Apparel & Footwear
  { domain: 'allbirds.com', brand: 'Allbirds', category: 'Apparel & Footwear' },
  { domain: 'gymshark.com', brand: 'Gymshark', category: 'Apparel & Footwear' },
  { domain: 'bombas.com', brand: 'Bombas', category: 'Apparel & Footwear' },
  { domain: 'untuckit.com', brand: 'UNTUCKit', category: 'Apparel & Footwear' },
  { domain: 'chubbiesshorts.com', brand: 'Chubbies', category: 'Apparel & Footwear' },
  { domain: 'rothys.com', brand: 'Rothy\'s', category: 'Apparel & Footwear' },
  { domain: 'taylorstitch.com', brand: 'Taylor Stitch', category: 'Apparel & Footwear' },
  { domain: 'fahertybrand.com', brand: 'Faherty', category: 'Apparel & Footwear' },
  { domain: 'buytentree.com', brand: 'tentree', category: 'Apparel & Footwear' },
  { domain: 'tentree.com', brand: 'tentree', category: 'Apparel & Footwear' },
  { domain: 'mackweldon.com', brand: 'Mack Weldon', category: 'Apparel & Footwear' },
  { domain: 'tecova.com', brand: 'Tecovas', category: 'Apparel & Footwear' },
  { domain: 'tecovas.com', brand: 'Tecovas', category: 'Apparel & Footwear' },
  // Beauty & Wellness
  { domain: 'glossier.com', brand: 'Glossier', category: 'Beauty & Wellness' },
  { domain: 'colourpop.com', brand: 'ColourPop', category: 'Beauty & Wellness' },
  { domain: 'kyliecosmetics.com', brand: 'Kylie Cosmetics', category: 'Beauty & Wellness' },
  { domain: 'jonesroadbeauty.com', brand: 'Jones Road Beauty', category: 'Beauty & Wellness' },
  { domain: 'nativecos.com', brand: 'Native', category: 'Beauty & Wellness' },
  { domain: 'hismileteeth.com', brand: 'HiSmile', category: 'Beauty & Wellness' },
  { domain: 'ritual.com', brand: 'Ritual', category: 'Beauty & Wellness' },
  { domain: 'seed.com', brand: 'Seed', category: 'Beauty & Wellness' },
  { domain: 'drinkag1.com', brand: 'AG1', category: 'Beauty & Wellness' },
  { domain: 'cymbiotika.com', brand: 'Cymbiotika', category: 'Beauty & Wellness' },
  { domain: 'meritbeauty.com', brand: 'MERIT', category: 'Beauty & Wellness' },
  // Home & Kitchen
  { domain: 'fromourplace.com', brand: 'Our Place', category: 'Home & Kitchen' },
  { domain: 'brooklinen.com', brand: 'Brooklinen', category: 'Home & Kitchen' },
  { domain: 'parachutehome.com', brand: 'Parachute', category: 'Home & Kitchen' },
  { domain: 'hexclad.com', brand: 'HexClad', category: 'Home & Kitchen' },
  { domain: 'carawayhome.com', brand: 'Caraway', category: 'Home & Kitchen' },
  { domain: 'madeincookware.com', brand: 'Made In', category: 'Home & Kitchen' },
  { domain: 'rufflebutts.com', brand: 'RuffleButts', category: 'Apparel & Footwear' },
  { domain: 'solostove.com', brand: 'Solo Stove', category: 'Home & Kitchen' },
  { domain: 'fellowproducts.com', brand: 'Fellow', category: 'Home & Kitchen' },
  { domain: 'ruggable.com', brand: 'Ruggable', category: 'Home & Kitchen' },
  { domain: 'tuftandneedle.com', brand: 'Tuft & Needle', category: 'Home & Kitchen' },
  // Gear & Accessories
  { domain: 'ridge.com', brand: 'Ridge', category: 'Gear & Accessories' },
  { domain: 'bellroy.com', brand: 'Bellroy', category: 'Gear & Accessories' },
  { domain: 'peakdesign.com', brand: 'Peak Design', category: 'Gear & Accessories' },
  { domain: 'awaytravel.com', brand: 'Away', category: 'Gear & Accessories' },
  { domain: 'monos.com', brand: 'Monos', category: 'Gear & Accessories' },
  { domain: 'beistravel.com', brand: 'BÉIS', category: 'Gear & Accessories' },
  { domain: 'pura.com', brand: 'Pura', category: 'Home & Kitchen' },
  { domain: 'hydrojug.com', brand: 'HydroJug', category: 'Gear & Accessories' },
  { domain: 'simplemodern.com', brand: 'Simple Modern', category: 'Gear & Accessories' },
  { domain: 'casetify.com', brand: 'CASETiFY', category: 'Gear & Accessories' },
  { domain: 'quadlockcase.com', brand: 'Quad Lock', category: 'Gear & Accessories' },
  { domain: 'dbrand.com', brand: 'dbrand', category: 'Gear & Accessories' },
  // Food & Beverage
  { domain: 'liquiddeath.com', brand: 'Liquid Death', category: 'Food & Beverage' },
  { domain: 'drinkolipop.com', brand: 'OLIPOP', category: 'Food & Beverage' },
  { domain: 'poppi.com', brand: 'Poppi', category: 'Food & Beverage' },
  { domain: 'drinkpoppi.com', brand: 'Poppi', category: 'Food & Beverage' },
  { domain: 'magicspoon.com', brand: 'Magic Spoon', category: 'Food & Beverage' },
  { domain: 'chomps.com', brand: 'Chomps', category: 'Food & Beverage' },
  { domain: 'mudwtr.com', brand: 'MUD\\WTR', category: 'Food & Beverage' },
  { domain: 'chamberlaincoffee.com', brand: 'Chamberlain Coffee', category: 'Food & Beverage' },
  { domain: 'eatbanza.com', brand: 'Banza', category: 'Food & Beverage' },
  { domain: 'trubar.com', brand: 'TRUBAR', category: 'Food & Beverage' },
  { domain: 'feastables.com', brand: 'Feastables', category: 'Food & Beverage' },
  { domain: 'beardedbrothers.com', brand: 'Bearded Brothers', category: 'Food & Beverage' },
];

async function runPool(items, concurrency, fn) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return results;
}

async function main() {
  const dedupedTargets = [];
  const seenDomains = new Set();
  for (const t of TARGETS) {
    if (!seenDomains.has(t.domain)) {
      seenDomains.add(t.domain);
      dedupedTargets.push(t);
    }
  }

  console.log(`Auditing ${dedupedTargets.length} live storefronts...`);
  const raw = await runPool(dedupedTargets, 5, async (target) => {
    try {
      const report = await Promise.race([
        auditStorefront(target.domain),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Audit timeout')), 18000)),
      ]);
      // Verify real store content came back (either HTML signals, robots, JSON-LD, or Shopify products)
      const isRealReachable =
        report.catalog.sampledProducts > 0 ||
        report.jsonLd.totalBlocks > 0 ||
        report.htmlSignals.hasCanonical ||
        report.robots.present;
      if (!isRealReachable) {
        console.log(`SKIP (empty/blocked): ${target.domain}`);
        return null;
      }
      console.log(
        `OK ${report.domain} | score=${report.score} (${report.grade}) | platform=${report.platform} | skus=${report.catalog.sampledProducts} | ret=${report.jsonLd.hasReturnPolicy} | ship=${report.jsonLd.hasShippingDetails}`,
      );
      return {
        brand: target.brand,
        domain: report.domain,
        category: target.category,
        platform: report.platform,
        score: report.score,
        grade: report.grade,
        durationMs: report.durationMs,
        sampledProducts: report.catalog.sampledProducts,
        averageAttributeScore: report.catalog.summary.averageAttributeScore,
        missingBarcodeProducts: report.catalog.summary.missingBarcode,
        blockedBots: report.robots.bots.filter((b) => b.status === 'blocked').map((b) => b.agent),
        restrictedBots: report.robots.bots.filter((b) => b.status === 'restricted').map((b) => b.agent),
        hasReturnPolicy: report.jsonLd.hasReturnPolicy,
        hasShippingDetails: report.jsonLd.hasShippingDetails,
        hasGtinOrSku: report.jsonLd.hasGtinOrSku,
        llmsTxtPresent: report.discovery.llmsTxtPresent,
        ucpPresent: report.discovery.ucpPresent,
      };
    } catch (err) {
      console.log(`SKIP (${err instanceof Error ? err.message : String(err)}): ${target.domain}`);
      return null;
    }
  });

  // Deduplicate by brand name keeping first live reachable storefront
  const seenBrands = new Set();
  const rows = [];
  for (const r of raw) {
    if (!r) continue;
    if (seenBrands.has(r.brand)) continue;
    seenBrands.add(r.brand);
    rows.push(r);
  }

  rows.sort((a, b) => b.score - a.score || a.brand.localeCompare(b.brand));

  const n = rows.length;
  const pct = (count) => (n ? Math.round((count / n) * 100) : 0);
  const shopifyRows = rows.filter((r) => r.platform === 'Shopify');
  const sN = shopifyRows.length;

  const categories = [...new Set(rows.map((r) => r.category))].map((category) => {
    const group = rows.filter((r) => r.category === category);
    return {
      category,
      brandsCount: group.length,
      avgScore: Math.round(group.reduce((s, r) => s + r.score, 0) / group.length),
      missingReturnPolicyPct: Math.round((group.filter((r) => !r.hasReturnPolicy).length / group.length) * 100),
      blockingAiPct: Math.round((group.filter((r) => r.blockedBots.length > 0).length / group.length) * 100),
    };
  });

  const dataset = {
    generatedAt: new Date().toISOString(),
    methodology:
      'Automated live HTTP/HTTPS protocol audit of robots.txt (7 AI shopping crawlers), HTML Schema.org JSON-LD (Product, Offer, MerchantReturnPolicy, OfferShippingDetails), /llms.txt, /.well-known/ucp, and Shopify /products.json (up to 25 SKUs per store).',
    summary: {
      totalBrands: n,
      shopifyCount: sN,
      avgScore: n ? Math.round(rows.reduce((s, r) => s + r.score, 0) / n) : 0,
      missingReturnPolicyPct: pct(rows.filter((r) => !r.hasReturnPolicy).length),
      missingShippingDetailsPct: pct(rows.filter((r) => !r.hasShippingDetails).length),
      missingBarcodePct: sN
        ? Math.round(
            (shopifyRows.filter((r) => r.sampledProducts > 0 && r.missingBarcodeProducts === r.sampledProducts).length /
              sN) *
              100,
          )
        : 0,
      missingLlmsTxtPct: pct(rows.filter((r) => !r.llmsTxtPresent).length),
      missingUcpPct: pct(rows.filter((r) => !r.ucpPresent).length),
      blockingAnyAiBotPct: pct(rows.filter((r) => r.blockedBots.length > 0).length),
    },
    categories,
    brands: rows,
  };

  const outPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../apps/web/src/data/benchmark_2026_12.json');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(dataset, null, 2) + '\n', 'utf8');
  console.log(`\nWrote ${n} verified brand audits to ${outPath}`);
  console.log('Summary:', JSON.stringify(dataset.summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
