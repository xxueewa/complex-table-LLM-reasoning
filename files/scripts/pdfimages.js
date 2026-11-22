const fs = require('fs');
const path = require('path');

// Extract raw embedded JPEG (DCTDecode) images from a scanned PDF.
// Usage: node files/scripts/pdfimages.js <id|path.pdf> [outdir]
const arg = process.argv[2] || '002';
const id = path.basename(arg, '.pdf');
const pdfPath = arg.endsWith('.pdf') ? arg : `files/pdf/${arg}.pdf`;
const outDir = process.argv[3] || path.join('files', 'output_images', id);

const buf = fs.readFileSync(pdfPath);
const text = buf.toString('latin1');
const found = [];
const dictRe = /\/Subtype\s*\/Image\b[\s\S]{0,2000}?\bstream\r?\n/g;
let m;
while ((m = dictRe.exec(text)) !== null) {
    const dict = m[0];
    if (!/\/DCTDecode/.test(dict)) continue;
    const start = m.index + dict.length;
    const lenMatch = dict.match(/\/Length\s+(\d+)\b/);
    const end = lenMatch ? start + parseInt(lenMatch[1], 10) : text.indexOf('endstream', start);
    if (end < 0 || end <= start) continue;
    let bytes = buf.slice(start, end);
    if (!(bytes[0] === 0xff && bytes[1] === 0xd8)) continue;
    const tail = bytes.lastIndexOf(Buffer.from([0xff, 0xd9]));
    if (tail > 0 && tail + 2 < bytes.length) bytes = bytes.subarray(0, tail + 2);
    found.push({ start, bytes });
}

fs.mkdirSync(outDir, { recursive: true });
found.forEach((f, i) => {
    const name = path.join(outDir, `embedded${String(i + 1).padStart(2, '0')}.jpg`);
    fs.writeFileSync(name, f.bytes);
    console.log(`${name}  ${f.bytes.length} bytes  @offset=${f.start}`);
});
console.log(`[${id}] DCTDecode images extracted: ${found.length}`);
