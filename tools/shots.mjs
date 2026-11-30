// The app screens on the site are the Google Play captures (emulator, 1080 × 1920) from the app
// repo: ../APK_Chino/docs/play/raw/<lang>/NN-name.png → public/shots/<lang>/name.webp (720 px).
// Play wants 16:9, but a phone of today is about 19.5:9, so each screen is made taller here: the
// longest band of rows that repeat unchanged in the lower part of the screen is stretched, the way the app
// itself lays out on a taller phone (content at the top, the bottom bar at the bottom).
//   node tools/shots.mjs
import sharp from 'sharp';
import { readdirSync, mkdirSync, rmSync } from 'node:fs';

const RAW = '../APK_Chino/docs/play/raw';
const TALL = 19.5 / 9;

/**
 * The middle of the longest run of rows that repeat unchanged (plain background, or the sides of
 * a box) between 45 % and 93 % of the height: repeating such a row leaves no seam.
 */
function plainRow(px, w, h, ch) {
  const row = w * ch;
  const same = (y) => {
    for (let i = 0; i < row; i++) if (Math.abs(px[y * row + i] - px[(y - 1) * row + i]) > 4) return false;
    return true;
  };
  let best = [Math.floor(h * 0.8), 0], run = 0;
  for (let y = Math.floor(h * 0.45); y < Math.floor(h * 0.93); y++) {
    run = same(y) ? run + 1 : 0;
    if (run > best[1]) best = [y - Math.floor(run / 2), run];
  }
  return best;
}

async function tall(path) {
  const { data, info } = await sharp(path).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;
  const [y, run] = plainRow(data, w, h, ch);
  const extra = Math.round(w * TALL) - h;
  if (run < 6) console.warn(`  no plain band in ${path}, stretched at ${y}`);
  const row = w * ch;
  const out = Buffer.alloc((h + extra) * row);
  data.copy(out, 0, 0, y * row);
  for (let i = 0; i < extra; i++) data.copy(out, (y + i) * row, y * row, (y + 1) * row);
  data.copy(out, (y + extra) * row, y * row);
  return sharp(out, { raw: { width: w, height: h + extra, channels: ch } });
}

rmSync('public/shots', { recursive: true, force: true });
for (const lang of readdirSync(RAW)) {
  mkdirSync(`public/shots/${lang}`, { recursive: true });
  for (const file of readdirSync(`${RAW}/${lang}`).filter((f) => f.endsWith('.png'))) {
    const name = file.replace(/^\d+-/, '').replace('.png', '');
    await (await tall(`${RAW}/${lang}/${file}`)).resize({ width: 720 }).webp({ quality: 82 }).toFile(`public/shots/${lang}/${name}.webp`);
  }
  console.log(lang);
}
