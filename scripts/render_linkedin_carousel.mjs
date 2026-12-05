#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/Users/dev/Antigravity/Incubator/ventures/democi/packages/democi/node_modules/playwright');

function esc(s) {
  return String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

async function main() {
  const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const dataset = JSON.parse(await fs.readFile(path.join(rootDir, 'apps/web/src/data/benchmark_2026_12.json'), 'utf8'));
  const { summary, brands } = dataset;

  const pdfPath = path.join(rootDir, 'gtm/social_assets/cartspec-52brand-carousel.pdf');
  const coverPath = path.join(rootDir, 'gtm/social_assets/cartspec-carousel-cover.png');

  const top3 = brands.slice(0, 3);
  const sampleGap = brands.find((b) => b.domain === 'gymshark.com') || brands[brands.length - 1];
  const allbirds = brands.find((b) => b.domain === 'allbirds.com') || brands[3];

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @page { size: 1080px 1350px; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif; background: #09090b; color: #fafafa; }
  .slide {
    width: 1080px;
    height: 1350px;
    padding: 76px;
    background: radial-gradient(circle at 20% 10%, #0d2b20 0%, #09090b 52%, #09090b 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
  }
  .slide:last-child { page-break-after: auto; }
  .head { display: flex; justify-content: space-between; align-items: center; }
  .brand { display: flex; align-items: center; gap: 14px; font-weight: 800; font-size: 26px; }
  .logo { width: 46px; height: 46px; border-radius: 10px; background: #10b981; color: #052e16; font-family: monospace; font-weight: 900; display: flex; align-items: center; justify-content: center; }
  .tag { font-family: monospace; font-size: 16px; color: #6ee7b7; border: 1px solid rgba(16,185,129,0.4); background: rgba(16,185,129,0.12); padding: 8px 18px; border-radius: 999px; }
  h1 { font-size: 68px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 800; }
  h2 { font-size: 52px; line-height: 1.12; letter-spacing: -0.03em; font-weight: 800; }
  p { font-size: 26px; line-height: 1.45; color: #a1a1aa; margin-top: 22px; }
  .box { background: #111114; border: 1px solid #27272a; border-radius: 22px; padding: 34px; margin-top: 26px; }
  .big-num { font-size: 86px; font-weight: 900; letter-spacing: -0.04em; }
  .green { color: #34d399; }
  .amber { color: #fcd34d; }
  .red { color: #fca5a5; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 28px; }
  .row { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid #27272a; font-size: 24px; }
  .row:last-child { border-bottom: none; }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
  .foot { display: flex; justify-content: space-between; font-family: monospace; font-size: 18px; color: #71717a; border-top: 1px solid #27272a; padding-top: 26px; }
  pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 20px; line-height: 1.55; white-space: pre-wrap; color: #e4e4e7; }
</style>
</head>
<body>
  <!-- Slide 1 -->
  <section class="slide">
    <div class="head">
      <div class="brand"><div class="logo">CS</div> CartSpec</div>
      <div class="tag">SLIDE 1 / 6</div>
    </div>
    <div>
      <h1>We Audited ${esc(summary.totalBrands)} Top DTC Brands for AI Shopping Agents.</h1>
      <p>Shopify, ChatGPT Shopping, Perplexity &amp; UCP read structured protocols — not pretty homepages. Most stores are invisible.</p>
      <div class="box">
        <div class="big-num green">${esc(summary.avgScore)}<span style="font-size:42px;color:#71717a"> / 100</span></div>
        <p style="margin-top:8px;">Average Agentic Storefront Readiness Score across ${esc(summary.shopifyCount)} Shopify + ${esc(summary.totalBrands - summary.shopifyCount)} custom brands.</p>
      </div>
    </div>
    <div class="foot"><span>Swipe to see why top stores get skipped -&gt;</span><span>cartspec.vespori.com/benchmark</span></div>
  </section>

  <!-- Slide 2 -->
  <section class="slide">
    <div class="head">
      <div class="brand"><div class="logo">CS</div> The 3 Silent Drop-Offs</div>
      <div class="tag">SLIDE 2 / 6</div>
    </div>
    <div>
      <h2>Why ${esc(summary.missingReturnPolicyPct)}%+ of Stores Lose AI Buyer Filters</h2>
      <div class="box"><div class="big-num amber">${esc(summary.missingReturnPolicyPct)}%</div><p style="margin-top:6px;">Missing <b>MerchantReturnPolicy</b> JSON-LD on product pages</p></div>
      <div class="box"><div class="big-num amber">${esc(summary.missingShippingDetailsPct)}%</div><p style="margin-top:6px;">Missing <b>OfferShippingDetails</b> delivery SLA metadata</p></div>
      <div class="box"><div class="big-num red">${esc(summary.missingBarcodePct)}%</div><p style="margin-top:6px;">Omit variant GTIN / UPC barcodes in sampled Shopify SKUs</p></div>
    </div>
    <div class="foot"><span>Footer return links only help humans, not agents</span><span>cartspec.vespori.com/benchmark</span></div>
  </section>

  <!-- Slide 3 -->
  <section class="slide">
    <div class="head">
      <div class="brand"><div class="logo">CS</div> Leaders vs. Laggards</div>
      <div class="tag">SLIDE 3 / 6</div>
    </div>
    <div>
      <h2>Reproducible Live Scores From Dec 2026</h2>
      <div class="box">
        ${top3
          .map(
            (b) => `<div class="row"><span><b>${esc(b.brand)}</b> (${esc(b.domain)})</span><span class="mono green"><b>${b.score}/100 (${esc(b.grade)})</b></span></div>`,
          )
          .join('')}
        <div class="row"><span><b>${esc(allbirds.brand)}</b> (${esc(allbirds.domain)})</span><span class="mono amber"><b>${allbirds.score}/100 (${esc(allbirds.grade)})</b></span></div>
        <div class="row"><span><b>${esc(sampleGap.brand)}</b> (${esc(sampleGap.domain)})</span><span class="mono red"><b>${sampleGap.score}/100 (${esc(sampleGap.grade)})</b></span></div>
      </div>
      <p>Top scorers expose explicit MerchantReturnPolicy, OfferShippingDetails &amp; clean crawler rules so AI shopping engines verify trust before recommending.</p>
    </div>
    <div class="foot"><span>Verify any store URL live in 5s</span><span>cartspec.vespori.com/audit</span></div>
  </section>

  <!-- Slide 4 -->
  <section class="slide">
    <div class="head">
      <div class="brand"><div class="logo">CS</div> Raw vs. Enriched Machine View</div>
      <div class="tag">SLIDE 4 / 6</div>
    </div>
    <div>
      <h2>What ChatGPT Sees Before vs. After CartSpec</h2>
      <div class="box" style="border-color:rgba(245,158,11,0.45);">
        <div class="mono amber" style="font-size:18px;margin-bottom:14px;">RAW STOREFRONT TODAY</div>
        <pre>{
  "return_policy": "UNKNOWN",
  "shipping_sla": "UNKNOWN",
  "variant_gtin": "MISSING",
  "materials": "Unstructured paragraph prose"
}</pre>
      </div>
      <div class="box" style="border-color:rgba(16,185,129,0.5);">
        <div class="mono green" style="font-size:18px;margin-bottom:14px;">WITH CARTSPEC + SHOPIFY SYNC</div>
        <pre>{
  "return_policy": "30-Day Free Return JSON-LD",
  "shipping_sla": "Handling + Transit Verified",
  "cartspec.agent_summary": "Verified SKU facts",
  "cartspec.detected_materials": "merino wool, tree fiber"
}</pre>
      </div>
    </div>
    <div class="foot"><span>Zero hallucinated claims — deterministic extraction</span><span>cartspec.vespori.com</span></div>
  </section>

  <!-- Slide 5 -->
  <section class="slide">
    <div class="head">
      <div class="brand"><div class="logo">CS</div> 1-Click Safe Shopify Write-Back</div>
      <div class="tag">SLIDE 5 / 6</div>
    </div>
    <div>
      <h2>Enrich Private &amp; Active SKUs With Zero Theme Risk</h2>
      <div class="box">
        <div class="row"><span>OAuth 2.0 Admin GraphQL Sync</span><span class="mono green">Scoped Read/Write</span></div>
        <div class="row"><span>Isolated Namespace Only</span><span class="mono green">cartspec.*</span></div>
        <div class="row"><span>Reversible With 1 Click</span><span class="mono green">metafieldsDelete Rollback</span></div>
        <div class="row"><span>Verified on Shopify Dev Store</span><span class="mono green">41% -&gt; 48% Live</span></div>
      </div>
      <p>Never overwrites existing metafields or invents fake attributes. Shows Before -&gt; After diffs before touching your catalog.</p>
    </div>
    <div class="foot"><span>Audit + CSV Free · Pro $29/mo (14-Day Trial)</span><span>cartspec.vespori.com</span></div>
  </section>

  <!-- Slide 6 -->
  <section class="slide">
    <div class="head">
      <div class="brand"><div class="logo">CS</div> Run Your Free 5-Second Audit</div>
      <div class="tag">SLIDE 6 / 6</div>
    </div>
    <div>
      <h1>See Why AI Shopping Agents Skip Your Store.</h1>
      <p>Inspect robots.txt crawlers, return &amp; shipping JSON-LD, UCP endpoints, and export a Shopify Metafield CSV in 5 seconds — free forever.</p>
      <div class="box" style="border-color:rgba(16,185,129,0.5);background:rgba(16,185,129,0.08);">
        <div class="mono green" style="font-size:28px;font-weight:800;">https://cartspec.vespori.com</div>
        <div class="mono" style="font-size:22px;color:#d4d4d8;margin-top:14px;">Full 52-Brand Study: /benchmark</div>
      </div>
    </div>
    <div class="foot"><span>Built by ShipCraft Labs</span><span>hello@vespori.com</span></div>
  </section>
</body>
</html>`;

  await fs.mkdir(path.dirname(pdfPath), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.screenshot({ path: coverPath });
    await page.pdf({
      path: pdfPath,
      width: '1080px',
      height: '1350px',
      printBackground: true,
      preferCSSPageSize: true,
    });
  } finally {
    await browser.close();
  }
  console.log(`Generated ${pdfPath} and cover ${coverPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
