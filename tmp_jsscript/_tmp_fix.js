// Apply verified cell texts (trailing zeros) to extract.md JSON tables.
// usage: node _tmp_fix.js <id> <jsonFileOfFixes>
const fs = require('fs');
const id = process.argv[2];
const fixes = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')); // [{table, row, col, text}]
const path = `files/extract_result/${id}extract.md`;
const md = fs.readFileSync(path, 'utf8');
const blocks = [...md.matchAll(/```json\n([\s\S]*?)\n```/g)];
const tables = blocks.map(b => JSON.parse(b[1]));
let n = 0;
for (const f of fixes) {
  const t = tables[f.table];
  const c = t.cells.find(c => c.row === f.row && c.col === f.col);
  if (!c) throw new Error(`missing cell t${f.table} r${f.row} c${f.col}`);
  if (c.text !== f.text) { c.text = f.text; n++; }
}
const ser = t => '{"row_count": ' + t.row_count + ', "col_count": ' + t.col_count +
  ', "cells": [' + t.cells.map(c => '{"text": ' + JSON.stringify(c.text) +
    ', "row": ' + c.row + ', "col": ' + c.col + ', "rowspan": ' + c.rowspan +
    ', "colspan": ' + c.colspan + '}').join(', ') + ']}';
let out = md, offset = 0;
for (let i = 0; i < blocks.length; i++) {
  const b = blocks[i];
  const oldStr = b[1], newStr = ser(tables[i]);
  const at = b.index + offset + '```json\n'.length;
  out = out.slice(0, at) + newStr + out.slice(at + oldStr.length);
  offset += newStr.length - oldStr.length;
}
fs.writeFileSync(path, out);
console.log(id, 'cells changed:', n, 'of', fixes.length);
