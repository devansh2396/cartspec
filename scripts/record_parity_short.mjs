#!/usr/bin/env node
/**
 * Records CartSpec Technical Teardown Short #2 ("Why Shopify Themes Tell ChatGPT Sold-Out SKUs Are InStock")
 * using live production pages on https://cartspec.vespori.com/ and Playwright + FFmpeg.
 */

import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);
const { chromium } = require('/Users/dev/Antigravity/Incubator/ventures/democi/packages/democi/node_modules/playwright');

async function main() {
  const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const outDir = path.join(rootDir, 'gtm/social_assets');
  await fs.mkdir(outDir, { recursive: true });

  const tmpVideoDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cartspec-parity-'));
  const backdropPath = path.join(tmpVideoDir, 'parity-backdrop-9x16.png');
  let videoPath;

  const browser = await chromium.launch({ headless: true });
  try {
    const bgPage = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await bgPage.setContent(`<!doctype html><html><body style="margin:0;width:1080px;height:1920px;background:radial-gradient(circle at 20% 10%,#0d2b20 0%,#09090b 55%,#09090b 100%);font-family:-apple-system,BlinkMacSystemFont,'Inter',sans-serif;color:#fafafa;display:flex;flex-direction:column;justify-content:space-between;padding:125px 60px 155px;box-sizing:border-box;">
      <div style="text-align:center;">
        <div style="display:inline-block;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.12);color:#6ee7b7;font-family:monospace;font-size:24px;font-weight:700;padding:10px 24px;border-radius:999px;">SHOPIFY JSON-LD BUG</div>
        <h1 style="margin:30px 0 18px;font-size:58px;line-height:1.12;font-weight:900;letter-spacing:-0.03em;">Why Shopify Themes Tell ChatGPT Sold-Out SKUs Are InStock</h1>
        <p style="margin:0;font-size:34px;font-weight:800;color:#fcd34d;">83% Miss Return Policy &bull; 88% Miss Shipping SLA</p>
      </div>
      <div style="height:640px;"></div>
      <div style="text-align:center;">
        <div style="font-size:36px;font-weight:800;color:#34d399;font-family:monospace;">npx cartspec audit &lt;domain&gt;</div>
        <div style="margin-top:14px;font-size:26px;color:#a1a1aa;">Free 5s Parity Audit + Liquid Fix &bull; cartspec.vespori.com</div>
      </div>
    </body></html>`);
    await bgPage.screenshot({ path: backdropPath });
    await bgPage.close();

    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: { dir: tmpVideoDir, size: { width: 1280, height: 720 } },
    });
    const page = await context.newPage();

    // 1. Live Liquid Return/Shipping JSON-LD guide
    await page.goto('https://cartspec.vespori.com/guides/shopify-merchant-return-policy-shipping-json-ld-liquid', {
      waitUntil: 'networkidle',
      timeout: 30000,
    });
    await page.waitForTimeout(2800);
    await page.mouse.wheel(0, 560);
    await page.waitForTimeout(2600);

    // 2. Live audit report + Variant Parity + Post-Audit Conversion Bridge
    await page.goto('https://cartspec.vespori.com/?store=allbirds.com', {
      waitUntil: 'networkidle',
      timeout: 30000,
    });
    await page.waitForTimeout(3200);
    await page.mouse.wheel(0, 620);
    await page.waitForTimeout(2800);
    await page.mouse.wheel(0, 640);
    await page.waitForTimeout(2600);

    // 3. Schema App comparison page
    await page.goto('https://cartspec.vespori.com/compare/schema-app', {
      waitUntil: 'networkidle',
      timeout: 30000,
    });
    await page.waitForTimeout(2800);
    await page.mouse.wheel(0, 420);
    await page.waitForTimeout(2200);

    const video = page.video();
    await context.close();
    videoPath = await video.path();
  } finally {
    await browser.close();
  }

  const mp4Path = path.join(outDir, 'cartspec-parity-short-9x16.mp4');
  const framePath = path.join(outDir, 'cartspec-parity-short-frame.png');

  await execFileAsync('ffmpeg', [
    '-y',
    '-loop',
    '1',
    '-i',
    backdropPath,
    '-ss',
    '1.0',
    '-i',
    videoPath,
    '-filter_complex',
    '[1:v]fps=30,scale=1040:585:flags=lanczos[fg];[0:v][fg]overlay=20:670:shortest=1[out]',
    '-map',
    '[out]',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '20',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    mp4Path,
  ]);

  await execFileAsync('ffmpeg', ['-y', '-ss', '2.5', '-i', mp4Path, '-frames:v', '1', framePath]);
  await fs.rm(tmpVideoDir, { recursive: true, force: true });

  console.log(JSON.stringify({ ok: true, mp4Path, framePath }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
