// Dump an extract.md JSON table as an aligned grid: node _tmp_grid.js <id> <tableIdx> [rowStart rowEnd]
const fs = require('fs');
const md = fs.readFileSync(`files/extract_result/${process.argv[2]}extract.md`, 'utf8');
const blocks = [...md.matchAll(/```json\n([\s\S]*?)\n```/g)].map(m => JSON.parse(m[1]));
const t = blocks[+(process.argv[3] || 0)];
const g = Array.from({ length: t.row_count }, () => Array(t.col_count).fill('·'));
for (const c of t.cells) {
  for (let r = c.row; r < c.row + c.rowspan; r++)
    for (let cc = c.col; cc < c.col + c.colspan; cc++) g[r][cc] = (r === c.row && cc === c.col) ? c.text : '';
}
const r0 = +(process.argv[4] || 0), r1 = +(process.argv[5] || t.row_count - 1);
for (let r = r0; r <= r1; r++) console.log(String(r).padStart(2) + '|' + g[r].map(x => String(x).padStart(10)).join('|'));
