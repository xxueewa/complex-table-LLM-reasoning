const XLSX = require('xlsx');
const fs = require('fs');

// Read headersquestion.md and extract JSON answers
const content = fs.readFileSync('headersquestion.md', 'utf8');

// Extract question IDs and JSON blocks
const qidPattern = /### (Q\d+)/g;
const jsonPattern = /```json\n([\s\S]*?)\n```/g;

const qids = [];
const jsons = [];

let match;
while ((match = qidPattern.exec(content)) !== null) {
  qids.push(match[1]);
}

while ((match = jsonPattern.exec(content)) !== null) {
  jsons.push(match[1]);
}

console.log(`Found ${qids.length} questions`);

// Parse JSON answers
const answers = {};
for (let i = 0; i < qids.length; i++) {
  const qid = parseInt(qids[i].substring(1));
  try {
    const data = JSON.parse(jsons[i]);
    answers[qid] = JSON.stringify(data);
    console.log(`${qids[i]}: row_count=${data.row_count}, col_count=${data.col_count}, cells=${data.cells.length}`);
  } catch (e) {
    console.error(`${qids[i]}: JSON parse error: ${e.message}`);
  }
}

// Read answer.xlsx
const workbook = XLSX.readFile('answer.xlsx');
const worksheet = workbook.Sheets[workbook.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

console.log(`\nTotal rows in answer.xlsx: ${data.length}`);

// Update answers
let updated = 0;
for (let i = 1; i < data.length; i++) {
  const qid = data[i][0];
  if (answers[qid]) {
    console.log(`Updating Q${qid}`);
    data[i][1] = answers[qid];
    updated++;
  }
}

console.log(`\nUpdated ${updated} answers`);

// Write back to answer.xlsx
const newWorkbook = XLSX.utils.book_new();
const newWorksheet = XLSX.utils.aoa_to_sheet(data);
XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, 'Sheet1');
XLSX.writeFile(newWorkbook, 'answer.xlsx');

console.log('answer.xlsx updated successfully');
