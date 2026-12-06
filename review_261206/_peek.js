const fs = require('fs');
const file = process.argv[2];
const rows = process.argv.slice(3).map(Number);
const body = fs.readFileSync(file, 'utf8');
const jm = body.match(/```json\n([\s\S]*?)\n```/);
const d = JSON.parse(jm[1]);
const grid = {};
for (const c of d.cells) grid[c.row + ',' + c.col] = c.text;
for (const r of rows) {
    let line = 'r' + r;
    for (let c = 0; c < d.col_count; c++) line += ' | ' + JSON.stringify(grid[r + ',' + c] || '');
    console.log(line);
}
