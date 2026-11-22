// Render vector PDF pages with node-canvas, ignoring unusable 1x1 image XObjects.
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

async function render(pdfPath, outDir, scale) {
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';
    fs.mkdirSync(outDir, { recursive: true });
    const data = new Uint8Array(fs.readFileSync(pdfPath));
    const doc = await pdfjsLib.getDocument({ data, useSystemFonts: true }).promise;
    for (let p = 1; p <= doc.numPages; p++) {
        const page = await doc.getPage(p);
        const vp = page.getViewport({ scale });
        const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
        const ctx = canvas.getContext('2d');
        const orig = ctx.drawImage.bind(ctx);
        ctx.drawImage = function (img, ...rest) {
            try { orig(img, ...rest); } catch (e) { /* skip non-canvas image sources */ }
        };
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        const out = path.join(outDir, `page${p}.png`);
        fs.writeFileSync(out, canvas.toBuffer('image/png'));
        console.log(out, canvas.width, 'x', canvas.height);
        page.cleanup();
    }
}

const id = process.argv[2];
const scale = parseFloat(process.argv[3] || '3');
render(`files/pdf/${id}.pdf`, `/tmp/r${id}`, scale).catch(e => { console.error('ERR', e.message); process.exit(1); });
