#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { auditStorefront } from '../src/audit.mjs';

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      json: { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
    },
  });

  if (values.help || positionals.length === 0) {
    console.log('Usage: cartspec audit <store-domain> [--json]');
    process.exit(values.help ? 0 : 2);
  }

  const target = positionals[0] === 'audit' ? positionals[1] : positionals[0];
  if (!target) {
    console.error('Error: missing <store-domain>. Example: cartspec audit allbirds.com');
    process.exit(2);
  }

  const report = await auditStorefront(target);
  if (values.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(`\nCartSpec Agentic Storefront Audit — ${report.domain} (${report.platform})`);
  console.log(`Score: ${report.score}/100 (Grade ${report.grade}) · ${report.durationMs}ms\n`);
  for (const b of report.breakdown) {
    console.log(`- ${b.label}: ${b.score}/${b.max}`);
  }
  console.log('\nAI Shopping Crawlers:');
  for (const bot of report.robots.bots) {
    console.log(`  • ${bot.agent}: ${bot.status.toUpperCase()} (${bot.rule})`);
  }
  if (report.catalog.isShopifyProductsJson) {
    console.log(
      `\nShopify Catalog Sample (${report.catalog.sampledProducts} SKUs): avg ${report.catalog.summary.averageAttributeScore}% complete · missing barcodes: ${report.catalog.summary.missingBarcode} · missing weight: ${report.catalog.summary.missingWeight}`,
    );
  }
  console.log('\nTop Fixes:');
  for (const fix of report.prioritizedFixes) {
    console.log(`  [${fix.severity.toUpperCase()}] ${fix.title}`);
  }
}

main().catch((err) => {
  console.error(`CartSpec error: ${err.message}`);
  process.exit(1);
});
