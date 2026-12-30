#!/usr/bin/env node
/**
 * Tiered WebGPU World Verification Runner (Playwright + Chromium)
 *
 * Captures 6 fixed camera poses (keys 1-6), runs the scripted fly-through benchmark (key B),
 * collects console/WGSL/WebGPU errors, and writes screenshots + verify_report.json.
 *
 * Usage:
 *   node scripts/verify_world.mjs --html dev.html --out verify_out --profile desktop-gpu
 *   node scripts/verify_world.mjs --html dev.html --out verify_out --profile laptop
 *   node scripts/verify_world.mjs --html dev.html --out verify_out --profile mobile
 *   node scripts/verify_world.mjs --html dev.html --out verify_out --profile fallback
 *
 * Prerequisite: npm install -D playwright
 */

import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith('--')) acc.push([cur.slice(2), arr[i + 1] && !arr[i + 1].startsWith('--') ? arr[i + 1] : 'true']);
    return acc;
  }, [])
);

const PROFILES = {
  'desktop-gpu': { width: 2560, height: 1440, dpr: 1, mobile: false, level: 0, gpu: true, benchWaitMs: 65000, maxAvgMs: 11.0, maxPeakMs: 16.7 },
  laptop: { width: 1920, height: 1080, dpr: 1, mobile: false, level: 1, gpu: true, benchWaitMs: 65000, maxAvgMs: 16.7, maxPeakMs: 22.0 },
  mobile: { width: 844, height: 390, dpr: 2, mobile: true, level: 2, gpu: true, benchWaitMs: 35000, maxAvgMs: 33.3, maxPeakMs: 50.0 },
  fallback: { width: 1280, height: 720, dpr: 1, mobile: false, level: 2, gpu: false, benchWaitMs: 15000, maxAvgMs: 999, maxPeakMs: 999 },
};

const profileName = args.profile || 'desktop-gpu';
const profile = PROFILES[profileName];
if (!profile) {
  console.error(`Unknown --profile "${profileName}". Valid: ${Object.keys(PROFILES).join(', ')}`);
  process.exit(1);
}

const htmlPath = path.resolve(args.html || 'dev.html');
const outDir = path.resolve(args.out || `verify_out_${profileName}`);
const skipBench = args['skip-bench'] === 'true';
const posesCount = Number(args.poses || 6);
mkdirSync(outDir, { recursive: true });

// Serve target HTML over localhost so WebGPU + localStorage behave identically to production
const htmlBytes = await readFile(htmlPath);
const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(htmlBytes);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const url = `http://127.0.0.1:${port}/`;

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('Playwright not installed. Run: npm install -D playwright && npx playwright install chromium');
  server.close();
  process.exit(2);
}

const launchArgs = [
  '--enable-unsafe-webgpu',
  '--enable-features=Vulkan,UseSkiaRenderer,WebGPUDeveloperFeatures',
  '--ignore-gpu-blocklist',
  '--disable-frame-rate-limit',
];
if (!profile.gpu) {
  launchArgs.push('--use-angle=swiftshader', '--enable-unsafe-swiftshader');
}

const browser = await chromium.launch({
  headless: args.headed !== 'true',
  args: launchArgs,
});

const context = await browser.newContext({
  viewport: { width: profile.width, height: profile.height },
  deviceScaleFactor: profile.dpr,
  hasTouch: profile.mobile,
  isMobile: profile.mobile,
});

const page = await context.newPage();
const consoleErrors = [];
const pageErrors = [];

page.on('console', (msg) => {
  if (msg.type() === 'error' || /webgpu|wgsl|validation/i.test(msg.text())) {
    consoleErrors.push(`[${msg.type()}] ${msg.text()}`);
  }
});
page.on('pageerror', (err) => pageErrors.push(String(err)));

// Force quality tier and full target pixel budget for deterministic verification
await page.addInitScript(({ lv, w, h }) => {
  try {
    const key = Object.keys(localStorage).find((k) => !k.endsWith('Load')) || 'worldQuality';
    localStorage.setItem('abyssal', `${lv},${w * h},1`);
    localStorage.setItem(key, `${lv},${w * h},1`);
  } catch {}
}, { lv: profile.level, w: profile.width, h: profile.height });

await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });

// Wait for canvas and start button (or scene ready state)
await page.waitForSelector('canvas', { timeout: 60000 });
await page.waitForTimeout(4000);

// Dismiss start menu if a primary button is visible
const startBtn = page.locator('button').first();
if (await startBtn.isVisible().catch(() => false)) {
  await startBtn.click().catch(() => {});
  await page.waitForTimeout(1000);
}

// Capture fixed poses 1..6
const poseFiles = [];
for (let i = 1; i <= posesCount; i++) {
  await page.keyboard.press(`Digit${i}`);
  await page.waitForTimeout(1200);
  const file = path.join(outDir, `pose_${i}.png`);
  await page.screenshot({ path: file });
  poseFiles.push(file);
  console.log(`Captured pose ${i}/${posesCount}: ${file}`);
}

// Capture fly-through strip + benchmark report (key B in dev.html)
let benchText = '';
const flyFrames = [];
if (!skipBench) {
  await page.keyboard.press('KeyB');
  const stripSamples = 6;
  const interval = Math.floor(profile.benchWaitMs / (stripSamples + 1));
  for (let s = 1; s <= stripSamples; s++) {
    await page.waitForTimeout(interval);
    const f = path.join(outDir, `fly_${s}.png`);
    await page.screenshot({ path: f });
    flyFrames.push(f);
  }
  await page.waitForTimeout(interval + 2000);
  benchText = await page.evaluate(() => {
    const el = document.querySelector('#info, #hud, pre, .stats');
    return el ? el.textContent.trim() : document.body.innerText.slice(0, 400);
  });
}

const gzBytes = gzipSync(htmlBytes, { level: 9 }).length;
const report = {
  profile: profileName,
  htmlPath,
  bundleKB: Number((statSync(htmlPath).size / 1024).toFixed(1)),
  gzipKB: Number((gzBytes / 1024).toFixed(1)),
  viewport: `${profile.width}x${profile.height}`,
  qualityLevel: profile.level,
  poses: poseFiles,
  flyFrames,
  benchText,
  consoleErrors,
  pageErrors,
  passedNoErrors: consoleErrors.length === 0 && pageErrors.length === 0,
};

const reportPath = path.join(outDir, 'verify_report.json');
writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log(`Verification report written to ${reportPath}`);

await browser.close();
server.close();

if (!report.passedNoErrors) {
  console.error('Verification failed with console/page errors:', { consoleErrors, pageErrors });
  process.exit(1);
}
