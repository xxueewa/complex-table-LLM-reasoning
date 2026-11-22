// Diagnostic: for given (font,code), show wide crops with markers at the target glyph's start/end.
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '18');
  const want = process.argv[5].split(','); // e.g. 34,35,57
  const fontSel = process.argv[6] || '8';
  const outName = process.argv[7] || `/tmp/diag_${id}.png`;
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
  const tc = await page.getTextContent();
  const glyphs = [];
  for (const it of tc.items) {
    if (!it.str) continue;
    const [a, b, c, d, e, f] = it.transform;
    const fsz = Math.hypot(a, b); if (!fsz) continue;
    if (!it.fontName.endsWith('f' + fontSel)) continue;
    [...it.str].forEach((ch, i) => glyphs.push({ font: it.fontName, fsz, x: e + 0, y: f + it.width * i / [...it.str].length, code: ch.charCodeAt(0) }));
  }
  const out = [];
  for (const codeStr of want) {
    const code = +codeStr;
    const occ = glyphs.filter(g => g.code === code).slice(0, 3);
    for (const g of occ) {
      // find neighbours in same band
      const same = glyphs.filter(o => Math.abs(o.x - g.x) < 0.4).sort((p, q) => p.y - q.y);
      const idx = same.findIndex(o => o.y === g.y && o.code === g.code);
      const prev = idx > 0 ? same[idx - 1] : null, next = idx < same.length - 1 ? same[idx + 1] : null;
      const y0 = (prev ? prev.y : g.y - 2.4), y1 = (next ? next.y : g.y + 2.4);
      const [cx0, cy0] = vp.convertToViewportPoint(g.x + 0.35 * g.fsz, y0);
      const [cx1, cy1] = vp.convertToViewportPoint(g.x - 1.0 * g.fsz, y1);
      const sx = Math.round(Math.min(cx0, cx1)), sy = Math.round(Math.min(cy0, cy1));
      const sw = Math.round(Math.abs(cx1 - cx0)), sh = Math.round(Math.abs(cy1 - cy0));
      out.push({ code, g, prev, next, sx, sy, sw, sh, y0, y1 });
    }
  }
  const TH = 150, TW = 700;
  const sheet = nc.createCanvas(TW, TH * out.length);
  const sctx = sheet.getContext('2d');
  sctx.fillStyle = '#fff'; sctx.fillRect(0, 0, sheet.width, sheet.height);
  out.forEach((o, i) => {
    const ty = i * TH;
    const kk = Math.min((TW - 20) / o.sh, (TH - 40) / o.sw);
    const w = o.sh * kk, h = o.sw * kk;
    sctx.save();
    sctx.translate(10 + w, ty + 30);
    sctx.rotate(Math.PI / 2);
    try { sctx.drawImage(canvas, o.sx, o.sy, o.sw, o.sh, 0, 0, o.sw * kk, o.sh * kk); } catch (e) { }
    sctx.restore();
    // markers: position of target start within [y0,y1]
    const cyg = vp.convertToViewportPoint(0, o.g.y)[1];
    const cyg2 = vp.convertToViewportPoint(0, o.g.y + 2.3)[1];
    const px0 = 10 + w - (cyg - o.sy) * kk;
    const px1 = 10 + w - (cyg2 - o.sy) * kk;
    sctx.strokeStyle = '#e00'; sctx.lineWidth = 2;
    sctx.beginPath(); sctx.moveTo(px0, ty + 25); sctx.lineTo(px0, ty + 30 + h); sctx.stroke();
    sctx.strokeStyle = '#00e';
    sctx.beginPath(); sctx.moveTo(px1, ty + 25); sctx.lineTo(px1, ty + 30 + h); sctx.stroke();
    sctx.fillStyle = '#c00'; sctx.font = 'bold 14px sans-serif';
    sctx.fillText(`code ${o.code} x=${o.g.x.toFixed(1)} y=${o.g.y.toFixed(1)} prev=${o.prev ? o.prev.code : '-'} next=${o.next ? o.next.code : '-'}`, 12, ty + 20);
  });
  fs.writeFileSync(outName, sheet.toBuffer('image/png'));
  console.log(outName, out.length);
})().catch(e => console.error('ERR', e.stack));
