// One-off generator for favicons and the social preview image. Run: node scripts/gen-icons.cjs
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const logo = fs.readFileSync(path.join(root, 'src/assets/logo.svg'), 'utf8');
const paths = logo.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const PLUM = '#522B58';

// The script "N" occupies roughly x 68..640 of the traced logo's coordinate space.
const markSvg = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" rx="${radius}" fill="${PLUM}"/>
<svg x="${size * 0.1}" y="${size * 0.1}" width="${size * 0.8}" height="${size * 0.8}" viewBox="40 480 540 540" fill="#fff" color="#fff">${paths}</svg>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${PLUM}"/>
<svg x="250" y="165" width="700" height="300" viewBox="68 520 1401 449" color="#fff">${paths}</svg>
<rect x="250" y="500" width="700" height="2" fill="#A596AD"/>
</svg>`;

const toIco = (png) => {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
  header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png]);
};

(async () => {
  const pub = path.join(root, 'public');
  fs.writeFileSync(path.join(pub, 'favicon.svg'), markSvg(64, 12).replace(/currentColor/g, '#fff'));
  const fav = Buffer.from(markSvg(512, 96).replace(/currentColor/g, '#fff'));
  const square = Buffer.from(markSvg(512, 0).replace(/currentColor/g, '#fff'));
  fs.writeFileSync(path.join(pub, 'favicon.ico'), toIco(await sharp(fav).resize(32, 32).png().toBuffer()));
  await sharp(square).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'));
  await sharp(square).resize(192, 192).png().toFile(path.join(pub, 'icon-192.png'));
  await sharp(square).resize(512, 512).png().toFile(path.join(pub, 'icon-512.png'));
  await sharp(Buffer.from(ogSvg.replace(/currentColor/g, '#fff'))).png({ compressionLevel: 9 }).toFile(path.join(pub, 'og-image.png'));
  console.log('icons written');
})();
