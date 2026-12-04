// Builds responsive WebP portraits + social share image from G1.png (sharp)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('public/assets', { recursive: true });
for (const w of [480, 720, 1080]) {
  await sharp('G1.png').resize({ width: w }).webp({ quality: 82 }).toFile(`public/assets/portrait-${w}.webp`);
}
await sharp('G1.png')
  .resize(1200, 630, { fit: 'cover', position: 'north' })
  .jpeg({ quality: 82 })
  .toFile('public/assets/og-image.jpg');
console.log('images built');
