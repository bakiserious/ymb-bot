// Eski siteden indirilen fotoğrafları WebP'ye çevirir. Kaynak: scratchpad/old/dl/images
import sharp from 'sharp';
import fs from 'node:fs';
const SRC = process.argv[2];
const OUT = 'src/img';
const map = {
  'facade': 'gallery/b/1.jpeg', 'facade-2': 'gallery/b/4.jpeg',
  'terrace': 'gallery/b/2.jpeg', 'terrace-2': 'gallery/b/3.jpeg',
  'breakfast': 'gallery/b/8.jpeg', 'breakfast-2': 'gallery/b/9.jpeg', 'breakfast-3': 'gallery/b/10.jpeg',
  'stairs': 'gallery/b/11.jpeg', 'entrance': 'about.jpg',
  ...Object.fromEntries([1,2,3,4,5,6,7].map(i => [`french-${i}`, `room/french/${i}.jpg`])),
  ...Object.fromEntries([1,2,3,4,5,6].map(i => [`twin-${i}`, `room/twin/${i}.jpg`])),
  ...Object.fromEntries([1,2,3,4,5].map(i => [`triple-${i}`, `gallery/b/trp${i}.jpg`])),
  ...Object.fromEntries([1,2,3,4].map(i => [`economy-${i}`, `gallery/b/eko${i}.jpg`])),
};
const meta = {};
for (const [name, rel] of Object.entries(map)) {
  const img = sharp(`${SRC}/${rel}`).rotate();
  const { width, height } = await img.metadata();
  const w = Math.min(width, 1280);
  const info = await img.clone().resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(`${OUT}/${name}.webp`);
  await img.clone().resize({ width: 560 }).webp({ quality: 68, effort: 6 }).toFile(`${OUT}/${name}-sm.webp`);
  meta[name] = { w: info.width, h: info.height };
}
fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
console.log(Object.keys(meta).length, 'images');
