import sharp from 'sharp';

const mark = 'public/favicon.svg';
await sharp(mark).resize(32).png().toFile('public/favicon-32.png');
await sharp(mark)
  .resize(132)
  .extend({ top: 24, left: 24, right: 24, bottom: 24, background: '#eef4f5' })
  .flatten({ background: '#eef4f5' })
  .png()
  .toFile('public/apple-touch-icon.png');
