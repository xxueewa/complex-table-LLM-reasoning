const XLSX = require('xlsx');
const fs = require('fs');

const workbook = XLSX.readFile('./tests.xlsx');
const sheetNames = workbook.SheetNames;

let allData = [];
sheetNames.forEach(sheet => {
    const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheet]);
    allData = allData.concat(sheetData);
});

const grouped = {};
allData.forEach(row => {
    const file = row.file_name || 'unknown';
    if (!grouped[file]) grouped[file] = [];
    grouped[file].push(row);
});

let md = `# Tests (${allData.length} questions, ${Object.keys(grouped).length} files)\n\n`;

Object.keys(grouped).sort().forEach(file => {
    const questions = grouped[file];
    md += `## ${file}\n`;
    questions.forEach(q => {
        let line = `- Q${q.id} [${q.question_type}/${q.answer_format}] ${q.question}`;
        if (q.table_hint && q.table_hint.trim()) line += ` (hint: ${q.table_hint.trim()})`;
        md += line + '\n';
    });
    md += '\n';
});

fs.writeFileSync('./tests.md', md, 'utf-8');
console.log(`Written to tests.md (${md.length} chars)`);