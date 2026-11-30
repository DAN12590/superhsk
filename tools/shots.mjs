// The app screens on the site are the Google Play captures (emulator, 1080 × 1920) from the app
// repo: ../APK_Chino/docs/play/raw/<lang>/NN-name.png → public/shots/<lang>/name.webp (720 px).
//   node tools/shots.mjs
import sharp from 'sharp';
import { readdirSync, mkdirSync, rmSync } from 'node:fs';

const RAW = '../APK_Chino/docs/play/raw';
rmSync('public/shots', { recursive: true, force: true });
for (const lang of readdirSync(RAW)) {
  mkdirSync(`public/shots/${lang}`, { recursive: true });
  for (const file of readdirSync(`${RAW}/${lang}`).filter((f) => f.endsWith('.png'))) {
    const name = file.replace(/^\d+-/, '').replace('.png', '');
    await sharp(`${RAW}/${lang}/${file}`).resize({ width: 720 }).webp({ quality: 82 }).toFile(`public/shots/${lang}/${name}.webp`);
  }
  console.log(lang);
}
