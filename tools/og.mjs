// The picture shown when a page of the site is shared (Open Graph, 1200 × 630), one per language:
// the hero title and chips of src/copy/<lang>.ts over the landscape, with the word card screen.
// Drawn with Edge (or Chrome) headless and saved as public/og/<lang>.jpg.
//   node tools/og.mjs
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'pl', 'vi', 'th', 'id', 'ar', 'ko', 'ja'];
const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const browser = process.env.BROWSER ?? BROWSERS.find(existsSync);
if (!browser) throw new Error('No Edge or Chrome found: set BROWSER to its path.');

const root = resolve('.');
const file = (path) => pathToFileURL(join(root, path)).href;
const font = (pkg, weight) => readFileSync(join(root, `node_modules/@fontsource/${pkg}/${weight}.css`), 'utf8')
  .replace(/url\(\.\/files\//g, `url(${file(`node_modules/@fontsource/${pkg}/files`)}/`);
const fonts = ['500', '700'].map((w) => font('schibsted-grotesk', w)).join('\n') + font('noto-serif-sc', '700');

/** A string value of the copy file, as written in it. */
const unquote = (s) => JSON.parse('"' + s.replace(/\\'/g, "'").replace(/"/g, '\\"') + '"');
function hero(lang) {
  const text = readFileSync(join(root, `src/copy/${lang}.ts`), 'utf8');
  const block = text.slice(text.indexOf('hero: {'));
  const title = unquote(block.match(/title: '((?:[^'\\]|\\.)*)'/)[1]);
  const chips = [...block.match(/chips: \[([^\]]*)\]/)[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => unquote(m[1]));
  return { title, chips };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function page(lang) {
  const { title, chips } = hero(lang);
  const rtl = lang === 'ar';
  return `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
${fonts}
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #f4f6f3; color: #17211d; font-family: 'Schibsted Grotesk', system-ui, sans-serif; position: relative; }
.land { position: absolute; inset: auto 0 0 0; height: 300px; background: url(${file('public/fondo-1200.webp')}) 18% 100% / auto 300px repeat-x; opacity: .55; }
.fade { position: absolute; inset: 0; background: linear-gradient(${rtl ? '270deg' : '90deg'}, #f4f6f3 0 46%, rgba(244,246,243,.0) 80%); }
.text { position: absolute; inset-block: 64px; inset-inline-start: 72px; width: 640px; display: flex; flex-direction: column; }
.mark { display: flex; align-items: center; gap: 16px; font-weight: 700; font-size: 40px; letter-spacing: -.01em; }
.seal { width: 64px; height: 64px; display: grid; place-items: center; background: #b8322a; color: #f4f6f3; border-radius: 8px; font: 700 40px/1 'Noto Serif SC', serif; }
h1 { margin-top: 48px; font-weight: 700; font-size: ${title.length > 40 ? 58 : 66}px; line-height: 1.08; letter-spacing: -.02em; }
.chips { margin-top: auto; display: flex; flex-wrap: wrap; gap: 12px; }
.chips span { font-weight: 500; font-size: 24px; padding: 10px 20px; border-radius: 999px; background: #d3e3da; color: #1d6b52; }
.phone { position: absolute; inset-inline-end: 80px; top: 52px; width: 300px; height: 640px; border-radius: 40px; border: 10px solid #17211d; background: #17211d url(${file(`public/shots/${lang}/wordcard.webp`)}) top / cover; box-shadow: 0 30px 60px rgba(23,33,29,.25); transform: rotate(${rtl ? 4 : -4}deg); }
</style></head><body>
<div class="land"></div><div class="fade"></div>
<div class="phone"></div>
<div class="text">
  <div class="mark"><span class="seal" lang="zh-CN">汉</span>SuperHSK</div>
  <h1>${esc(title)}</h1>
  <div class="chips">${chips.slice(0, 2).map((c) => `<span>${esc(c)}</span>`).join('')}</div>
</div>
</body></html>`;
}

const work = join(tmpdir(), 'superhsk-og');
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });
mkdirSync('public/og', { recursive: true });
for (const lang of LANGS) {
  const html = join(work, `${lang}.html`);
  const png = join(work, `${lang}.png`);
  writeFileSync(html, page(lang));
  execFileSync(browser, [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    `--user-data-dir=${join(work, 'profile')}`, '--window-size=1200,630', '--virtual-time-budget=3000',
    `--screenshot=${png}`, pathToFileURL(html).href,
  ], { stdio: 'ignore' });
  await sharp(png).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${lang}.jpg`);
  console.log(`public/og/${lang}.jpg`);
}
