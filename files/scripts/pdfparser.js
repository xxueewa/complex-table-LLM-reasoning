const target = process.argv[2] || "001";
const pdfPath = target.endsWith(".pdf") ? target : `files/pdf/${target}.pdf`;

(async () => {
    const { PdfReader } = await import("pdfreader");
    let page = 0;
    console.log("page\tx\ty\ttext");
    new PdfReader().parseFileItems(pdfPath, (err, item) => {
        if (err) console.error("error:", err);
        else if (!item) console.warn("# end of file");
        else if (item.pageNumber !== undefined) page = item.pageNumber;
        else if (item.text) console.log([page, item.x.toFixed(1), item.y.toFixed(1), item.text].join("\t"));
    });
})();
