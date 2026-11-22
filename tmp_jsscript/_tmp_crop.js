// Crop a region out of a PNG (no scaling).
// usage: node _tmp_crop.js <in.png> <x> <y> <w> <h> <out.png>
const fs = require('fs');
const nc = require('@napi-rs/canvas');
(async () => {
  const [inF, x, y, w, h, outF] = process.argv.slice(2);
  const img = await nc.loadImage(fs.readFileSync(inF));
  const c = nc.createCanvas(+w, +h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.translate(-(+(x)), -(+(y)));
  const od = ctx.drawImage.bind(ctx);
  ctx.drawImage = function (im, ...r) { try { od(im, ...r); } catch (e) { } };
  ctx.drawImage(img, 0, 0);
  fs.writeFileSync(outF, c.toBuffer('image/png'));
  console.log(outF, img.width, img.height);
})().catch(e => console.error('ERR', e.stack));
