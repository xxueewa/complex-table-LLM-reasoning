// Select text runs that maximise coverage of unknown (font,code) pairs and render them as readable tiles.
const fs = require('fs');
const nc = require('@napi-rs/canvas');
globalThis.Path2D = nc.Path2D; globalThis.DOMMatrix = nc.DOMMatrix;
globalThis.ImageData = nc.ImageData; globalThis.Image = nc.Image;

(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1, SCALE = parseFloat(process.argv[4] || '14');
  const onlyFonts = (process.argv[5] || '').split(',').filter(Boolean).map(Number);
  const maxTiles = +(process.argv[6] || 24);
  const outName = process.argv[7] || `/tmp/runs_${id}_p${pageNum}.png`;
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
  const pool = items.filter(it => !onlyFonts.length || onlyFonts.includes(+it.fontName.replace(/\D/g, '')));
  const need = new Set();
  for (const it of pool) for (const ch of it.str) if (ch.trim()) need.add(it.fontName + '|' + ch.charCodeAt(0));
  const chosen = [];
  while (need.size && chosen.length < maxTiles * 3) {
    let best = null, bestGain = 0;
    for (const it of pool) {
      const codes = [...it.str].filter(c => c.trim()).map(c => it.fontName + '|' + c.charCodeAt(0));
      const gain = new Set(codes.filter(c => need.has(c))).size;
      const lenScore = it.str.trim().length;
      if (gain > bestGain || (gain === bestGain && best && lenScore > best.str.length)) { bestGain = gain; best = it; }
    }
    if (!best || !bestGain) break;
    chosen.push(best);
    for (const ch of best.str) if (ch.trim()) need.delete(best.fontName + '|' + ch.charCodeAt(0));
  }
  // dedupe identical strings
  const uniq = [];
  const seenStr = new Set();
  for (const it of chosen) { const k = it.fontName + '|' + it.str; if (!seenStr.has(k)) { seenStr.add(k); uniq.push(it); } }
  const list = uniq.slice(0, maxTiles);
  const TW = 460, TH = 130, COLS = 3;
  const rows = Math.ceil(list.length / COLS);
  const sheet = nc.createCanvas(COLS * TW, rows * TH);
  const sctx = sheet.getContext('2d');
  sctx.fillStyle = '#fff'; sctx.fillRect(0, 0, sheet.width, sheet.height);
  list.forEach((it, i) => {
    const col = i % COLS, row = Math.floor(i / COLS);
    const tx = col * TW, ty = row * TH;
    const fsz = Math.hypot(it.transform[0], it.transform[1]);
    const adv = it.width;
    const [cx, cy] = vp.convertToViewportPoint(it.transform[4], it.transform[5]);
    const sw = Math.round(1.05 * fsz * SCALE), sh = Math.max(3, Math.round(adv * SCALE));
    const sx = Math.round(cx - 0.92 * fsz * SCALE), sy = Math.round(cy - adv * SCALE);
    const kk = Math.min((TW - 90) / sh, (TH - 30) / sw);
    sctx.save();
    sctx.translate(tx + TW - 8, ty + 26);
    sctx.rotate(Math.PI / 2);
    try { sctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw * kk, sh * kk); } catch (e) { }
    sctx.restore();
    sctx.fillStyle = '#c00'; sctx.font = 'bold 13px sans-serif';
    const codes = [...it.str].filter(c => c.trim()).map(c => c.charCodeAt(0)).join(',');
    sctx.fillText(`#${i} ${it.fontName.replace('g_d0_', '')} [${codes}]`, tx + 3, ty + 14);
    sctx.strokeStyle = '#bbb'; sctx.strokeRect(tx, ty, TW, TH);
  });
  fs.writeFileSync(outName, sheet.toBuffer('image/png'));
  console.log(outName, 'tiles', list.length, 'uncovered', [...need].join(' '), '| chosen strings:', list.map((it, i) => i + ':' + it.fontName.replace('g_d0_', '') + ':' + [...it.str].filter(c => c.trim()).map(c => c.charCodeAt(0)).join('-')).join(' '));
})().catch(e => console.error('ERR', e.stack));
