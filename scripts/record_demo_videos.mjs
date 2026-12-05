#!/usr/bin/env node
/**
 * Records real browser walkthroughs of live https://cartspec.vespori.com/
 * and encodes crisp 16:9 (X) + 9:16 (YouTube Shorts) H.264 MP4s via Playwright + ffmpeg.
 */

import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);
const { chromium } = require('/Users/dev/Antigravity/Incubator/ventures/democi/packages/democi/node_modules/playwright');

async function main() {
  const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const outDir = path.join(rootDir, 'gtm/social_assets');
  await fs.mkdir(outDir, { recursive: true });

  const tmpVideoDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cartspec-rec-'));
  const backdropPath = path.join(tmpVideoDir, 'backdrop-9x16.png');
  let videoPath;

  const browser = await chromium.launch({ headless: true });
  try {
    // Render crisp 1080x1920 Shorts background card cleanly in Chromium
    const bgPage = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await bgPage.setContent(`<!doctype html><html><body style="margin:0;width:1080px;height:1920px;background:radial-gradient(circle at 20% 10%,#0d2b20 0%,#09090b 55%,#09090b 100%);font-family:-apple-system,BlinkMacSystemFont,'Inter',sans-serif;color:#fafafa;display:flex;flex-direction:column;justify-content:space-between;padding:130px 64px 160px;box-sizing:border-box;">
      <div style="text-align:center;">
        <div style="display:inline-block;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.12);color:#6ee7b7;font-family:monospace;font-size:24px;font-weight:700;padding:10px 24px;border-radius:999px;">CARTSPEC LIVE BENCHMARK</div>
        <h1 style="margin:34px 0 18px;font-size:64px;line-height:1.1;font-weight:900;letter-spacing:-0.03em;">We Audited 52 Top Shopify &amp; DTC Stores</h1>
        <p style="margin:0;font-size:38px;font-weight:800;color:#fcd34d;">83% Miss Return Policy JSON-LD &bull; 87% Miss GTINs</p>
      </div>
      <div style="height:640px;"></div>
      <div style="text-align:center;">
        <div style="font-size:36px;font-weight:800;color:#34d399;font-family:monospace;">cartspec.vespori.com</div>
        <div style="margin-top:14px;font-size:26px;color:#a1a1aa;">Free 5s Store Audit &bull; 1-Click Shopify Metafield Sync</div>
      </div>
    </body></html>`);
    await bgPage.screenshot({ path: backdropPath });
    await bgPage.close();

    // Record real live desktop walkthrough
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: { dir: tmpVideoDir, size: { width: 1280, height: 720 } },
    });
    const page = await context.newPage();

    await page.goto('https://cartspec.vespori.com/?store=allbirds.com', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3200);
    await page.mouse.wheel(0, 520);
    await page.waitForTimeout(2600);
    await page.mouse.wheel(0, 620);
    await page.waitForTimeout(2800);

    await page.goto('https://cartspec.vespori.com/benchmark', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000);
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(2600);

    await page.goto('https://cartspec.vespori.com/audit/tecovas.com', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3200);
    await page.mouse.wheel(0, 420);
    await page.waitForTimeout(2400);

    const video = page.video();
    await context.close();
    videoPath = await video.path();
  } finally {
    await browser.close();
  }

  const mp416x9 = path.join(outDir, 'cartspec-demo-16x9.mp4');
  const mp49x16 = path.join(outDir, 'cartspec-short-9x16.mp4');
  const frame16x9 = path.join(outDir, 'cartspec-demo-16x9-frame.png');
  const frame9x16 = path.join(outDir, 'cartspec-short-9x16-frame.png');

  await execFileAsync('ffmpeg', [
    '-y',
    '-ss',
    '1.0',
    '-i',
    videoPath,
    '-vf',
    'fps=30,scale=1280:720:flags=lanczos',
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
    mp416x9,
  ]);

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
    mp49x16,
  ]);

  await execFileAsync('ffmpeg', ['-y', '-ss', '2.5', '-i', mp416x9, '-frames:v', '1', frame16x9]);
  await execFileAsync('ffmpeg', ['-y', '-ss', '2.5', '-i', mp49x16, '-frames:v', '1', frame9x16]);
  await fs.rm(tmpVideoDir, { recursive: true, force: true });

  console.log('Generated videos + preview frames in', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
