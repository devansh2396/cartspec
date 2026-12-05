#!/usr/bin/env node
/**
 * Records real browser walkthroughs of live https://cartspec.vespori.com/
 * and encodes crisp 16:9 (X) + 9:16 (YouTube Shorts) H.264 MP4s via ffmpeg.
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
  let videoPath;

  const browser = await chromium.launch({ headless: true });
  try {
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

  // Trim initial 1.2s white nav frame, encode crisp H.264 yuv420p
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

  // 9:16 vertical Short with Obsidian #09090B canvas and crisp headline/footer caption bands
  await execFileAsync('ffmpeg', [
    '-y',
    '-ss',
    '1.0',
    '-i',
    videoPath,
    '-f',
    'lavfi',
    '-i',
    'color=c=0x09090B:s=1080x1920:r=30',
    '-filter_complex',
    "[0:v]fps=30,scale=1040:585:flags=lanczos[fg];[1:v][fg]overlay=20:668:shortest=1,drawtext=text='We Audited 52 Top Shopify Stores':fontsize=52:fontcolor=0xFFFFFF:x=(w-text_w)/2:y=320,drawtext=text='83% Missing Return Policy JSON-LD':fontsize=42:fontcolor=0xFCD34D:x=(w-text_w)/2:y=410,drawtext=text='Audit Free in 5s  |  cartspec.vespori.com':fontsize=34:fontcolor=0x34D399:x=(w-text_w)/2:y=1420[out]",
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
