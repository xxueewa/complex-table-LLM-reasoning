// Build glyph contact sheets from a high-res render, one tight crop per distinct (font, code).
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '10');
  const onlyFonts = (process.argv[5] || '').split(',').filter(Boolean).map(Number);
  const outName = process.argv[6] || `/tmp/sheet_${id}_p${pageNum}.png`;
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
  fs.writeFileSync('/tmp/full_' + id + '_p' + pageNum + '.png', canvas.toBuffer('image/png'));
  const tc = await page.getTextContent();
  const items = tc.items.filter(it => it.str && it.str.trim());
  const info = new Map();
  for (const it of items) {
    const code = it.str.charCodeAt(0);
    const fnum = +it.fontName.replace(/\D/g, '');
    if (onlyFonts.length && !onlyFonts.includes(fnum)) continue;
    const key = it.fontName + '|' + code;
    if (!info.has(key)) info.set(key, { n: 0, samples: [] });
    const o = info.get(key); o.n++;
    if (o.samples.length < 2) o.samples.push(it);
  }
  const keys = [...info.keys()].sort((a, b) => (+a.split('|')[0].replace(/\D/g, '')) - (+b.split('|')[0].replace(/\D/g, '')) || (+a.split('|')[1]) - (+b.split('|')[1]));
  const COLS = 8, ROWS_PER_KEY = 2;
  const TILEW = 120, TILEH = 120;
  const rows = Math.ceil(keys.length / COLS);
  const sheet = nc.createCanvas(COLS * TILEW, rows * ROWS_PER_KEY * TILEH);
  const sctx = sheet.getContext('2d');
  sctx.fillStyle = '#fff'; sctx.fillRect(0, 0, sheet.width, sheet.height);
  keys.forEach((k, i) => {
    const col = i % COLS, row = Math.floor(i / COLS);
    const tx = col * TILEW, ty = row * ROWS_PER_KEY * TILEH;
    sctx.fillStyle = '#000'; sctx.font = 'bold 15px sans-serif';
    sctx.fillText(`${k.split('|')[0].replace('g_d0_', '')}/${k.split('|')[1]} n=${info.get(k).n}`, tx + 3, ty + 15);
    info.get(k).samples.forEach((it, j) => {
      const fsz = Math.hypot(it.transform[0], it.transform[1]);
      const adv = it.width;
      const [cx, cy] = vp.convertToViewportPoint(it.transform[4], it.transform[5]);
      const sw = Math.round(1.15 * fsz * SCALE), sh = Math.round((adv + 0.3 * fsz) * SCALE);
      const sx = Math.round(cx - 0.85 * fsz * SCALE), sy = Math.round(cy - (adv + 0.15 * fsz) * SCALE);
      sctx.save();
      sctx.translate(tx + sh + 4, ty + 20 + j * TILEH);
      sctx.rotate(Math.PI / 2);
      try { sctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh); } catch (e) { sctx.fillStyle = '#f00'; sctx.fillRect(tx, ty, 6, 6); }
      sctx.restore();
    });
    sctx.strokeStyle = '#bbb'; sctx.strokeRect(tx, ty, TILEW, ROWS_PER_KEY * TILEH);
  });
  fs.writeFileSync(outName, sheet.toBuffer('image/png'));
  console.log(outName, 'tiles', keys.length, sheet.width, 'x', sheet.height);
})().catch(e => console.error('ERR', e.stack));
