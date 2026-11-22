// Dump text items with font + transform info from pdf.js (user-space coords, text rotated 90deg).
const fs = require('fs');
(async () => {
    const id = process.argv[2];
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
    const data = new Uint8Array(fs.readFileSync(`files/pdf/${id}.pdf`));
    const doc = await pdfjsLib.getDocument({ data }).promise;
    const out = [];
    const fonts = new Map();
    const styles = {};
    for (let p = 1; p <= doc.numPages; p++) {
        const page = await doc.getPage(p);
        const tc = await page.getTextContent();
        Object.assign(styles, tc.styles);
        for (const it of tc.items) {
            if (!it.str) continue;
            if (!fonts.has(it.fontName)) fonts.set(it.fontName, new Map());
            for (const ch of it.str) if (ch.trim()) fonts.get(it.fontName).set(ch, (fonts.get(it.fontName).get(ch) || 0) + 1);
            out.push([p, it.fontName, it.transform[4].toFixed(2), it.transform[5].toFixed(2), it.width.toFixed(2), it.height.toFixed(2), it.str].join('\t'));
        }
    }
    fs.writeFileSync(`/tmp/tc_${id}.tsv`, 'page\tfont\tx\ty\tw\th\tstr\n' + out.join('\n'));
    console.log('styles', JSON.stringify(styles));
    for (const [f, m] of fonts) console.log('FONT', f, [...m.entries()].map(([c, n]) => `${c.charCodeAt(0)}:${n}`).join(' '));
})().catch(e => console.error('ERR', e.message));
