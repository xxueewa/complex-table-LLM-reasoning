const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

async function convertPdfToImages(pdfPath, outputDir, scale = 2.0) {
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const pdfName = path.basename(pdfPath, '.pdf');
    const dataBuffer = new Uint8Array(fs.readFileSync(pdfPath));

    const pdfDocument = await pdfjsLib.getDocument({ data: dataBuffer }).promise;
    console.log(`[${pdfName}] PDF loaded: ${pdfDocument.numPages} pages`);

    for (let pageNum = 1; pageNum <= pdfDocument.numPages; pageNum++) {
        try {
            const page = await pdfDocument.getPage(pageNum);
            const viewport = page.getViewport({ scale });
            const canvas = createCanvas(viewport.width, viewport.height);
            const context = canvas.getContext('2d');

            await page.render({ canvasContext: context, viewport }).promise;

            const fileName = `${pdfName}_page${pageNum}.png`;
            const filePath = path.join(outputDir, fileName);
            fs.writeFileSync(filePath, canvas.toBuffer('image/png'));
            console.log(`  Saved ${fileName}`);

            page.cleanup();
        } catch (error) {
            console.error(`  [${pdfName}] Page ${pageNum} error:`, error.message);
        }
    }
    console.log(`[${pdfName}] Done.`);
}

const outputDirectory = './files/output_images';

(async () => {
    const target = process.argv[2];
    if (!target) {
        console.error('Usage: node pdftoimage.js <pdf_name_without_extension>');
        process.exit(1);
    }
    const pdfFilePath = `./files/pdf/${target}.pdf`;
    if (fs.existsSync(pdfFilePath)) {
        await convertPdfToImages(pdfFilePath, path.join(outputDirectory, target), 2.0);
    } else {
        console.error('PDF file does not exist:', pdfFilePath);
        process.exit(1);
    }
})();
