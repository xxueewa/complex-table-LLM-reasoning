// Exact-advance glyph crops, zoomed to fit a tile. One occurrence per (font, code).
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '12');
  const onlyFonts = (process.argv[5] || '').split(',').filter(Boolean).map(Number);
  const which = (process.argv[7] || '0').split(',').map(Number); // sample index per key
  const outName = process.argv[6] || `/tmp/g_${id}_p${pageNum}.png`;
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`)) }).promise;
  const page = await doc.getPage(pageNum);
  const vp = page.getViewport({ scale: SCALE });
  const canvas = nc.createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = canvas.getContext('2d');
  const origDraw = ctx.drawImage.bind(ctx);
  ctx.drawImage = function (img, ...rest) { try { origDraw(img, ...rest); } catch (e) { } };
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  const tc = await page.getTextContent();
  const items = tc.items.filter(it => it.str && it.str.trim());
  const info = new Map();
  for (const it of items) {
    const code = it.str.charCodeAt(0);
    const fnum = +it.fontName.replace(/\D/g, '');
    if (onlyFonts.length && !onlyFonts.includes(fnum)) continue;
    const key = it.fontName + '|' + code;
    if (!info.has(key)) info.set(key, []);
    info.get(key).push(it);
  }
  const keys = [...info.keys()].sort((a, b) => (+a.split('|')[0].replace(/\D/g, '')) - (+b.split('|')[0].replace(/\D/g, '')) || (+a.split('|')[1]) - (+b.split('|')[1]));
  const N = which.length;
  const TILE = 150, COLS = 8;
  const rows = Math.ceil(keys.length / COLS);
  const sheet = nc.createCanvas(COLS * TILE, rows * TILE * N);
  const sctx = sheet.getContext('2d');
  sctx.fillStyle = '#fff'; sctx.fillRect(0, 0, sheet.width, sheet.height);
  keys.forEach((k, i) => {
    const col = i % COLS, row = Math.floor(i / COLS);
    const tx = col * TILE, ty = row * TILE * N;
    sctx.fillStyle = '#c00'; sctx.font = 'bold 14px sans-serif';
    sctx.fillText(`${k.split('|')[0].replace('g_d0_', '')}/${k.split('|')[1]} n=${info.get(k).length}`, tx + 3, ty + 14);
    const list = info.get(k);
    which.forEach((w, j) => {
      const it = list[Math.min(w, list.length - 1)];
      const fsz = Math.hypot(it.transform[0], it.transform[1]);
      const adv = it.width;
      const [cx, cy] = vp.convertToViewportPoint(it.transform[4], it.transform[5]);
      const sw = Math.round(1.05 * fsz * SCALE), sh = Math.max(2, Math.round(adv * SCALE));
      const sx = Math.round(cx - 0.9 * fsz * SCALE), sy = Math.round(cy - adv * SCALE);
      const kk = Math.min((TILE - 12) / sh, (TILE - 22) / sw);
      sctx.save();
      sctx.translate(tx + TILE - 6, ty + 20 + j * TILE);
      sctx.rotate(Math.PI / 2);
      try { sctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw * kk, sh * kk); } catch (e) { }
      sctx.restore();
    });
    sctx.strokeStyle = '#bbb'; sctx.strokeRect(tx, ty, TILE, TILE * N);
  });
  fs.writeFileSync(outName, sheet.toBuffer('image/png'));
  console.log(outName, 'tiles', keys.length, sheet.width, 'x', sheet.height);
})().catch(e => console.error('ERR', e.stack));
