import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  ({ chromium } = require('playwright-core'));
}

const [dateLabel, addedCount, liveCount, outJpg] = process.argv.slice(2);
if (!dateLabel || !addedCount || !liveCount || !outJpg) {
  console.error('Usage: node render_flyer.mjs "Dec 31, 2026" 34 120 ./Youth_Cave_Jobs_Board_2026-12-31.jpg');
  process.exit(1);
}

const tplPath = path.join(__dirname, 'portrait_template.html');
let html = fs.readFileSync(tplPath, 'utf8');
html = html.replace(/<span class="date-badge">[^<]*<\/span>/, `<span class="date-badge">${dateLabel}</span>`);
html = html.replace(/<span class="stat-num">[^<]*<\/span>/, `<span class="stat-num">${addedCount}</span>`);
html = html.replace(/<span class="stat-num gold">[^<]*<\/span>/, `<span class="stat-num gold">${liveCount}</span>`);

const tmpHtml = path.join(os.tmpdir(), `youth_cave_flyer_${Date.now()}.html`);
fs.writeFileSync(tmpHtml, html, 'utf8');

const browser = await chromium.launch({
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none']
});
try {
  const page = await browser.newPage({
    viewport: { width: 890, height: 1120 },
    deviceScaleFactor: 1.5
  });
  await page.goto('file://' + tmpHtml, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.screenshot({ path: outJpg, type: 'jpeg', quality: 94 });
} finally {
  await browser.close();
  try { fs.unlinkSync(tmpHtml); } catch {}
}
console.log('Rendered', outJpg);
