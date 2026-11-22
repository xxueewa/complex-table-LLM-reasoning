// Per-glyph contact sheet using measured inter-glyph spacing for tight crops + run dump.
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

const MAXGAP = 3.4;

(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '16');
  const onlyFonts = (process.argv[5] || '').split(',').filter(Boolean);
  const outName = process.argv[6] || `/tmp/gl_${id}_p${pageNum}.png`;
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
  const glyphs = [];
  for (const it of tc.items) {
    if (!it.str) continue;
    const [a, b, c, d, e, f] = it.transform;
    const fsz = Math.hypot(a, b);
    if (!fsz) continue;
    const chars = [...it.str];
    if (chars.length === 1) glyphs.push({ font: it.fontName, fsz, x: e, y: f, code: chars[0].charCodeAt(0), adv: it.width });
    else chars.forEach((ch, i) => glyphs.push({ font: it.fontName, fsz, x: e, y: f + (it.width * i / chars.length), code: ch.charCodeAt(0), adv: it.width / chars.length, merged: true }));
  }
  // sort within band to measure spacing
  const bandKey = g => `${g.font}|${g.fsz.toFixed(2)}|${g.x.toFixed(1)}`;
  const bands = new Map();
  for (const g of glyphs) { const k = bandKey(g); if (!bands.has(k)) bands.set(k, []); bands.get(k).push(g); }
  for (const list of bands.values()) {
    list.sort((p, q) => p.y - q.y);
    for (let i = 0; i < list.length; i++) {
      const nxt = i + 1 < list.length ? list[i + 1].y - list[i].y : MAXGAP;
      list[i].win = Math.min(Math.max(nxt > 0.3 ? nxt : MAXGAP, 1.4), MAXGAP);
    }
  }
  const info = new Map();
  for (const g of glyphs) {
    if (g.code === 32) continue;
    const fnum = g.font.match(/f(\d+)$/)[1];
    if (onlyFonts.length && !onlyFonts.includes(fnum)) continue;
    const k = g.font + '|' + g.code;
    if (!info.has(k)) info.set(k, []);
    if (info.get(k).length < 2) info.get(k).push(g);
  }
  const keys = [...info.keys()].sort((a, b) => (+a.split('|')[0].replace(/\D/g, '')) - (+b.split('|')[0].replace(/\D/g, '')) || (+a.split('|')[1]) - (+b.split('|')[1]));
  const TILE = 150, COLS = 8, SAMPLES = 2;
  const rows = Math.ceil(keys.length / COLS);
  const sheet = nc.createCanvas(COLS * TILE, rows * TILE * SAMPLES);
  const sctx = sheet.getContext('2d');
  sctx.fillStyle = '#fff'; sctx.fillRect(0, 0, sheet.width, sheet.height);
  keys.forEach((k, i) => {
    const col = i % COLS, row = Math.floor(i / COLS);
    const tx = col * TILE, ty = row * TILE * SAMPLES;
    sctx.fillStyle = '#c00'; sctx.font = 'bold 13px sans-serif';
    sctx.fillText(`${k.split('|')[0].replace('g_d0_', '')}/${k.split('|')[1]}`, tx + 3, ty + 13);
    info.get(k).forEach((g, j) => {
      const sy0 = g.y - 0.15, sy1 = g.y + g.win + 0.1;
      const [cx0, cy0] = vp.convertToViewportPoint(g.x + 0.3 * g.fsz, sy0);
      const [cx1, cy1] = vp.convertToViewportPoint(g.x - 0.95 * g.fsz, sy1);
      const sx = Math.round(Math.min(cx0, cx1)), sy = Math.round(Math.min(cy0, cy1));
      const sw = Math.round(Math.abs(cx1 - cx0)), sh = Math.round(Math.abs(cy1 - cy0));
      const kk = Math.min((TILE - 14) / sh, (TILE - 24) / sw, 3);
      sctx.save();
      sctx.translate(tx + TILE - 7, ty + 18 + j * TILE);
      sctx.rotate(Math.PI / 2);
      try { sctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw * kk, sh * kk); } catch (e) { }
      sctx.restore();
    });
    sctx.strokeStyle = '#bbb'; sctx.strokeRect(tx, ty, TILE, TILE * SAMPLES);
  });
  fs.writeFileSync(outName, sheet.toBuffer('image/png'));
  console.log(outName, 'keys', keys.length, sheet.width, 'x', sheet.height);
})().catch(e => console.error('ERR', e.stack));
