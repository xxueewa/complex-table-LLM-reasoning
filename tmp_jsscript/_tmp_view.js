// Render a page rotated 90 CW so the vertical text is upright, then crop a region.
// usage: node _tmp_view.js <id> <page> <scale> [outW] [outH]
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '4');
  const out = process.argv[5] || `/tmp/v_${id}_p${pageNum}.png`;
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`)) }).promise;
  const page = await doc.getPage(pageNum);
  const vp = page.getViewport({ scale: SCALE });
  const canvas = nc.createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = canvas.getContext('2d');
  const od = ctx.drawImage.bind(ctx);
  ctx.drawImage = function (img, ...r) { try { od(img, ...r); } catch (e) { } };
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  // rotate 90 CW
  const R = nc.createCanvas(canvas.height, canvas.width);
  const rc = R.getContext('2d');
  rc.fillStyle = '#fff'; rc.fillRect(0, 0, R.width, R.height);
  rc.translate(R.width, 0); rc.rotate(Math.PI / 2);
  rc.drawImage(canvas, 0, 0);
  fs.writeFileSync(out, R.toBuffer('image/png'));
  console.log(out, R.width, R.height);
})().catch(e => console.error('ERR', e.stack));
