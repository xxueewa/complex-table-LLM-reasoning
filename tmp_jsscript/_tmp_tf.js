const fs = require('fs');
(async () => {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
  const id = process.argv[2], p = +process.argv[3] || 1;
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`)) }).promise;
  const page = await doc.getPage(p);
  const tc = await page.getTextContent();
  const seen = new Set();
  for (const it of tc.items) {
    if (!it.str || !it.str.trim()) continue;
    const k = it.fontName + '|' + it.str[0];
    if (seen.has(k)) continue; seen.add(k);
    console.log(p, it.fontName, JSON.stringify(it.str[0]), 'T=[' + it.transform.map(v => v.toFixed(2)).join(',') + ']', 'w', it.width.toFixed(2), 'h', it.height.toFixed(2));
  }
})().catch(e => console.error('ERR', e.message));
