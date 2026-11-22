// debug crop geometry
const fs = require('fs');
const { createCanvas } = require('canvas');
(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '8');
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`)) }).promise;
  const page = await doc.getPage(pageNum);
  const vp = page.getViewport({ scale: SCALE });
  console.log('vp', vp.width, vp.height, 'userPV', JSON.stringify(vp.transform ? Array.from(vp.transform) : null));
  const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = canvas.getContext('2d');
  const origDraw = ctx.drawImage.bind(ctx);
  let drawErrs = 0;
  ctx.drawImage = function (img, ...rest) { try { origDraw(img, ...rest); } catch (e) { drawErrs++; if (drawErrs < 3) console.log('drawImage err:', e.message, img && img.constructor && img.constructor.name); } };
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  console.log('drawImage errors during render:', drawErrs);
  const tc = await page.getTextContent();
  const it = tc.items.find(i => i.str && i.str.trim() && i.fontName === 'g_d0_f8');
  const s = Math.hypot(it.transform[0], it.transform[1]);
  const [cx, cy] = vp.convertToViewportPoint(it.transform[4], it.transform[5]);
  console.log('sample item', JSON.stringify(it.str), it.transform, 'size', s, 'canvas', cx.toFixed(1), cy.toFixed(1));
  // ink check: count dark pixels in a window around the item
  const w = 60, h = 60;
  const img = ctx.getImageData(Math.max(0, Math.round(cx - 40)), Math.max(0, Math.round(cy - 60)), w, h).data;
  let dark = 0; for (let i = 0; i < img.length; i += 4) if (img[i] < 128) dark++;
  console.log('dark pixels in 60x60 window at item:', dark);
  const full = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  let d2 = 0; for (let i = 0; i < full.length; i += 4) if (full[i] < 128) d2++;
  console.log('total dark px on page render:', d2, 'canvas', canvas.width, canvas.height);
  fs.writeFileSync(`/tmp/dbg_${id}_p${pageNum}.png`, canvas.toBuffer('image/png'));
})().catch(e => console.error('ERR', e.stack));
