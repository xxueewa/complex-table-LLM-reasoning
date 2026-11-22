// Render page rotated upright at SCALE, then crop rect (in rotated px) and save.
// usage: node _tmp_shot.js <id> <page> <scale> <x> <y> <w> <h> <out.png>
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

(async () => {
  const [id, pg, sc, x, y, w, h, outF] = process.argv.slice(2);
  const SCALE = parseFloat(sc);
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`)) }).promise;
  const page = await doc.getPage(+pg);
  const vp = page.getViewport({ scale: SCALE });
  const canvas = nc.createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = canvas.getContext('2d');
  const od = ctx.drawImage.bind(ctx);
  ctx.drawImage = function (img, ...r) { try { od(img, ...r); } catch (e) { } };
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  const R = nc.createCanvas(canvas.height, canvas.width);
  const rc = R.getContext('2d');
  rc.fillStyle = '#fff'; rc.fillRect(0, 0, R.width, R.height);
  rc.translate(R.width, 0); rc.rotate(Math.PI / 2);
  rc.drawImage(canvas, 0, 0);
  const C = nc.createCanvas(+w, +h);
  const cc = C.getContext('2d');
  cc.fillStyle = '#fff'; cc.fillRect(0, 0, C.width, C.height);
  cc.translate(-(+x), -(+y));
  const od2 = cc.drawImage.bind(cc);
  cc.drawImage = function (im, ...r) { try { od2(im, ...r); } catch (e) { } };
  cc.drawImage(R, 0, 0);
  fs.writeFileSync(outF, C.toBuffer('image/png'));
  console.log(outF, 'rotated=', R.width, R.height, 'crop=', w, h);
})().catch(e => console.error('ERR', e.stack));
