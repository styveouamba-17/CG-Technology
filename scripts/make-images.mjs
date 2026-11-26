// Génère favicon PNG, apple-touch-icon et image Open Graph à partir des fichiers de marque.
import sharp from 'sharp';
await sharp('public/favicon.svg', { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp('cg-photo-profil.png').resize(180, 180).png().toFile('public/apple-touch-icon.png');
const logo = await sharp('cg-logo-slogan.png').resize({ width: 880 }).toBuffer();
const meta = await sharp(logo).metadata();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([
    { input: logo, left: Math.round((1200 - meta.width) / 2), top: Math.round((630 - meta.height) / 2) - 20 },
    { input: Buffer.from('<svg width="1200" height="14"><rect width="1200" height="14" fill="#03203D"/><rect width="140" height="14" fill="#EB2F33"/></svg>'), left: 0, top: 616 },
  ])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');
console.log('ok');
