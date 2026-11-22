// Group rotated text items into runs (cells) and report spacing statistics.
const fs = require('fs');
(async () => {
  const id = process.argv[2], pageNum = +process.argv[3] || 1;
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`)) }).promise;
  const page = await doc.getPage(pageNum);
  const tc = await page.getTextContent();
  const items = [];
  for (const it of tc.items) {
    if (!it.str) continue;
    const [a, b, c, d, e, f] = it.transform;
    const fsz = Math.hypot(a, b);
    if (!fsz) continue;
    // one item may hold several glyphs; split using per-glyph advance when available
    items.push({ font: it.fontName, fsz, x: e, y: f, str: it.str, codes: [...it.str].map(ch => ch.charCodeAt(0)), width: it.width });
  }
  const byFont = new Map();
  for (const it of items) {
    if (it.codes.length !== 1) continue;
    const k = it.font + '|' + it.fsz.toFixed(2);
    if (!byFont.has(k)) byFont.set(k, []);
    byFont.get(k).push(it);
  }
  for (const [k, arr] of byFont) {
    // group by x band
    const bands = new Map();
    for (const it of arr) {
      let key = null;
      for (const bx of bands.keys()) if (Math.abs(bx - it.x) < 0.4) { key = bx; break; }
      if (key === null) { bands.set(it.x, []); key = it.x; }
      bands.get(key).push(it);
    }
    const gaps = [];
    for (const [bx, list] of bands) {
      list.sort((p, q) => p.y - q.y);
      for (let i = 1; i < list.length; i++) gaps.push(list[i].y - list[i - 1].y);
    }
    gaps.sort((a, b) => a - b);
    const med = gaps.length ? gaps[Math.floor(gaps.length / 2)] : 0;
    console.log(k, 'items', arr.length, 'bands', bands.size, 'medianGap', med.toFixed(2), 'p10', gaps[Math.floor(gaps.length * 0.1)]?.toFixed(2), 'p90', gaps[Math.floor(gaps.length * 0.9)]?.toFixed(2));
  }
})().catch(e => console.error('ERR', e.stack));
