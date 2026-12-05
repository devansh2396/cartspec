#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/Users/dev/Antigravity/Incubator/ventures/democi/packages/democi/node_modules/playwright');

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

async function main() {
  const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const dataPath = path.join(rootDir, 'apps/web/src/data/benchmark_2026_12.json');
  const outPath = path.join(rootDir, 'gtm/social_assets/cartspec-benchmark-52brands.png');

  const dataset = JSON.parse(await fs.readFile(dataPath, 'utf8'));
  const { summary, brands } = dataset;

  const pickDomains = ['tecovas.com', 'fahertybrand.com', 'awaytravel.com', 'allbirds.com', 'gymshark.com', 'brooklinen.com'];
  const featured = pickDomains
    .map((d) => brands.find((b) => b.domain === d))
    .filter(Boolean);

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1600px;
    height: 900px;
    background: radial-gradient(circle at 15% 10%, #0d2b20 0%, #09090b 48%, #09090b 100%);
    color: #fafafa;
    font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif;
    padding: 56px 64px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .logo {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: #10b981;
    color: #052e16;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-weight: 800;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .brand-name { font-size: 24px; font-weight: 800; letter-spacing: -0.02em; }
  .pill {
    border: 1px solid rgba(16, 185, 129, 0.4);
    background: rgba(16, 185, 129, 0.12);
    color: #6ee7b7;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 15px;
    font-weight: 700;
    padding: 8px 18px;
    border-radius: 999px;
  }
  h1 {
    font-size: 48px;
    font-weight: 800;
    line-height: 1.12;
    letter-spacing: -0.03em;
    max-width: 1200px;
  }
  .sub {
    margin-top: 12px;
    font-size: 20px;
    color: #a1a1aa;
  }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
  .card {
    background: #111114;
    border: 1px solid #27272a;
    border-radius: 18px;
    padding: 24px 26px;
  }
  .card-label {
    font-size: 15px;
    color: #a1a1aa;
    font-weight: 500;
  }
  .card-val {
    margin-top: 8px;
    font-size: 46px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
  .green { color: #34d399; }
  .amber { color: #fcd34d; }
  .red { color: #fca5a5; }
  .card-foot {
    margin-top: 6px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13px;
    color: #71717a;
  }
  .bars-box {
    background: #111114;
    border: 1px solid #27272a;
    border-radius: 18px;
    padding: 26px 32px;
  }
  .bars-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #a1a1aa;
  }
  .bars-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px 40px;
  }
  .bar-row {
    display: grid;
    grid-template-columns: 160px 1fr 78px;
    align-items: center;
    gap: 16px;
  }
  .bar-name { font-size: 18px; font-weight: 700; color: #f4f4f5; }
  .bar-track {
    height: 14px;
    border-radius: 999px;
    background: #27272a;
    overflow: hidden;
  }
  .bar-fill { height: 100%; border-radius: 999px; }
  .fill-high { background: #10b981; }
  .fill-mid { background: #f59e0b; }
  .bar-score {
    text-align: right;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 18px;
    font-weight: 800;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 15px;
    color: #71717a;
  }
</style>
</head>
<body>
  <div class="topbar">
    <div class="brand">
      <div class="logo">CS</div>
      <div class="brand-name">CartSpec</div>
    </div>
    <div class="pill">LIVE EMPIRICAL AUDIT &bull; ${esc(summary.totalBrands)} DTC STOREFRONTS (${esc(summary.shopifyCount)} SHOPIFY)</div>
  </div>

  <div>
    <h1>2026–2027 Agentic Storefront Readiness Benchmark</h1>
    <div class="sub">Deterministic inspection of AI crawler rules, Schema.org policy JSON-LD, /llms.txt, UCP, and sampled Shopify SKUs.</div>
  </div>

  <div class="stats-grid">
    <div class="card">
      <div class="card-label">Average Readiness Score</div>
      <div class="card-val green">${esc(summary.avgScore)}<span style="font-size:26px;color:#71717a">/100</span></div>
      <div class="card-foot">Across ${esc(summary.totalBrands)} live brands</div>
    </div>
    <div class="card">
      <div class="card-label">Missing Return JSON-LD</div>
      <div class="card-val amber">${esc(summary.missingReturnPolicyPct)}%</div>
      <div class="card-foot">Lack MerchantReturnPolicy</div>
    </div>
    <div class="card">
      <div class="card-label">Missing Shipping JSON-LD</div>
      <div class="card-val amber">${esc(summary.missingShippingDetailsPct)}%</div>
      <div class="card-foot">Lack OfferShippingDetails</div>
    </div>
    <div class="card">
      <div class="card-label">Missing Variant GTINs</div>
      <div class="card-val red">${esc(summary.missingBarcodePct)}%</div>
      <div class="card-foot">Sampled Shopify catalogs</div>
    </div>
  </div>

  <div class="bars-box">
    <div class="bars-head">
      <span>Sampled Brand Leaderboard (Reproducible Live)</span>
      <span>ChatGPT Shopping &middot; Perplexity &middot; UCP Protocol Score</span>
    </div>
    <div class="bars-grid">
      ${featured
        .map(
          (b) => `
        <div class="bar-row">
          <div class="bar-name">${esc(b.brand)}</div>
          <div class="bar-track">
            <div class="bar-fill ${b.score >= 80 ? 'fill-high' : 'fill-mid'}" style="width:${b.score}%"></div>
          </div>
          <div class="bar-score ${b.score >= 80 ? 'green' : 'amber'}">${b.score}/100</div>
        </div>`,
        )
        .join('')}
    </div>
  </div>

  <div class="footer">
    <span>cartspec.vespori.com/benchmark &bull; Audit your store in 5s</span>
    <span>ShipCraft Labs &bull; Dec 2026</span>
  </div>
</body>
</html>`;

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.screenshot({ path: outPath });
  } finally {
    await browser.close();
  }
  console.log(`Rendered ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
